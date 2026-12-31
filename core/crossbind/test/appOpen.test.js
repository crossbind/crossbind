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
const phone = { id: 'dev.demo', isTv: false };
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
vi.mock('../../../extensions/app/src/actions/iosDevice.js', async (original) => ({
    ...await original(),
    connectedIosDevice: vi.fn((choice) => {
        calls.push(`iPhone ${choice ?? 'connected'}`);
        return { name: "Ada's iPhone", udid: 'PHONE', isWired: true };
    }),
    buildForIosDevice: vi.fn((project, device, configuration) => {
        calls.push(`build ${project} for ${device.udid} as ${configuration}`);
        return `${project}/build/demo.app`;
    }),
    removeFromIosDevice: vi.fn((device, id) => calls.push(`remove ${id} from ${device.udid}`)),
    default: vi.fn((file, options) => {
        calls.push(`open ${file} on ${options.device.udid}`);
        app = opened(options.device.udid);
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
vi.mock('../../../extensions/android/applicationIdOf.js', () => ({ default: vi.fn(() => phone.id) }));
vi.mock('../../../extensions/app/src/actions/androidDevice.js', async (original) => ({
    ...await original(),
    attachedDevice: vi.fn(({ hasTv = false } = {}) => {
        calls.push('device');
        return { serial: 'emulator-5554', abi: 'arm64-v8a', ...(hasTv && phone.isTv && { isTv: true }) };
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
const { default: openOnIosDevice } = await import('../../../extensions/app/src/actions/iosDevice.js');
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
    phone.isTv = false;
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

    test('opens the last build on the connected iPhone where -a device asks for it, a release build on the page it carries', async () => {
        fs.mkdirSync(upath.join(dir, 'demo-ios'));
        const json = upath.join(dir, 'opened.json');

        const code = await ended(open(command('ios', { json }, 'device')), 3);

        expect(code).toBe(3);
        expect(calls).toEqual(['iPhone connected', `build ${dir}/demo-ios for PHONE as Release`, `open ${dir}/demo-ios/build/demo.app on PHONE`]);
        const [, options] = openOnIosDevice.mock.calls.at(-1);
        expect(options.env).toEqual({ CROSSBIND_APP_CONSOLE: '1' });
        expect(options.stdio).toEqual(['ignore', 'inherit', 'inherit']);
        expect(JSON.parse(fs.readFileSync(json, 'utf8'))).toEqual({ id: 'dev.demo', device: 'PHONE', file: `${dir}/demo-ios/build/demo.app` });
    });

    test('opens on the iPhone --device names, and removes the app from it with --clean alone', async () => {
        const file = upath.join(dir, 'demo.app');
        fs.mkdirSync(file);

        await ended(open(command('ios', { file, device: "Ada's iPhone" })));
        expect(calls).toEqual(["iPhone Ada's iPhone", `open ${file} on PHONE`]);

        calls.length = 0;
        await ended(open(command('ios', { file, device: "Ada's iPhone", clean: true })));
        expect(calls).toEqual(["iPhone Ada's iPhone", 'remove dev.demo from PHONE', `open ${file} on PHONE`]);
    });

    test('installs and removes nothing on the iPhone where the app has another id', async () => {
        const file = upath.join(dir, 'demo.app');
        fs.mkdirSync(file);

        await expect(open(command('ios', { file, id: 'dev.other', clean: true }, 'device')))
            .rejects.toThrow(`crossbind: ${file} is dev.demo, not dev.other: nothing was installed or removed.`);
        expect(calls).toEqual(['iPhone connected']);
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

    test("opens the TV's package on a TV, where the app has one", async () => {
        for (const name of ['demo-android', 'demo-android-tv']) fs.mkdirSync(upath.join(dir, name));
        const opened = async () => {
            calls.length = 0;
            await ended(open(command('android')));
            return calls.find((call) => call.startsWith('build'));
        };
        phone.isTv = true;
        expect(await opened()).toBe(`build ${dir}/demo-android`);

        state.config.extensions = [{ name: 'android-tv', gives: { 'app:part': { android: { tv: { banner: 'banner.png' } } } } }];
        expect(await opened()).toBe(`build ${dir}/demo-android-tv`);
        phone.isTv = false;
        expect(await opened()).toBe(`build ${dir}/demo-android`);

        phone.isTv = true;
        fs.rmSync(upath.join(dir, 'demo-android-tv'), { recursive: true });
        await expect(open(command('android'))).rejects.toThrow('run crossbind build -p android -o android-tv first.');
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
        ['macos', undefined, 'crossbind: app open opens an iOS or Android app: choose -p ios or -p android. A macos app opens from its folder in the output.'],
        ['android', 'arm64', 'crossbind: app open builds the app for the Simulator or the attached Android device with no -a, and for an iPhone or iPad with -p ios -a device.'],
        ['android', 'device', 'crossbind: app open builds the app for the Simulator or the attached Android device with no -a, and for an iPhone or iPad with -p ios -a device.'],
    ])('refuses -p %s -a %s', async (platform, arch, message) => {
        await expect(open(command(platform, {}, arch))).rejects.toThrow(message);
        expect(calls).toEqual([]);
    });

    test('refuses --device for an Android app, which opens on the attached device', async () => {
        await expect(open(command('android', { device: 'Ada' }))).rejects.toThrow('goes with -p ios');
        expect(calls).toEqual([]);
    });

    test('says which build to make first where there is none, and what is missing where a given app is', async () => {
        await expect(open(command('ios', {}, 'device'))).rejects.toThrow(`crossbind: ${dir}/demo-ios is missing: run crossbind build -p ios first.`);
        await expect(open(command('android'))).rejects.toThrow(`crossbind: ${dir}/demo-android is missing: run crossbind build -p android first.`);
        await expect(open(command('android', { file: `${dir}/gone.apk` }))).rejects.toThrow(`crossbind: ${dir}/gone.apk is missing.`);
        expect(calls).toEqual([]);
    });
});
