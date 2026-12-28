import './hostFixture.js';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import state from './projectFixture.js';

// The phones' own steps, stood in for: what each builds, the id the build carries, the device it opens on and the app
// it opens, which ends when the test ends it.
const calls = [];
const phone = { id: 'dev.demo' };
function opened(device) {
    const child = new EventEmitter();
    child.exitCode = null;
    child.signalCode = null;
    child.kill = vi.fn();
    return { child, device, close: vi.fn(() => calls.push('close')) };
}
let app;
vi.mock('../../../extensions/app/src/actions/iosSimulator.js', async (original) => ({
    ...await original(),
    buildForSimulator: vi.fn((project) => {
        calls.push(`build ${project}`);
        return `${project}/build/demo.app`;
    }),
    bundleIdOf: vi.fn(() => phone.id),
    simulator: vi.fn(() => {
        calls.push('simulator');
        return { device: 'UDID', isNew: false };
    }),
    removeFromSimulator: vi.fn((device, id) => calls.push(`remove ${id} from ${device}`)),
    default: vi.fn((file, options) => {
        calls.push(`open ${file} on ${options.on.device}`);
        app = opened(options.on.device);
        return app;
    }),
}));
vi.mock('../../../extensions/app/src/actions/androidGradle.js', async (original) => ({
    ...await original(),
    buildApk: vi.fn((project) => {
        calls.push(`build ${project}`);
        return `${project}/app/build/outputs/apk/debug/app-debug.apk`;
    }),
}));
vi.mock('../../../extensions/app/src/utils/applicationIdOf.js', () => ({ default: vi.fn(() => phone.id) }));
vi.mock('../../../extensions/app/src/actions/androidDevice.js', async (original) => ({
    ...await original(),
    attachedDevice: vi.fn(() => {
        calls.push('device');
        return { serial: 'emulator-5554', abi: 'arm64-v8a' };
    }),
    removeFromDevice: vi.fn((serial, id) => calls.push(`remove ${id} from ${serial}`)),
    default: vi.fn((file, options) => {
        calls.push(`open ${file} on ${options.serial}`);
        app = opened(options.serial);
        return app;
    }),
}));

const { default: open } = await import('../../../extensions/app/src/product/open.js');
const { default: openInSimulator } = await import('../../../extensions/app/src/actions/iosSimulator.js');
const { default: openOnDevice } = await import('../../../extensions/app/src/actions/androidDevice.js');

let dir;
const command = (platform, options = {}, arch = undefined) => ({ platform, arch, options });
function end(code) {
    app.child.exitCode = code;
    app.child.emit('exit', code);
}
// The session the command leaves open, until the app it opened ends with `code`.
async function ended(running, code = 0) {
    const session = await running;
    end(code);
    return session.ended;
}

beforeEach(() => {
    dir = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-app-open-')));
    state.config = { general: { name: 'demo' }, paths: { output: dir } };
    calls.length = 0;
    phone.id = 'dev.demo';
    app = undefined;
    vi.stubEnv('CI', 'true');
});

afterEach(() => {
    vi.unstubAllEnvs();
    fs.rmSync(dir, { recursive: true, force: true });
});

describe('crossbind app open', () => {
    test.runIf(process.platform === 'darwin')('opens the last build in the Simulator on the page it carries, its console in the terminal, and ends with it', async () => {
        fs.mkdirSync(upath.join(dir, 'demo-ios'));
        const json = upath.join(dir, 'opened.json');

        const code = await ended(open(command('ios', { json })), 3);

        expect(code).toBe(3);
        expect(calls).toEqual([`build ${dir}/demo-ios`, 'simulator', `open ${dir}/demo-ios/build/demo.app on UDID`]);
        const [, options] = openInSimulator.mock.calls.at(-1);
        expect(options.env).toEqual({ CROSSBIND_APP_CONSOLE: '1' });
        expect(options.stdio).toEqual(['ignore', 'inherit', 'inherit']);
        expect(JSON.parse(fs.readFileSync(json, 'utf8'))).toEqual({ id: 'dev.demo', device: 'UDID', file: `${dir}/demo-ios/build/demo.app` });
    });

    test('opens the last build on the attached Android device, a debuggable build of its Gradle project', async () => {
        fs.mkdirSync(upath.join(dir, 'demo-android'));
        const json = upath.join(dir, 'opened.json');
        const apk = `${dir}/demo-android/app/build/outputs/apk/debug/app-debug.apk`;

        const code = await ended(open(command('android', { json })));

        expect(code).toBe(0);
        expect(calls).toEqual([`build ${dir}/demo-android`, 'device', `open ${apk} on emulator-5554`]);
        expect(openOnDevice.mock.calls.at(-1)[1].env).toEqual({ CROSSBIND_APP_CONSOLE: '1' });
        expect(JSON.parse(fs.readFileSync(json, 'utf8'))).toEqual({ id: 'dev.demo', device: 'emulator-5554', file: apk });
    });

    test('opens an app it built before again, without a build', async () => {
        const apk = upath.join(dir, 'app-debug.apk');
        fs.writeFileSync(apk, '');

        await ended(open(command('android', { file: apk })));

        expect(calls).toEqual(['device', `open ${apk} on emulator-5554`]);
    });

    test('removes the app with its data before it installs it, on the device it then opens on', async () => {
        fs.mkdirSync(upath.join(dir, 'demo-android'));

        await ended(open(command('android', { clean: true, id: 'dev.demo' })));

        expect(calls.slice(1)).toEqual(['device', 'remove dev.demo from emulator-5554', `open ${dir}/demo-android/app/build/outputs/apk/debug/app-debug.apk on emulator-5554`]);
    });

    test('refuses an app of another id before it touches a device, and installs and removes nothing', async () => {
        const apk = upath.join(dir, 'app-debug.apk');
        fs.writeFileSync(apk, '');
        phone.id = 'dev.crossbind.app';

        await expect(open(command('android', { file: apk, id: 'dev.crossbind.app.e2e', clean: true })))
            .rejects.toThrow(`crossbind: ${apk} is dev.crossbind.app, not dev.crossbind.app.e2e: nothing was installed or removed.`);
        expect(calls).toEqual([]);
    });

    test.each([true, false])('tells the app to end once where the command is closed, its log gone before that or not (%s)', async (isGone) => {
        const apk = upath.join(dir, 'app-debug.apk');
        fs.writeFileSync(apk, '');

        const session = await open(command('android', { file: apk }));
        if (isGone) end(130);
        const closing = session.close();
        if (!isGone) end(130);
        await closing;

        expect(await session.ended).toBe(130);
        expect(app.close).toHaveBeenCalledTimes(1);
    });

    test('leaves an app alone that ended by itself, as a script may have opened it again by then', async () => {
        const apk = upath.join(dir, 'app-debug.apk');
        fs.writeFileSync(apk, '');

        await ended(open(command('android', { file: apk })));

        expect(app.close).not.toHaveBeenCalled();
    });

    test.each([
        ['macos', undefined, 'crossbind: app open opens an app in the iOS Simulator or on an Android device: choose -p ios or -p android. A macos app opens from its folder in the output.'],
        ['android', 'arm64', 'crossbind: app open builds the app for the Simulator or for the attached Android device: leave -a out.'],
    ])('refuses -p %s -a %s', async (platform, arch, message) => {
        await expect(open(command(platform, {}, arch))).rejects.toThrow(message);
        expect(calls).toEqual([]);
    });

    test('says which build to make first where there is none, and what is missing where a given app is', async () => {
        await expect(open(command('android'))).rejects.toThrow(`crossbind: ${dir}/demo-android is missing: run crossbind build -p android first.`);
        await expect(open(command('android', { file: `${dir}/gone.apk` }))).rejects.toThrow(`crossbind: ${dir}/gone.apk is missing.`);
        expect(calls).toEqual([]);
    });
});
