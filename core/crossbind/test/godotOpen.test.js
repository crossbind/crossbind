import fs from 'node:fs';
import os from 'node:os';
import { PassThrough } from 'node:stream';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

// adb answers as a headset does, with the game's process alive.
let listed = '1WMHH000X00000\tdevice\n';
let pid = '4242';
const calls = [];
const spawnSync = vi.fn((program, args) => {
    calls.push(args);
    if (args[0] === 'devices') return { status: 0, stdout: `List of devices attached\n${listed}\n`, stderr: '' };
    if (args.includes('pidof')) return { status: pid ? 0 : 1, stdout: pid && `${pid}\n`, stderr: '' };
    return { status: 0, stdout: '', stderr: '' };
});
vi.mock('node:child_process', async (importOriginal) => ({ ...await importOriginal(), spawnSync }));

const { default: godot } = await import('../../../extensions/godot/index.js');

let folder;
let started;
let device;
const logged = [];
const session = { ended: Promise.resolve(0), close: vi.fn() };
const open = (given) => godot().commands.open.run({
    platform: 'android', project: { name: 'game', root: folder }, outDir: folder, log: (line) => logged.push(line),
    start: (argv) => {
        started = argv;
        device = new PassThrough();
        return { ...session, child: { stdout: device } };
    },
    ...given,
});
// What the game's session shows of the device's log.
async function shown(lines) {
    const { ended } = open();
    logged.length = 0;
    device.end(lines.map((line) => `${line}\n`).join(''));
    expect(await ended).toBe(0);
    return [...logged];
}
const second = (rate, late) => `I/VrApi   : FPS=${rate},Prd=38ms,Tear=0,Early=0,Stale=${late},Stale2/5/10/max=0/0/0/0,VSnc=1,Lat=-1,Fov=0`;
function build(name, seconds) {
    const file = upath.join(folder, name);
    fs.copyFileSync(upath.join(import.meta.dirname, 'demo.apk'), file);
    fs.utimesSync(file, seconds, seconds);
    return file;
}

beforeEach(() => {
    folder = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-godot-open-')));
    fs.writeFileSync(upath.join(folder, 'adb'), '');
    vi.stubEnv('PATH', folder);
    vi.stubEnv('ANDROID_SERIAL', '');
    listed = '1WMHH000X00000\tdevice\n';
    pid = '4242';
    calls.length = 0;
    started = undefined;
    logged.length = 0;
    session.close.mockClear();
});
afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(folder, { recursive: true, force: true });
});

describe('crossbind godot open', () => {
    test('installs the last build, opens it by the id its APK has and shows Godot\'s log', () => {
        build('game.android-arm64.apk', 1000);
        const last = build('game.android-arm64.debug.apk', 2000);

        open();

        const device = ['-s', '1WMHH000X00000'];
        const install = calls.find((args) => args.includes('install'));
        expect(install.slice(0, -1)).toEqual([...device, 'install', '-r', '-d']);
        expect(upath.normalize(install.at(-1))).toBe(last);
        expect(calls).toContainEqual([...device, 'shell', 'am', 'start', '-S', '-W', 'com.example.demo']);
        expect(started.slice(1, -1)).toEqual([...device, 'shell']);
        expect(started.at(-1)).toMatch(/^logcat -v tag --pid=4242 -s godot:V AndroidRuntime:E VrApi:I /);
    });

    test('shows what the game and Android log as they wrote it', async () => {
        build('game.android-arm64.apk', 1000);

        expect(await shown(['I/godot   : Level 2: vase saved', 'I/godot   : ', 'E/AndroidRuntime: FATAL EXCEPTION: main']))
            .toEqual(['Level 2: vase saved', '', 'FATAL EXCEPTION: main']);
    });

    test("shows a headset's frame rate as it starts, while frames are late and once they are not", async () => {
        build('game.android-arm64.apk', 1000);

        expect(await shown([
            second('72/72', 0), second('73/72', 0), 'I/godot   : boom', second('58/72', 14), second('60/72', 12), second('72/72', 0), second('72/72', 0),
        ])).toEqual([
            'godot: 72/72 fps, late frames: 0', 'boom', 'godot: 58/72 fps, late frames: 14', 'godot: 60/72 fps, late frames: 12',
            'godot: 72/72 fps, late frames: 0',
        ]);
    });

    test("leaves out what else the headset's runtime logs", async () => {
        build('game.android-arm64.apk', 1000);

        expect(await shown(['I/VrApi   : OVR::Stats thread stopped'])).toEqual([]);
    });

    test('ends the game with the command', async () => {
        build('game.android-arm64.apk', 1000);

        await open().close();

        expect(calls.at(-1)).toEqual(['-s', '1WMHH000X00000', 'shell', 'am', 'force-stop', 'com.example.demo']);
        expect(session.close).toHaveBeenCalledOnce();
    });

    test('takes the APK of godot({ androidBundle }) too, which holds every ABI', () => {
        build('game.android-arm64.apk', 1000);
        const last = build('game.android.apk', 2000);

        open();

        expect(upath.normalize(calls.find((args) => args.includes('install')).at(-1))).toBe(last);
    });

    test('names the build that is missing, before it looks for a device', () => {
        expect(() => open()).toThrow('holds no APK of game: run crossbind build -o godot -p android first.');
        expect(calls).toEqual([]);
    });

    test('is for Android, as a desktop game opens from its folder', () => {
        expect(() => open({ platform: 'macos' })).toThrow('choose -p android');
    });

    test('says what a headset that has not allowed this computer waits for', () => {
        build('game.android-arm64.apk', 1000);
        listed = '1WMHH000X00000\tunauthorized\n';

        expect(() => open()).toThrow('1WMHH000X00000 has not allowed this computer to debug it: accept the question it shows');
    });

    test('says that the game stopped as it started', () => {
        build('game.android-arm64.apk', 1000);
        pid = '';

        expect(() => open()).toThrow('com.example.demo stopped as it started on 1WMHH000X00000');
        expect(started).toBeUndefined();
    });
});
