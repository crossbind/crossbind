import fs from 'node:fs';
import os from 'node:os';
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
const session = { ended: Promise.resolve(0), close: vi.fn() };
const open = (given) => godot().commands.open.run({
    platform: 'android', project: { name: 'game', root: folder }, outDir: folder, log: () => {},
    start: (argv) => { started = argv; return session; }, ...given,
});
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
        expect(started.at(-1)).toMatch(/^logcat -v raw --pid=4242 -s godot:V AndroidRuntime:E /);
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
