import fs from 'node:fs';
import { makeRoot, writeFiles } from './libraryTree.js';
import { codeOf, packagesOf } from '../src/config/packages.js';
import { afterEach, expect, test, vi } from 'vitest';
import { platforms, platformFor, toolchainFor, compilerKey } from '../src/config/platforms.js';
import { selectJobs } from '../src/config/jobs.js';
import { targetOf } from '../src/config/targets.js';
import { listedExtension } from '../src/utils/extensions.js';
import { TARGETS } from '../src/utils/targets.js';
import { getDockerImage, imageRoleFor } from '../src/utils/pullDockerImage.js';

afterEach(() => vi.unstubAllEnvs());

const target = { platform: 'linux', arch: 'x64', runtime: 'mt', buildType: 'release' };

test('a listed windows platform replaces the built-in platform through configuration', () => {
    const platform = { ...platforms.get('windows').platform, toolchain: () => ({ buildEnv: { CC: 'cl' } }) };
    const listed = listedExtension({ name: 'windows', root: import.meta.dirname, contract: 13, platform }, 'extensions[0]', import.meta.dirname);
    const { spec } = platformFor({ extensions: [listed] }, { platform: 'windows', arch: 'x64' });
    expect(spec.toolchain().buildEnv.CC).toBe('cl');
});

test('a library archive gets the platform image even where only product outputs exist', () => {
    const archives = TARGETS.filter(target => target.platform === 'android');
    expect(archives.length).toBeGreaterThan(0);
    expect(archives.map(imageRoleFor)).toEqual(archives.map(() => 'android'));
});

test('all machines have a platform package, a compiler, and the pinned image or a host', () => {
    expect(platforms.size).toBe(8);
    for (const entry of TARGETS) {
        const { platform, machine } = targetOf(entry);
        const extension = platforms.get(platform);
        expect(extension.contract).toBe(13);
        const spec = extension.platform;
        if (spec.host) expect(spec.host).toBe('macos');
        else expect(spec.image).toBe(getDockerImage(imageRoleFor({ ...entry, output: undefined }), platform === 'android' ? 'linux/amd64' : undefined));
        expect(machine.cpu).toBeTruthy();
        expect(machine.os).toBeTruthy();
        const tools = toolchainFor({}, entry);
        expect(tools.buildEnv.CC).toBeTruthy();
        expect(tools.buildEnv.CXX).toBeTruthy();
        expect(tools.compileFlags.includes('-pthread')).toBe(entry.runtime === 'mt');
    }
});

test.each(['linux', 'linuxmusl'])('a %s library has each function apart, so a linker leaves out the unused ones', (platform) => {
    for (const arch of ['arm64', 'x64']) {
        const { compileFlags } = toolchainFor({}, { ...target, platform, arch });
        expect(compileFlags).toEqual(expect.arrayContaining(['-ffunction-sections', '-fdata-sections']));
    }
});

test('iOS compiler flags use the CMake minimum without bitcode and Android uses the NDK symbol tool', () => {
    for (const [arch, flag] of [['device', '-miphoneos-version-min='], ['simulator', '-mios-simulator-version-min=']]) {
        const { compileFlags, linkFlags, cmake } = toolchainFor({}, { ...target, platform: 'ios', arch });
        expect(cmake.CMAKE_OSX_DEPLOYMENT_TARGET).toBe('15.1');
        for (const flags of [compileFlags, linkFlags]) {
            expect(flags).toContain(flag + cmake.CMAKE_OSX_DEPLOYMENT_TARGET);
            expect(flags.join(' ')).not.toContain('bitcode');
        }
    }
    const android = toolchainFor({}, { ...target, platform: 'android', arch: 'arm64' });
    expect(android.buildEnv.NM.endsWith('/bin/llvm-nm')).toBe(true);
});

test('a replacement affects its own machines and leaves the shared Linux implementation alone', () => {
    const own = { name: 'linux', platform: {
        machines: { x64: { cpu: 'custom', os: 'linux' } }, host: 'macos',
        toolchain: ({ machine }) => ({ buildEnv: { CC: machine.cpu, CXX: 'cc++' } }),
    } };
    const config = { extensions: [own] };
    expect(toolchainFor(config, target).buildEnv.CC).toBe('custom');
    expect(toolchainFor(config, { ...target, platform: 'linuxmusl' }).buildEnv.CC).toContain('x86_64-alpine-linux-musl');
    expect(() => platformFor(config, { ...target, arch: 'arm64' })).toThrow(/arm64/);
    expect(() => platformFor({ extensions: [{ name: 'linux' }] }, target)).toThrow(/linux/);
});

test('only pinned images are accepted in a descriptor and the host and image are exclusive', () => {
    const platform = platforms.get('linux').platform;
    for (const change of [{ host: 'linux' }, { image: 'latest' }, { image: undefined }, { machines: {} }]) {
        const config = { extensions: [{ name: 'linux', platform: { ...platform, ...change } }] };
        expect(() => platformFor(config, target)).toThrow(/linux/);
    }
});

test('a new image or local compiler invalidates a step, an unrelated image does not', () => {
    const first = compilerKey({}, target);
    vi.stubEnv('CROSSBIND_IMAGE_WINDOWS', 'other');
    expect(compilerKey({}, target)).toBe(first);
    vi.stubEnv('CROSSBIND_IMAGE_LINUX', 'local-linux');
    expect(compilerKey({}, target)).not.toBe(first);
    const local = { system: { RUNNER: 'local' } };
    expect(compilerKey(local, target, () => 'one')).not.toBe(compilerKey(local, target, () => 'two'));
});

test('a library can target an outside platform without changing the defaults of the next project', () => {
    const own = { name: 'other', platform: {
        machines: { chip: { cpu: 'custom', os: 'other' } }, host: 'macos',
        toolchain: () => ({ buildEnv: { CC: 'cc', CXX: 'c++' } }),
    } };
    const config = { extensions: [own], platforms: ['other'] };
    expect(selectJobs(config, { arch: ['chip'] }, { library: true })).toEqual([
        expect.objectContaining({ arch: 'chip', platform: 'other', threading: 'mt', machine: { name: 'other-chip', os: 'other', cpu: 'custom' } }),
    ]);
    expect(() => selectJobs({ platforms: ['other'] }, {}, { library: true })).toThrow(/unknown/);
});

test('an archive uses the selected provider’s ABI in both directions without borrowing a built-in alias', () => {
    const android = platforms.get('android');
    const television = {
        ...android, platform: { ...android.platform, machines: {
            arm64: { cpu: 'aarch64', os: 'android', archInFiles: 'tv-arm64' },
            armv7: { cpu: 'arm', os: 'android', archInFiles: 'armeabi-v7a' },
        } },
    };
    const project = { extensions: [television], platforms: ['android'] };
    const jobs = selectJobs(project, {}, { library: true });
    expect(jobs.map(job => job.target.arch)).toEqual(['tv-arm64', 'armeabi-v7a']);
    for (const job of jobs) {
        expect(targetOf(job.target, project)).toMatchObject({ arch: job.arch, machine: job.machine });
    }
    expect(() => platformFor(project, { platform: 'android', arch: 'arm64-v8a' })).toThrow(/arm64-v8a/);
    expect(platformFor({}, { platform: 'android', arch: 'arm64-v8a' }).arch).toBe('arm64');
    expect(() => platformFor({}, { platform: 'linux' })).toThrow(/machine/);
});

test.each(['../arm', '', 42, 'simulator', 'shared'])('refuses an unsafe or ambiguous archive name %j', archInFiles => {
    const machine = { cpu: 'aarch64', os: 'board' };
    const board = { name: 'board', platform: {
        host: 'macos', toolchain() {},
        machines: { device: { ...machine, archInFiles }, simulator: { ...machine, archInFiles: 'shared' } },
    } };
    expect(() => selectJobs({ extensions: [board], platforms: ['board'] }, {}, { library: true })).toThrow(/board.*archive/);
});

test('all three dependency groups affect the cache, only dependencies travel', ({ onTestFinished }) => {
    const root = makeRoot();
    onTestFinished(() => fs.rmSync(root, { recursive: true, force: true }));
    const names = ['one', 'two', 'three'];
    const pkg = { name: 'platform', dependencies: { one: '*' }, optionalDependencies: { two: '*' }, peerDependencies: { three: '*' } };
    writeFiles(root, { 'package.json': pkg });
    const install = (name, version) => writeFiles(root + '/node_modules/' + name, { 'package.json': { name, version } });
    for (const name of names) install(name, '1.0.0');
    expect([...packagesOf(root).values()].map(item => item.name)).toEqual(['platform', 'one']);
    for (const name of names) {
        const before = codeOf({ root });
        install(name, '1.0.1');
        expect(codeOf({ root })).not.toEqual(before);
    }
});

test('replacing a platform uses just its declared machines and matching outputs, even when a machine keeps its name', () => {
    const own = { name: 'linux', platform: {
        machines: { x64: { cpu: 'x86_64', os: 'emscripten' }, chip: { cpu: 'custom', os: 'emscripten' } },
        threading: ['st', 'mt'], host: 'macos', toolchain() {},
    } };
    const tool = { name: 'example', outputs: { test: {
        runsOn: ({ machine, threading }) => machine.os === 'emscripten' && (threading === 'st' || machine.cpu === 'custom'),
        build() {},
    } } };
    const config = { extensions: [own, tool], platforms: ['linux'], output: 'test' };
    expect(selectJobs(config).map(job => job.arch)).toEqual(['x64', 'chip']);
    expect(selectJobs(config, { threading: 'mt' }).map(job => job.arch)).toEqual(['chip']);
    const [job] = selectJobs(config, { output: 'node', arch: 'x64' });
    expect(targetOf(job.target, config).output).toBe('node');
    expect(() => selectJobs(config, { output: 'node-addon' })).toThrow(/node-addon/);
    expect(selectJobs({ platforms: ['linux'], output: 'node-addon' }).map(job => job.arch)).toEqual(['arm64', 'x64']);
});
