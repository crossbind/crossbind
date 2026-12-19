import './hostFixture.js';
import { once } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';

const state = { config: { general: { name: 'demo' }, app: {}, target: {}, extensions: [] }, targets: [] };
vi.mock('./projectFixture.js', () => ({ default: state }));
// What the tools that package an app make, as they would: the last argument of dpkg-deb and hdiutil, the zip in the
// folder zip runs in, makensis's OUTFILE and tar's archive.
function writeMade(command, cwd) {
    const outfile = command.find((arg) => arg.startsWith('-DOUTFILE='))?.slice('-DOUTFILE='.length);
    const made = {
        'dpkg-deb': command.at(-1), hdiutil: command.at(-1), zip: cwd && upath.join(cwd, command[4]), makensis: outfile, tar: command[command.indexOf('-czf') + 1],
    }[command[0]];
    if (made) fs.writeFileSync(made, command[0]);
}
const tools = (command, args) => {
    writeMade([command, ...args]);
    return { status: 0, stdout: '', stderr: '' };
};
// tar, which archives a Linux app.
const spawnSync = vi.fn(tools);
vi.mock('node:child_process', async (importOriginal) => ({ ...await importOriginal(), spawnSync }));
// The tools that sign and package an app here and in the linux image, and the windows image, which zips a Windows app
// and runs the makensis that writes its setup program.
const runTools = (program, command, prefix, target, options) => writeMade(command, options?.workdir);
const run = vi.fn(runTools);
vi.mock('../src/actions/run.js', () => ({ default: (_config, ...args) => run(...args) }));

const {
    appLayout, appNamesOf, appOutputName, assertAppRunner, publishApp, writeAppSourceStamp,
} = await import('../../../extensions/app/src/actions/buildApp.js');
const { withAppParts } = await import('./appParts.js');
const { default: dmg } = await import('../../../extensions/dmg/index.js');

describe('an app on disk', () => {
    test('keeps its executable and its files in a bundle on macOS, and in a directory on Linux and Windows', () => {
        expect(appLayout({ platform: 'darwin', arch: 'arm64' })).toEqual({ executable: 'Contents/MacOS/demo', resources: 'Contents/Resources' });
        expect(appLayout({ platform: 'linux', arch: 'x64' })).toEqual({ executable: 'demo', resources: 'resources' });
        expect(appLayout({ platform: 'win32', arch: 'x64' })).toEqual({ executable: 'demo.exe', resources: 'resources' });
    });

    test('keeps an iOS app\'s files in the app folder of its Xcode project, which links the executable', () => {
        expect(appLayout({ platform: 'ios', arch: 'iphonesimulator' })).toEqual({ executable: null, resources: 'app' });
    });

    test('keeps an Android app\'s files in the assets of its Gradle project', () => {
        expect(appLayout({ platform: 'android', arch: 'x86_64' })).toEqual({ executable: null, resources: 'app/src/main/assets/app' });
    });

    test('is named beside the page as a bundle, a directory after its platform and arch, or one Xcode or Gradle project', () => {
        expect(appOutputName({ platform: 'darwin', arch: 'arm64' })).toBe('demo.app');
        expect(appOutputName({ platform: 'linux', arch: 'x64' })).toBe('demo-linux-x64');
        expect(appOutputName({ platform: 'win32', arch: 'arm64' })).toBe('demo-win32-arm64');
        expect(appOutputName({ platform: 'ios', arch: 'iphoneos' })).toBe('demo-ios');
        expect(appOutputName({ platform: 'ios', arch: 'iphonesimulator' })).toBe('demo-ios');
        expect(appOutputName({ platform: 'android', arch: 'arm64-v8a' })).toBe('demo-android');
        expect(appOutputName({ platform: 'android', arch: 'x86_64' })).toBe('demo-android');
    });
});

describe('the native app', () => {
    test('reuses the app until a header outside the native directory changes', async () => {
        const { connectCppToState } = await import('./connectCpp.js');
        await connectCppToState();
        const { isNativeSourceNewerThan } = await import('../src/actions/isSourceNewer.js');
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-app-headers-')));
        const previous = state.config;
        const target = { appName: 'demo.app' };
        const app = `${root}/build/${target.appName}`;
        const header = `${root}/include/point.h`;
        try {
            state.config = {
                ...previous, paths: { project: root, build: `${root}/build`, native: [`${root}/native`] },
                declaredOptions: { cpp: [{ isRoot: true, options: { paths: { header: ['include'] } } }] },
            };
            fs.mkdirSync(`${root}/native`);
            fs.mkdirSync(`${root}/include`);
            fs.writeFileSync(header, 'struct Point { int x, y; };');
            fs.mkdirSync(app, { recursive: true });
            fs.writeFileSync(`${app}/demo`, 'executable');
            writeAppSourceStamp(target);
            expect(isNativeSourceNewerThan(state.config, app)).toBe(false);

            fs.writeFileSync(header, 'struct Point { int id, x, y; };');
            fs.utimesSync(header, 1, 1);
            expect(isNativeSourceNewerThan(state.config, app)).toBe(true);
            writeAppSourceStamp(target);
            expect(isNativeSourceNewerThan(state.config, app)).toBe(false);
        } finally {
            state.config = previous;
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    test("is no Android, Linux or Windows app under a runner without crossbind's images, before any step runs", () => {
        state.config.system = { RUNNER: 'local' };
        try {
            expect(() => assertAppRunner({ platform: 'android', output: 'app' }))
                .toThrow("an Android app builds in crossbind's android-app image, which RUNNER=local does not use");
            expect(() => assertAppRunner({ platform: 'linux', output: 'app' }))
                .toThrow("a Linux app builds in crossbind's linux image, which RUNNER=local does not use");
            expect(() => assertAppRunner({ platform: 'win32', output: 'app' }))
                .toThrow("a Windows app builds in crossbind's windows image, which RUNNER=local does not use");
        } finally {
            delete state.config.system;
        }
    });
});

describe("a desktop app's page", () => {
    test('is in a Windows app the build says SmartScreen warns of, without a key', () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-page-'));
        const dist = path.join(root, 'dist');
        const x64 = { platform: 'win32', arch: 'x64', output: 'app', appName: 'demo.win32-x64' };
        state.config.paths = { base: root, build: path.join(root, 'build') };
        state.targets = [x64];
        fs.mkdirSync(path.join(root, 'build', x64.appName), { recursive: true });
        fs.mkdirSync(dist, { recursive: true });
        const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        try {
            publishApp(x64, { to: upath.join(root, 'release/demo-win32-x64'), page: dist });

            const execute = vi.fn();
            const settings = { WINDOWS_SIGNING_STORETYPE: 'TRUSTEDSIGNING', WINDOWS_SIGNING_STOREPASS: 'fake pass' };
            publishApp(x64, { to: upath.join(root, 'signed'), page: dist, run: execute, settings });
            const [[argv, options]] = execute.mock.calls;
            expect(argv[0]).toBe('sh');
            expect(upath.basename(argv[2])).toBe('demo.exe');
            expect(options.secrets.CROSSBIND_WINDOWS_SIGNING_STOREPASS).toBe('fake pass');
            expect(JSON.stringify([argv, options.env])).not.toContain('fake pass');

            expect(warn).toHaveBeenCalledWith(expect.stringContaining('demo-win32-x64 is not signed, so SmartScreen warns of it and of its setup program'));
        } finally {
            warn.mockRestore();
            state.targets = [];
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    test("is refused for a Windows app outside the project's base, which is all the windows image sees", () => {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-page-'));
        const base = path.join(root, 'project');
        const elsewhere = path.join(root, 'elsewhere', 'demo-win32-x64');
        const x64 = { platform: 'win32', arch: 'x64', output: 'app', appName: 'demo.win32-x64' };
        state.config.paths = { base, build: path.join(base, 'build') };
        fs.mkdirSync(path.join(base, 'build', x64.appName), { recursive: true });
        try {
            expect(() => publishApp(x64, { to: elsewhere })).toThrow(`the Windows app ${elsewhere} is outside ${base}`);
        } finally {
            fs.rmSync(root, { recursive: true, force: true });
        }
    });
});

describe('a desktop app published again', () => {
    // The mark a publish leaves in the folder it set aside.
    const SET_ASIDE = '.crossbind-set-aside';
    function published() {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-again-')));
        const x64 = { platform: 'linux', arch: 'x64', output: 'app', appName: 'demo.linux-x64' };
        const to = `${root}/work/${x64.appName}`;
        state.config.paths = { base: root, build: `${root}/build` };
        fs.mkdirSync(`${root}/build/${x64.appName}`, { recursive: true });
        fs.writeFileSync(`${root}/build/${x64.appName}/demo`, 'next');
        fs.mkdirSync(to, { recursive: true });
        fs.writeFileSync(`${to}/demo`, 'before');
        return { root, x64, to };
    }

    test('takes the place of the app before it, and deletes what an earlier publish set aside', () => {
        const { root, x64, to } = published();
        fs.mkdirSync(`${to}.old-1`);
        fs.writeFileSync(`${to}.old-1/demo`, 'closed');
        fs.writeFileSync(`${to}.old-1/${SET_ASIDE}`, '');
        try {
            publishApp(x64, { to });
            expect(fs.readFileSync(`${to}/demo`, 'utf8')).toBe('next');
            expect(fs.readdirSync(`${root}/work`)).toEqual([x64.appName]);
        } finally {
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    test.skipIf(process.platform === 'win32')('opens to the users the built app opens to, as a package installs it for them all', () => {
        const { root, x64, to } = published();
        fs.chmodSync(`${root}/build/${x64.appName}`, 0o755);
        try {
            publishApp(x64, { to });
            expect((fs.statSync(to).mode & 0o777).toString(8)).toBe('755');
        } finally {
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    test('leaves a folder it did not set aside, and a link, whatever their names', () => {
        const { root, x64, to } = published();
        fs.mkdirSync(`${to}.old-1`);
        fs.writeFileSync(`${to}.old-1/keep.txt`, 'kept');
        fs.mkdirSync(`${root}/elsewhere`);
        fs.writeFileSync(`${root}/elsewhere/demo`, 'other');
        fs.writeFileSync(`${root}/elsewhere/${SET_ASIDE}`, '');
        fs.symlinkSync(`${root}/elsewhere`, `${to}.old-2`, 'junction');
        try {
            publishApp(x64, { to });
            expect(fs.readFileSync(`${to}/demo`, 'utf8')).toBe('next');
            expect(fs.readdirSync(`${root}/work`).sort()).toEqual([x64.appName, `${x64.appName}.old-1`, `${x64.appName}.old-2`]);
            expect(fs.readFileSync(`${to}.old-1/keep.txt`, 'utf8')).toBe('kept');
            expect(fs.readdirSync(`${root}/elsewhere`).sort()).toEqual([SET_ASIDE, 'demo']);
        } finally {
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    test('keeps the app before it in its place when the next one cannot take it', () => {
        const { root, x64, to } = published();
        const rename = fs.renameSync;
        const busy = vi.spyOn(fs, 'renameSync').mockImplementation((from, into) => {
            if (String(from).includes('.next-')) throw Object.assign(new Error('busy'), { code: 'EBUSY' });
            return rename(from, into);
        });
        try {
            expect(() => publishApp(x64, { to })).toThrow('busy');
            busy.mockRestore();
            fs.rmSync(`${root}/build/${x64.appName}`, { recursive: true });
            expect(() => publishApp(x64, { to })).toThrow(/ENOENT/);
            expect(fs.readdirSync(`${root}/work`)).toEqual([x64.appName]);
            expect(fs.readdirSync(to)).toEqual(['demo']);
            expect(fs.readFileSync(`${to}/demo`, 'utf8')).toBe('before');
        } finally {
            busy.mockRestore();
            fs.rmSync(root, { recursive: true, force: true });
        }
    });

    // Windows does not delete a program that runs, but it moves its folder: `app dev` publishes the next app where the one
    // that runs came from, in a folder it names with backslashes.
    test.runIf(process.platform === 'win32')('takes the place of a Windows app that runs, whose folder stays aside', async () => {
        const root = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-running-')));
        const x64 = { platform: 'win32', arch: 'x64', output: 'app', appName: 'demo.win32-x64' };
        const to = `${root}/work/${x64.appName}`;
        state.config.paths = { base: root, build: `${root}/build` };
        fs.mkdirSync(`${root}/build/${x64.appName}`, { recursive: true });
        fs.writeFileSync(`${root}/build/${x64.appName}/demo.exe`, 'next');
        fs.mkdirSync(to, { recursive: true });
        fs.copyFileSync(process.execPath, `${to}/demo.exe`);
        const { spawn } = await import('node:child_process');
        const app = spawn(`${to}/demo.exe`, ['-e', 'setInterval(() => {}, 1000)'], { stdio: 'ignore' });
        const ended = once(app, 'exit');
        try {
            await once(app, 'spawn');
            publishApp(x64, { to: to.replaceAll('/', '\\'), needs: { isSigned: false } });
            expect(fs.readFileSync(`${to}/demo.exe`, 'utf8')).toBe('next');
            expect(fs.readdirSync(`${root}/work`).sort()).toEqual([x64.appName, `${x64.appName}.old-1`]);
        } finally {
            app.kill();
            await ended;
            // Windows may hold a program's file a moment after it ends.
            fs.rmSync(root, { recursive: true, force: true, maxRetries: 5 });
        }
    }, 20000);
});

// A macOS app builds on a Mac alone, and its disk image links to /Applications, which Windows writes its own way.
describe.skipIf(process.platform === 'win32')("a macOS app's signature", () => {
    const DEVELOPER_ID = 'Developer ID Application: Ada Lovelace (ABCDE12345)';
    const HASH = '89ABCDEF0123456789ABCDEF0123456789ABCDEF';
    const arm64 = { platform: 'darwin', arch: 'arm64', output: 'app', appName: 'demo.darwin-arm64' };
    // When the last call of a mock that matches came, among the calls of every mock.
    const when = (mock, match) => mock.mock.invocationCallOrder[mock.mock.calls.findLastIndex(match)];

    // A macOS app built beside its page, published with it, and shipped with what installs it.
    async function publish({ isShipped = false } = {}) {
        const root = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-page-'));
        const dist = path.join(root, 'dist');
        state.config.paths = { base: root, build: path.join(root, 'build') };
        state.targets = [arm64];
        fs.mkdirSync(path.join(root, 'build', arm64.appName, 'Contents/Frameworks/hermesvm.framework'), { recursive: true });
        fs.mkdirSync(dist, { recursive: true });
        fs.writeFileSync(path.join(dist, 'index.html'), 'index.html');
        try {
            const file = publishApp(arm64, { to: upath.join(root, 'release/demo.app'), page: dist });
            expect(fs.readFileSync(upath.join(file, 'Contents/Resources/page/index.html'), 'utf8')).toBe('index.html');
            if (isShipped) await dmg().packager.make({ file, name: 'demo', product: { name: 'demo' },
                work: upath.join(root, 'release'), run: command => run(null, command) });
        } finally {
            state.targets = [];
            fs.rmSync(root, { recursive: true, force: true });
        }
        return upath.join(root, 'release/demo.app');
    }

    // The keychain holds the Developer ID, and Apple accepts what it is sent.
    function developerId(env) {
        Object.entries({ CROSSBIND_APPLE_SIGNING_IDENTITY: DEVELOPER_ID, ...env }).forEach(([name, value]) => vi.stubEnv(name, value));
        spawnSync.mockImplementation((command, args) => {
            if (command === 'security') return { status: 0, stdout: `  1) ${HASH} "${DEVELOPER_ID}"\n`, stderr: '' };
            if (args[1] === 'submit') return { status: 0, stdout: JSON.stringify({ id: 'submission-id', status: 'Accepted' }), stderr: '' };
            return { status: 0, stdout: '', stderr: '' };
        });
    }

    let warn;
    let log;
    beforeEach(() => {
        warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
        log = vi.spyOn(console, 'log').mockImplementation(() => {});
    });
    afterEach(() => {
        warn.mockRestore();
        log.mockRestore();
        vi.unstubAllEnvs();
        spawnSync.mockImplementation(tools);
    });

    test('is ad hoc without a Developer ID, which the build says opens the app on this Mac alone', async () => {
        const app = await publish();

        expect(run).toHaveBeenCalledWith(null, ['codesign', '--force', '--sign', '-', '--timestamp=none', app], null, arm64);
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('demo.app is signed ad hoc, which opens it on this Mac alone'));
    });

    test('is the Developer ID\'s without a key, which the build says another Mac opens only once its user allows it', async () => {
        developerId({});

        const app = await publish();

        expect(run).toHaveBeenCalledWith(null, ['codesign', '--force', '--sign', HASH, '--options', 'runtime', '--timestamp', app], null, arm64);
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('demo.app is signed with your Developer ID but not notarized'));
        expect(spawnSync.mock.calls.some(([command]) => command === 'ditto')).toBe(false);
    });

    test('claims the devices of app({ permissions }), which the hardened runtime keeps the app from otherwise', async () => {
        developerId({});
        const previous = state.config;
        state.config = withAppParts(previous);
        state.config.app = { permissions: { camera: 'To scan barcodes', location: 'To find the nearest store' } };
        let entitlements = '';
        run.mockImplementation((_, args) => {
            const at = args.indexOf('--entitlements');
            if (at > 0) entitlements = fs.readFileSync(args[at + 1], 'utf8');
        });
        try {
            const app = await publish();

            const sign = ['--sign', HASH, '--options', 'runtime', '--timestamp'];
            expect(run).toHaveBeenCalledWith(null, ['codesign', '--force', ...sign, '--entitlements', expect.stringMatching(/demo\.app\.entitlements$/), app], null, arm64);
            expect(run).toHaveBeenCalledWith(null, ['codesign', '--force', ...sign, `${app}/Contents/Frameworks/hermesvm.framework`], null, arm64);
            expect(entitlements).toContain('<key>com.apple.security.device.camera</key>\n    <true/>');
            expect(entitlements).toContain('<key>com.apple.security.personal-information.location</key>\n    <true/>');
            expect(entitlements).not.toContain('audio-input');
        } finally {
            state.config = previous;
            run.mockImplementation(runTools);
        }
    });

    test("is the Developer ID's, in the hardened runtime, then Apple's ticket, before the unsigned disk image is made of it", async () => {
        const key = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-key-')), 'AuthKey.p8');
        fs.writeFileSync(key, 'key');
        developerId({ CROSSBIND_APPLE_API_KEY: key, CROSSBIND_APPLE_API_KEY_ID: 'ABC123', CROSSBIND_APPLE_API_ISSUER: 'issuer-uuid' });
        try {
            const app = await publish({ isShipped: true });

            const sign = ['--sign', HASH, '--options', 'runtime', '--timestamp'];
            const framework = when(run, ([, args]) => args.join(' ') === ['codesign', '--force', ...sign, `${app}/Contents/Frameworks/hermesvm.framework`].join(' '));
            const signed = when(run, ([, args]) => args.join(' ') === ['codesign', '--force', ...sign, app].join(' '));
            const zipped = when(spawnSync, ([command, args]) => command === 'ditto' && args.includes(app));
            const stapled = when(spawnSync, ([, args]) => args.join(' ') === `stapler staple ${app}`);
            const imaged = when(run, ([, args]) => args[0] === 'hdiutil' && args.at(-1) === app.replace(/\.app$/, '.dmg'));
            expect([framework, signed, zipped, stapled, imaged].every(Number.isInteger)).toBe(true);
            expect([framework, signed, zipped, stapled, imaged]).toEqual([framework, signed, zipped, stapled, imaged].toSorted((a, b) => a - b));
            expect(run.mock.calls.some(([, args]) => args[0] === 'codesign' && args.at(-1).endsWith('.dmg'))).toBe(false);
            expect(warn).not.toHaveBeenCalled();
        } finally {
            fs.rmSync(path.dirname(key), { recursive: true, force: true });
        }
    });
});

describe('appNamesOf', () => {
    const app = (arch, buildType, platform = 'darwin') => ({
        platform, arch, runtime: 'mt', buildType, output: 'app',
    });

    test('names the app after the project, platform and arch, and the page runtime after the build type alone', () => {
        expect(appNamesOf(app('arm64', 'release'), 'demo')).toEqual({ appName: 'demo.darwin-arm64.app', appJsName: 'demo.app.js' });
        expect(appNamesOf(app('x64', 'debug'), 'demo')).toEqual({ appName: 'demo.darwin-x64.debug.app', appJsName: 'demo.app.debug.js' });
    });

    test('names a Linux app as a directory, without the bundle suffix', () => {
        expect(appNamesOf(app('x64', 'release', 'linux'), 'demo')).toEqual({ appName: 'demo.linux-x64', appJsName: 'demo.app.js' });
        expect(appNamesOf(app('arm64', 'debug', 'linux'), 'demo')).toEqual({ appName: 'demo.linux-arm64.debug', appJsName: 'demo.app.debug.js' });
    });

    test('names what an iOS SDK brings to the app after the SDK', () => {
        expect(appNamesOf(app('iphonesimulator', 'debug', 'ios'), 'demo')).toEqual({
            appName: 'demo.ios-iphonesimulator.debug', appJsName: 'demo.app.debug.js',
        });
    });
});
