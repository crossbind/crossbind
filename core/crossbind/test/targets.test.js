import appOutput from '../../../extensions/app/index.js';
import { jobsFor } from '../src/config/targets.js';
import { describe, test, expect } from 'vitest';
import {
    TARGETS, targetPathOf, filterTargetSpecs,
} from '../src/utils/targets.js';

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
            || (['ios', 'android'].includes(t.platform) && !t.output));
        expect(app.map(targetPathOf).sort()).toEqual(hosts.map(targetPathOf).sort());
        expect([...new Set(app.map((t) => t.platform))].sort()).toEqual(['android', 'darwin', 'ios', 'linux', 'win32']);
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

describe('filterTargetSpecs', () => {
    const target = {
        platform: 'wasm', arch: 'wasm32', runtime: 'mt', buildType: 'release', output: 'browser',
    };

    test('keeps specs whose declared fields all match', () => {
        const specs = filterTargetSpecs([
            { platform: 'wasm', specs: 'a' },
            { platform: 'wasm', runtime: 'mt', specs: 'b' },
            { output: 'browser', specs: 'c' },
        ], target);
        expect(specs).toEqual(['a', 'b', 'c']);
    });

    test('drops specs that disagree on any declared field', () => {
        const specs = filterTargetSpecs([
            { platform: 'wasi', specs: 'a' },
            { runtime: 'st', specs: 'b' },
            { output: 'node', specs: 'c' },
            { buildType: 'debug', specs: 'd' },
            { arch: 'wasm64', specs: 'e' },
        ], target);
        expect(specs).toEqual([]);
    });

    test('an undeclared field matches everything, and entries without specs are dropped', () => {
        expect(filterTargetSpecs([{ specs: 'always' }, { platform: 'wasm' }], target)).toEqual(['always']);
    });

    test('returns an empty list when nothing is declared', () => {
        expect(filterTargetSpecs(undefined, target)).toEqual([]);
        expect(filterTargetSpecs([], target)).toEqual([]);
    });
});
