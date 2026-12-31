import { combinedSettings, settingsReader } from '../src/config/settings.js';
import androidTV from '../../../extensions/android-tv/index.js';
import appOutput from '../../../extensions/app/index.js';
import { jobsFor } from '../src/config/targets.js';
import { describe, test, expect } from 'vitest';
import {
    TARGETS, targetPathOf,
} from '../src/utils/targets.js';
import { imageRoleFor } from '../src/utils/pullDockerImage.js';

describe('TARGETS', () => {
    test('covers every supported platform', () => {
        expect([...new Set(TARGETS.map((t) => t.platform))].sort()).toEqual(['android', 'darwin', 'ios', 'linux', 'linuxmusl', 'wasi', 'wasm', 'win32']);
    });

    test.each(['darwin', 'linux', 'linuxmusl', 'win32'])('%s builds Node-API addons for x64 and arm64', (platform) => {
        const desktop = TARGETS.filter((t) => t.platform === platform && t.output === 'node-addon');
        expect(desktop.map((t) => `${t.arch}-${t.buildType}`).sort()).toEqual(['arm64-debug', 'arm64-release', 'x64-debug', 'x64-release']);
        for (const target of desktop) {
            expect(target.runtime).toBe('mt');
        }
    });

    // Same paths, so an executable links the very archives the addon of its platform links.
    test.each(['darwin', 'linux', 'linuxmusl', 'win32'])('%s builds native executables from the addon targets', (platform) => {
        const pathsOf = (output) => TARGETS
            .filter((t) => t.platform === platform && t.output === output).map(targetPathOf).sort();
        expect(pathsOf('executable')).toEqual(pathsOf('node-addon'));
        expect(pathsOf('executable')).toHaveLength(4);
    });

    test('macOS, glibc Linux and Windows build app hosts from the addon targets, and iOS and Android from their SDK and ABI targets', () => {
        const app = jobsFor([appOutput()]).map(job => job.target).filter((t) => t.output === 'app');
        const hosts = TARGETS.filter((t) => (['darwin', 'linux', 'win32'].includes(t.platform) && t.output === 'node-addon')
            || (['ios', 'android'].includes(t.platform) && !t.output && t.arch !== 'armeabi-v7a'));
        expect(app.map(targetPathOf).sort()).toEqual(hosts.map(targetPathOf).sort());
        expect([...new Set(app.map((t) => t.platform))].sort()).toEqual(['android', 'darwin', 'ios', 'linux', 'win32']);
    });

    test("every output of an app's host builds in the image that holds the host's own libraries", () => {
        const roles = (output) => [...new Set(jobsFor([appOutput(), androidTV({ banner: 'banner.png' })])
            .filter(({ target }) => target.platform === 'android' && target.output === output).map(({ target }) => imageRoleFor(target)))];
        expect(roles('app')).toEqual(['android-app']);
        expect(roles('android-tv')).toEqual(['android-app']);
        expect(roles(undefined)).toEqual(['android']);
    });

    test('every entry carries the four fields the target path is built from', () => {
        for (const target of TARGETS) {
            expect(target.platform).toBeTruthy();
            expect(target.arch).toBeTruthy();
            expect(target.runtime).toBeTruthy();
            expect(target.buildType).toBeTruthy();
        }
    });

    test('target paths are unique per runtime environment', () => {
        const keys = TARGETS.map((t) => `${targetPathOf(t)}-${t.output ?? ''}`);
        expect(new Set(keys).size).toBe(keys.length);
    });

    test('wasi builds single-threaded wasm32 only', () => {
        const wasi = TARGETS.filter((t) => t.platform === 'wasi');
        expect(wasi.length).toBeGreaterThan(0);
        for (const target of wasi) {
            expect(target.arch).toBe('wasm32');
            expect(target.runtime).toBe('st');
        }
    });

    // The runtime environment names the binary a build makes: a command, or an HTTP component, of the same archives.
    test('a wasi build makes a command or an http component', () => {
        const pathsOf = (output) => TARGETS
            .filter((t) => t.platform === 'wasi' && t.output === output).map(targetPathOf).sort();
        expect(pathsOf('wasi-cli')).toEqual(['wasi-wasm32-st-debug', 'wasi-wasm32-st-release']);
        expect(pathsOf('wasi-http')).toEqual(pathsOf('wasi-cli'));
        expect(TARGETS.filter((t) => t.platform === 'wasi').every((t) => ['wasi-cli', 'wasi-http'].includes(t.output))).toBe(true);
    });
});

describe('runtime environments', () => {
    test('only installed outputs appear in a project without an app extension', () => {
        const outputsForPlatform = platform => [...new Set(TARGETS.filter(target => target.platform === platform && target.output).map(target => target.output))];
        expect(outputsForPlatform('wasm').sort()).toEqual(['browser', 'edge', 'node']);
        expect(outputsForPlatform('wasi').sort()).toEqual(['wasi-cli', 'wasi-http']);
        expect(outputsForPlatform('linux').sort()).toEqual(['executable', 'node-addon']);
        expect(outputsForPlatform('linuxmusl').sort()).toEqual(['executable', 'node-addon']);
        expect(outputsForPlatform('darwin').sort()).toEqual(['executable', 'node-addon']);
        expect(outputsForPlatform('android')).toEqual([]);
        expect(outputsForPlatform('ios')).toEqual([]);
    });
});

describe('targetPathOf', () => {
    test('joins platform, arch, runtime and build type', () => {
        expect(targetPathOf({
            platform: 'wasi', arch: 'wasm32', runtime: 'st', buildType: 'release',
        })).toBe('wasi-wasm32-st-release');
    });
});

describe('settings of a target', () => {
    const target = { platform: 'wasm', arch: 'wasm32', runtime: 'mt', buildType: 'release', output: 'browser' };

    test('an unrelated platform does not evaluate the library settings', () => {
        const read = settingsReader({ env: () => { throw Error('unreachable'); } }, { platform: 'linux' });
        expect(read(target)).toEqual({});
    });

    test('reuses a resolved setting for the same target but distinguishes outputs and build types', () => {
        let calls = 0;
        const read = settingsReader({ linkFlags: ({ output, buildType }) => [output, buildType, String(++calls)] }, {});
        expect(read(target).linkFlags).toEqual(['browser', 'release', '1']);
        expect(read({ ...target })).toBe(read(target));
        expect(read({ ...target, output: 'node' }).linkFlags).toEqual(['node', 'release', '2']);
        expect(read({ ...target, buildType: 'debug' }).linkFlags).toEqual(['browser', 'debug', '3']);
    });

    test('a project adds flags and overrides individual library values without mutating the library', () => {
        const library = () => ({ env: { A: 'a', B: 'b' }, compileFlags: ['-DA'] });
        const project = () => ({ env: { B: 'c' }, compileFlags: ['-DB'] });
        const read = combinedSettings(library, project);
        expect(read(target)).toEqual({ env: { A: 'a', B: 'c' }, compileFlags: ['-DA', '-DB'] });
        expect(read(target)).toEqual(read(target));
    });
});
