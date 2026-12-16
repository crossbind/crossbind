import { iosHostFlags } from '../../../extensions/app/src/actions/iosHostFlags.js';
import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';

vi.mock('node:child_process', () => ({ execFileSync: vi.fn() }));

const holder = { config: {} };
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() {
            return holder.config;
        },
    },
}));

let work;

beforeEach(() => {
    work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-runios-'));
    holder.config = {
        general: { name: 'sample' },
        paths: { base: work, build: path.join(work, 'build'), cli: '/cli' },
        system: { RUNNER: 'DOCKER_RUN', XCODE_DEVELOPMENT_TEAM: 'TEAM' },
    };
});

afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(work, { recursive: true, force: true });
});

async function runIos(params, arch) {
    const { execFileSync } = await import('node:child_process');
    execFileSync.mockReset();
    const run = (await import('../src/actions/run.js')).default;
    run(null, params, null, { platform: 'ios', arch });
    const [program, args, options] = execFileSync.mock.calls.at(-1);
    return { program, args, env: options.env };
}

describe('run: an iOS CMake build', () => {
    test.each(['iphoneos', 'iphonesimulator'])('the host passes an empty or configured team and the right SDK for %s', arch => {
        for (const team of [undefined, 'ABCDE12345']) {
            const args = iosHostFlags({ arch, team, root: '/host', name: 'demo', version: '15.1' });
            expect(args).toContain('-DCMAKE_XCODE_ATTRIBUTE_DEVELOPMENT_TEAM=' + (team ?? ''));
            expect(args).toContain("-DCMAKE_TOOLCHAIN_FILE='/host/cpp/ios.toolchain.cmake'");
            expect(args).toContain('-DPLATFORM=' + (arch === 'iphoneos' ? 'OS64' : 'SIMULATORARM64'));
        }
    });

    test.each([
        ['iphoneos', 'iPhoneOS'],
        ['iphonesimulator', 'iPhoneSimulator'],
    ])("a %s library configures with CMake's own iOS platform and Makefiles, not as an Xcode project", async (arch, sdk) => {
        const { program, args } = await runIos(['cmake', '/src'], arch);

        expect(upath.basename(program)).toBe('cmake');
        expect(args).not.toContain('-G');
        expect(args).not.toContain('Xcode');
        expect(args).toEqual(expect.arrayContaining(['-DCMAKE_SYSTEM_NAME=iOS', '-DCMAKE_OSX_ARCHITECTURES=arm64']));
        expect(args.some((arg) => new RegExp(`^-DCMAKE_OSX_SYSROOT=.*/${sdk}\\.sdk$`).test(arg))).toBe(true);
        expect(args.some((arg) => arg.startsWith('-DCMAKE_TOOLCHAIN_FILE'))).toBe(false);
    });

    test('the platform compiles libraries for the target OS without bitcode', async () => {
        const { args, env } = await runIos(['cmake', '/src'], 'iphonesimulator');
        expect(env.CFLAGS).toContain('-mios-simulator-version-min=15.1');
        expect(args).toContain('-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1');
        expect([env.CFLAGS, env.CXXFLAGS, ...args].join(' ')).not.toContain('embed-bitcode');
    });

    test('a build or install step passes through untouched', async () => {
        const { program, args } = await runIos(['cmake', '--build', '.', '--config', 'Release', '--target', 'install'], 'iphoneos');

        expect(upath.basename(program)).toBe('cmake');
        expect(args).toEqual(['--build', '.', '--config', 'Release', '--target', 'install']);
    });
});
