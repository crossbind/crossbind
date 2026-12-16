import {
    test, expect, vi, beforeEach, afterEach,
} from 'vitest';

const h = vi.hoisted(() => ({ state: { config: {}, targets: [] } }));
vi.mock('../src/state/index.js', () => ({ default: h.state, setAllDependecyPaths: vi.fn() }));
vi.mock('../src/utils/packageSourceInstall.js', () => ({ default: vi.fn(async () => false) }));
vi.mock('../src/state/refreshPackageSources.js', () => ({ default: vi.fn() }));

const { default: preparePackageSources } = await import('../src/actions/preparePackageSources.js');
const { default: installPackageSources } = await import('../src/utils/packageSourceInstall.js');
const { nodeBridgeTarget } = await import('../src/utils/bridgeTargets.js');

const target = (platform, arch, runtime, buildType = 'release') => ({
    platform, arch, runtime, buildType, path: `${platform}-${arch}-${runtime}-${buildType}`, releasePath: `${platform}-${arch}-${runtime}-release`,
});
const WASM32 = target('wasm', 'wasm32', 'st');
const WASM64 = target('wasm', 'wasm64', 'st');
const ANDROID = target('android', 'arm64-v8a', 'mt');
const IPHONE = target('ios', 'iphoneos', 'mt');
const SIMULATOR = target('ios', 'iphonesimulator', 'mt');
const IOS = [IPHONE, SIMULATOR, target('ios', 'iphoneos', 'mt', 'debug'), target('ios', 'iphonesimulator', 'mt', 'debug')];

const installed = () => installPackageSources.mock.calls[0][1].map((t) => t.path);
const hostPlatform = Object.getOwnPropertyDescriptor(process, 'platform');
const runningOn = (platform) => Object.defineProperty(process, 'platform', { ...hostPlatform, value: platform });

beforeEach(() => {
    h.state.config = { packageSources: [{ name: 'conan' }], packages: { conan: { zlib: { version: '1.3.2', options: {} } } }, allDependencies: [] };
    h.state.targets = [WASM32, WASM64, ANDROID];
    installPackageSources.mockClear();
    // iOS and macOS packages build on a Mac alone.
    runningOn('darwin');
});

afterEach(() => Object.defineProperty(process, 'platform', hostPlatform));

test('a build on another machine leaves the iOS and macOS targets out, as the rest of the build does', async () => {
    runningOn('linux');

    await preparePackageSources([target('linux', 'x64', 'mt'), target('darwin', 'arm64', 'mt'), IPHONE]);

    expect(installed()).toEqual(['linux-x64-mt-release']);
});

test('a wasm build also stages the first wasm target, which bridges read headers for', async () => {
    await preparePackageSources([WASM64]);

    expect(installed()).toEqual([WASM64.path, WASM32.path]);
});

test('an android build stages only its own targets, as release ones', async () => {
    await preparePackageSources([target('android', 'x86_64', 'mt', 'debug')]);

    expect(installed()).toEqual(['android-x86_64-mt-release']);
});

test('a Node addon build stages its own targets as release ones, the one its bridges read headers for among them', async () => {
    const targets = [target('linuxmusl', 'arm64', 'mt', 'debug'), target('linux', 'x64', 'mt', 'debug')];

    await preparePackageSources(targets);

    expect(installed()).toEqual(['linuxmusl-arm64-mt-release', 'linux-x64-mt-release']);
    expect(installed()).toContain(nodeBridgeTarget(targets).path);
});

test('a project that declares no package of any source installs nothing', async () => {
    h.state.config = { packageSources: [{ name: 'conan' }], packages: { conan: {} } };

    await preparePackageSources([WASM32]);

    expect(installPackageSources).not.toHaveBeenCalled();
});

test('an iOS simulator debug build stages only its release archive', async () => {
    h.state.targets = [WASM32, ...IOS];

    await preparePackageSources([target('ios', 'iphonesimulator', 'mt', 'debug')]);

    expect(installed()).toEqual([SIMULATOR.path]);
});
