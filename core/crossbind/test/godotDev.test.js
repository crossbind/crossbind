import fs from 'node:fs';
import net from 'node:net';
import { once } from 'node:events';
import { PassThrough } from 'node:stream';
import zlib from 'node:zlib';
import upath from 'upath';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { makeRoot, writeFiles } from './libraryTree.js';

// adb answers as a headset does, with the game's process alive.
const adb = [];
const spawnSync = vi.fn((program, args) => {
    adb.push(args);
    if (args[0] === 'devices') return { status: 0, stdout: 'List of devices attached\n1WMHH000X00000\tdevice\n\n', stderr: '' };
    return { status: 0, stdout: args.includes('pidof') ? '4242\n' : '', stderr: '' };
});
vi.mock('node:child_process', async (importOriginal) => ({ ...await importOriginal(), spawnSync }));
const { default: godot } = await import('../../../extensions/godot/index.js');

const suffix = process.platform === 'win32' ? '.exe' : '';
const PRESET = `[preset.0]
name="Quest"
platform="Android"
[preset.0.options]
architectures/arm64-v8a=true
command_line/extra_args="--verbose"
`;
const PROJECT = `[application]
config/name="Game"
config/icon="res://icon.png"
config/features=PackedStringArray("4.6")
[editor_plugins]
enabled=PackedStringArray("res://addons/crossbind/plugin.cfg")
`;
const IMPORT = `[remap]
importer="texture"
type="CompressedTexture2D"
path.s3tc="res://.godot/imported/icon.png.s3tc.ctex"
path.etc2="res://.godot/imported/icon.png.etc2.ctex"
`;
const library = 'addons/crossbind/bin/libcrossbind.android.debug.arm64.so';

let root, project, version, opened, sockets, imports, exported, started, starting;
const logged = [];
beforeEach(() => {
    root = makeRoot();
    project = upath.join(root, 'game');
    writeFiles(root, { [`godot${suffix}`]: '', adb: '', _sc_: '', 'editor_data/export_templates/4.6.1.stable/android_debug.apk': '' });
    fs.chmodSync(upath.join(root, `godot${suffix}`), 0o755);
    writeFiles(project, {
        'project.godot': PROJECT, 'export_presets.cfg': PRESET, 'addons/crossbind/plugin.cfg': '', 'main.tscn': 'scene', 'player.gd': 'one', 'level.json': '{}',
        'icon.png': 'picture', 'icon.png.import': IMPORT, '.godot/imported/icon.png.etc2.ctex': 'small', '.godot/imported/icon.png.s3tc.ctex': 'desktop',
        'src/native/player.cpp': 'code', [library]: 'library', 'addons/other/libother.so': 'in the APK', 'addons/crossbind/bin/data/.gdignore': '', 'addons/crossbind/bin/data/proj.db': 'data',
    });
    vi.stubEnv('PATH', root);
    vi.stubEnv('ANDROID_SERIAL', '');
    version = '4.6.1';
    adb.length = 0;
    logged.length = 0;
    sockets = [];
    imports = 0;
    exported = [];
    started = [];
    starting = Promise.resolve(0);
});
afterEach(async () => {
    sockets.forEach((socket) => socket.destroy());
    await opened?.close();
    opened = undefined;
    vi.unstubAllEnvs();
    fs.rmSync(root, { recursive: true, force: true });
});

function run(argv, { env } = {}) {
    if (argv[1] === '--version') return `${version}.stable.official.14d19694e`;
    if (argv.includes('--import')) imports += 1;
    if (argv.includes('--export-debug')) {
        exported.push(JSON.parse(env.CROSSBIND_GODOT_OVERRIDES));
        fs.copyFileSync(upath.join(import.meta.dirname, 'demo.apk'), argv.at(-1));
    }
    return 'AndroidManifest.xml\nlib/arm64-v8a/libgodot_android.so\n';
}
let session;
const command = (given = {}) => godot().commands.dev.run({
    platform: 'android', project: { name: 'game', root: project }, outDir: 'dist', work: upath.join(root, 'work'), settings: { GODOT: upath.join(root, `godot${suffix}`) },
    run, log: (line) => logged.push(line),
    start: (argv) => {
        if (!argv.includes('start')) return { child: { stdout: new PassThrough() }, ended: new Promise(() => {}), close: async () => {} };
        started.push(argv.slice(1));
        return { ended: starting };
    },
    dev: (asked) => { session = asked; return 'the session'; },
    ...given,
});
const open = async () => { opened = await session.open({ given: { 'godot:export': [{ name: 'xr', value: () => ({ 'xr_features/xr_mode': 0 }) }] } }); };
const portAt = (device) => Number(adb.findLast((args) => args[2] === 'reverse' && args[3] === `tcp:${device}`)[4].slice(4));

const u32 = (value) => { const bytes = Buffer.alloc(4); bytes.writeUInt32LE(value); return bytes; };
const text = (value) => Buffer.concat([u32(Buffer.byteLength(value)), Buffer.from(value)]);
const join = async (port) => {
    const socket = net.connect(port, '127.0.0.1');
    sockets.push(socket);
    await once(socket, 'connect');
    return socket;
};
// Asks as Godot's own client does, with the files it has, and gives what it is sent.
async function fetchFiles(known = {}) {
    const socket = await join(portAt(6010));
    const list = Buffer.from(Object.entries(known).map(([name, stamp]) => `${name}::${stamp}\n`).join(''));
    const packed = zlib.zstdCompressSync(list);
    const request = Buffer.concat([
        Buffer.from('GRFS'), u32(1), Buffer.alloc(32), u32(3), text('android'), text('etc2'), text('astc'), u32(list.length), ...(list.length ? [u32(packed.length), packed] : []),
    ]);
    // In two parts, as a network may carry it.
    socket.write(request.subarray(0, 50));
    await new Promise((resolve) => { setTimeout(resolve, 20); });
    socket.write(request.subarray(50));
    const bytes = Buffer.concat(await socket.toArray());
    let at = 0;
    const take = (size) => bytes.subarray(at, at += size);
    const names = Array.from({ length: take(4).readUInt32LE() }, () => [take(take(4).readUInt32LE()).toString(), take(8).readBigUInt64LE()]);
    const files = Object.fromEntries(names.map(([name, stamp]) => [name, { stamp, content: stamp && take(Number(take(8).readBigUInt64LE())).toString() }]));
    expect(take(4).toString()).toBe('GEND');
    expect(at).toBe(bytes.length);
    return files;
}
function decoded(bytes) {
    let at = 0;
    const take = (size) => bytes.subarray(at, at += size);
    const value = () => {
        const type = take(4).readUInt32LE();
        const number = take(4).readUInt32LE();
        if (type === 1) return Boolean(number);
        if (type === 2) return number;
        if (type === 28) return Array.from({ length: number }, value);
        const content = take(number);
        take(-number & 3);
        return type === 29 ? `bytes ${content}` : content.toString();
    };
    const result = value();
    expect(at).toBe(bytes.length);
    return result;
}
const packet = (name) => {
    const string = Buffer.from(name);
    const body = Buffer.concat([u32(28), u32(3), u32(4), u32(string.length), string, Buffer.alloc(-string.length & 3), u32(2), u32(1), u32(28), u32(0)]);
    return Buffer.concat([u32(body.length), body]);
};
// Joins the debugger as the game does, and collects the messages it gets. It says when it listens, and of each file that it has it.
async function joinDebugger({ isBusy = () => false, isStarting = false } = {}) {
    const socket = await join(portAt(6007));
    const messages = [];
    let had = Buffer.alloc(0);
    socket.on('data', (bytes) => {
        had = Buffer.concat([had, bytes]);
        while (had.length >= 4 && had.length >= 4 + had.readUInt32LE()) {
            const end = 4 + had.readUInt32LE();
            const [message, thread, data] = decoded(had.subarray(4, end));
            expect(thread).toBe(1);
            messages.push([message, ...data]);
            if (['crossbind:write', 'crossbind:remove'].includes(message) && !isBusy()) socket.write(packet('crossbind:done'));
            had = had.subarray(end);
        }
    });
    await vi.waitFor(() => expect(messages).toEqual([['set_ignore_error_breaks', true]]));
    messages.length = 0;
    if (!isStarting) socket.write(packet('crossbind:ready'));
    return { socket, messages };
}
async function playing(given) {
    command();
    await open();
    const files = await fetchFiles();
    return { files, ...await joinDebugger(given) };
}
let later = 2000000000;
const edit = (files) => {
    writeFiles(project, files);
    Object.keys(files).forEach((name) => { later += 1; fs.utimesSync(upath.join(project, name), later, later); });
};

test('opens the project on its folder, and an APK that finds this computer once', async () => {
    expect(command()).toBe('the session');
    expect(session).toMatchObject({ output: 'godot', platform: 'android', arch: 'arm64' });
    expect(session.form).toBeUndefined();

    await open();

    expect(exported).toEqual([{
        'xr_features/xr_mode': 0, 'permissions/internet': true,
        'command_line/extra_args': '--verbose --remote-fs 127.0.0.1:6010 --remote-debug tcp://127.0.0.1:6007',
    }]);
    const device = ['-s', '1WMHH000X00000'];
    expect(adb.filter((args) => args.includes('install'))).toHaveLength(1);
    expect(started).toEqual([[...device, 'shell', 'am', 'start', '-S', '-W', 'com.example.demo']]);

    await opened.close();
    await open();

    expect(exported).toHaveLength(1);
    expect(adb.filter((args) => args.includes('install'))).toHaveLength(1);
    expect(started).toHaveLength(2);
});

test('answers the game before its start is over, which waits for the files', async () => {
    let finish;
    starting = new Promise((resolve) => { finish = resolve; });
    command();
    const opening = open();
    await vi.waitFor(() => expect(started).toHaveLength(1));
    expect(Object.keys(await fetchFiles())).toContain('project.godot');
    expect(opened).toBeUndefined();
    finish(0);
    await opening;
    expect(opened.update).toBeTypeOf('function');
});

test('closes its servers where the game does not start', async () => {
    starting = Promise.resolve(1);
    command();
    await expect(open()).rejects.toThrow('com.example.demo did not start on 1WMHH000X00000');
    await expect(join(portAt(6010))).rejects.toThrow('ECONNREFUSED');
});

test('gives the game its files, with an import for its texture formats, its library and its data', async () => {
    const { files } = await playing();

    expect(Object.keys(files).sort()).toEqual([
        '.godot/imported/icon.png.etc2.ctex', 'addons/crossbind/bin/data/.gdignore', 'addons/crossbind/bin/data/proj.db', library, 'addons/crossbind/dev.gd',
        'addons/crossbind/plugin.cfg', 'export_presets.cfg', 'icon.png', 'icon.png.import', 'level.json', 'main.tscn', 'player.gd', 'project.godot',
    ].sort());
    expect(files['player.gd'].content).toBe('one');
    // A device may load another format too, which the game would look for first.
    expect(files['icon.png.import'].content).toBe(IMPORT.replace(/^path\.s3tc.*\n/m, ''));
    expect(files['project.godot'].content).toBe(`${PROJECT}\n[autoload]\n\nCrossbindDev="*res://addons/crossbind/dev.gd"\n`);
    expect(fs.readFileSync(upath.join(project, 'project.godot'), 'utf8')).toBe(PROJECT);
});

test('sends a game that starts again only what it lacks, and names what is gone', async () => {
    const { files } = await playing();
    const known = Object.fromEntries(Object.entries(files).map(([name, { stamp }]) => [name, stamp]));
    edit({ 'player.gd': 'two' });

    const again = await fetchFiles({ ...known, 'old.gd': 5 });

    expect(Object.keys(again)).toEqual(['player.gd', 'old.gd']);
    expect(again['player.gd'].content).toBe('two');
    expect(again['old.gd'].stamp).toBe(0n);
});

test('says why a game that starts gets no files', async () => {
    command();
    await open();
    const ask = async (bytes) => {
        const socket = await join(portAt(6010));
        socket.write(bytes);
        expect(await socket.toArray()).toEqual([]);
        return logged.at(-1);
    };
    expect(await ask(Buffer.concat([Buffer.from('GRFS'), u32(2), Buffer.alloc(32), u32(0), u32(0)]))).toContain("version 2 of Godot's remote file system");
    fs.rmSync(upath.join(project, 'project.godot'));
    expect(await ask(Buffer.concat([Buffer.from('GRFS'), u32(1), Buffer.alloc(32), u32(0), u32(0)]))).toContain('the game did not get its files: ');
});

test('hands the running game an edited script and an edited file', async () => {
    const { messages } = await playing();
    edit({ 'player.gd': 'two', 'level.json': '{"a":1}' });
    imports = 0;

    expect(await opened.update()).toBe(true);

    await vi.waitFor(() => expect(messages).toHaveLength(4));
    expect(messages).toEqual([
        ['crossbind:write', 'level.json', 0, 'bytes {"a":1}'], ['crossbind:write', 'player.gd', 0, 'bytes two'],
        ['reload_scripts', 'res://player.gd'], ['scene:reload_cached_files', ['res://level.json']],
    ]);
    expect(imports).toBe(0);
    await vi.waitFor(() => expect(logged.at(-1)).toBe('godot: updated level.json, player.gd.'));

    messages.length = 0;
    expect(await opened.update()).toBe(true);
    edit({ 'main.tscn': 'other' });
    await opened.update();
    await vi.waitFor(() => expect(messages.at(-1)).toEqual(['crossbind:restart']));
    expect(messages.map(([message]) => message)).toEqual(['crossbind:write', 'scene:reload_cached_files', 'crossbind:restart']);
    expect(logged.at(-1)).toBe('godot: updated main.tscn, and the scene starts over.');
});

test('has Godot import a picture, a new file and a file that is gone', async () => {
    const { messages } = await playing();
    imports = 0;
    edit({ 'icon.png': 'another', '.godot/imported/icon.png.etc2.ctex': 'smaller' });
    await opened.update();
    expect(imports).toBe(1);
    await vi.waitFor(() => expect(messages.at(-1)).toEqual(['scene:reload_cached_files', ['res://icon.png']]));
    expect(messages).toContainEqual(['crossbind:write', '.godot/imported/icon.png.etc2.ctex', 0, 'bytes smaller']);

    edit({ 'enemy.gd': 'new' });
    await opened.update();
    expect(imports).toBe(2);
    await vi.waitFor(() => expect(messages.at(-1)).toEqual(['reload_scripts', 'res://enemy.gd']));

    fs.rmSync(upath.join(project, 'enemy.gd'));
    await opened.update();
    expect(imports).toBe(3);
    await vi.waitFor(() => expect(messages.at(-1)).toEqual(['crossbind:remove', 'enemy.gd']));
});

test.each([['project.godot', `${PROJECT}[display]\nwindow/size/viewport_width=100\n`], ['addons/other/other.gdextension', '[configuration]\n'], ['.godot/global_script_class_cache.cfg', 'list=[]\n']])(
    'has the game opened anew for %s, which it reads as it starts', async (name, content) => {
        const { messages } = await playing();
        edit({ [name]: content });
        expect(await opened.update()).toBe(false);
        expect(messages).toEqual([]);
    });

test('carries a file larger than a packet in parts', async () => {
    const { messages } = await playing();
    edit({ 'level.json': 'x'.repeat(9 * 1024 * 1024) });
    await opened.update();
    await vi.waitFor(() => expect(messages).toHaveLength(4), { timeout: 5000 });
    expect(messages.slice(0, 3).map(([message, name, at, bytes]) => [message, name, at / 1024 / 1024, bytes.length - 'bytes '.length])).toEqual([
        ['crossbind:write', 'level.json', 0, 4194304], ['crossbind:write', 'level.json', 4, 4194304], ['crossbind:write', 'level.json', 8, 1048576],
    ]);
});

// Godot takes the messages that wait while a script begins on one, so the last of them would come first.
test('sends nothing more until the game has the file', async () => {
    let isBusy = true;
    const { socket, messages } = await playing({ isBusy: () => isBusy });
    edit({ 'level.json': '{"a":1}', 'player.gd': 'two' });

    expect(await opened.update()).toBe(true);
    await new Promise((resolve) => { setTimeout(resolve, 50); });

    expect(messages.map(([message, name]) => [message, name])).toEqual([['crossbind:write', 'level.json']]);
    expect(logged.filter((line) => line.startsWith('godot: updated'))).toEqual([]);

    isBusy = false;
    socket.write(packet('crossbind:done'));
    await vi.waitFor(() => expect(messages.at(-1)).toEqual(['scene:reload_cached_files', ['res://level.json']]));
    expect(messages).toHaveLength(4);
});

// Godot joins before the project's scripts run, and drops a message nothing in the game takes yet.
test('holds an edit saved as the game starts until the game listens', async () => {
    const { files, socket, messages } = await playing({ isStarting: true });
    expect(files['addons/crossbind/dev.gd'].content).toMatch(/register_message_capture\(.*\n.*send_message\("crossbind:ready"/);
    edit({ 'player.gd': 'two' });

    const updating = opened.update();
    await new Promise((resolve) => { setTimeout(resolve, 50); });
    expect(messages).toEqual([]);

    socket.write(packet('crossbind:ready'));
    expect(await updating).toBe(true);
    await vi.waitFor(() => expect(messages).toEqual([['crossbind:write', 'player.gd', 0, 'bytes two'], ['reload_scripts', 'res://player.gd']]));
});

test('lets a game go on that stops in its debugger', async () => {
    const { socket, messages } = await playing();
    const bytes = packet('debug_enter');
    socket.write(bytes.subarray(0, 9));
    await new Promise((resolve) => { setTimeout(resolve, 20); });
    socket.write(bytes.subarray(9));
    await vi.waitFor(() => expect(messages).toEqual([['continue']]));
});

test('says what it cannot run', () => {
    expect(() => command({ platform: 'macos' })).toThrow('choose -p android');
    version = '4.3.0';
    writeFiles(project, { 'project.godot': PROJECT.replace('4.6', '4.3') });
    expect(() => command()).toThrow('needs Godot 4.4 or later');
});
