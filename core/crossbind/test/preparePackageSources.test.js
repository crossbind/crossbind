import {
    test, expect, vi, beforeEach, afterEach,
} from 'vitest';

let config;
vi.mock('../src/config/dependencyPaths.js', () => ({ setDependencyPaths: vi.fn() }));
vi.mock('../src/utils/packageSourceInstall.js', () => ({ default: vi.fn(async () => false) }));
vi.mock('../src/config/refreshPackageSources.js', () => ({ default: vi.fn() }));

const { default: preparePackageSources } = await import('../src/actions/preparePackageSources.js');
const { default: installPackageSources } = await import('../src/utils/packageSourceInstall.js');
const { default: refreshPackageSources } = await import('../src/config/refreshPackageSources.js');
const { default: logger } = await import('../src/utils/logger.js');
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
    config = { packageSources: [{ name: 'conan' }], packages: { conan: { zlib: { version: '1.3.2', options: {} } } }, allDependencies: [] };
    config.targets = [WASM32, WASM64, ANDROID];
    installPackageSources.mockClear();
    // iOS and macOS packages build on a Mac alone.
    runningOn('darwin');
});

afterEach(() => Object.defineProperty(process, 'platform', hostPlatform));

test('a build on another machine leaves the iOS and macOS targets out, as the rest of the build does', async () => {
    runningOn('linux');

    await preparePackageSources(config, [target('linux', 'x64', 'mt'), target('darwin', 'arm64', 'mt'), IPHONE]);

    expect(installed()).toEqual(['linux-x64-mt-release']);
});

test('a wasm build also stages the first wasm target, which bridges read headers for', async () => {
    await preparePackageSources(config, [WASM64]);

    expect(installed()).toEqual([WASM64.path, WASM32.path]);
});

test('an android build stages only its own targets, as release ones', async () => {
    await preparePackageSources(config, [target('android', 'x86_64', 'mt', 'debug')]);

    expect(installed()).toEqual(['android-x86_64-mt-release']);
});

test('a Node addon build stages its own targets as release ones, the one its bridges read headers for among them', async () => {
    const targets = [target('linuxmusl', 'arm64', 'mt', 'debug'), target('linux', 'x64', 'mt', 'debug')];

    await preparePackageSources(config, targets);

    expect(installed()).toEqual(['linuxmusl-arm64-mt-release', 'linux-x64-mt-release']);
    expect(installed()).toContain(nodeBridgeTarget(targets).path);
});

test('a debug build says once which packages turn assert() off in it', async () => {
    const said = vi.spyOn(logger, 'info').mockImplementation(() => {});
    const source = (name, hasNdebugHeaders) => ({
        general: { packageSource: { name: 'conan', package: { name }, targets: { 'linux-x64-mt-release': { name, hasNdebugHeaders } } } },
    });
    config.allDependencies = [source('joltphysics', true), source('zlib', false), { general: { name: 'port' } }];

    await preparePackageSources(config, [target('linux', 'x64', 'mt')]);
    expect(said).not.toHaveBeenCalled();

    await preparePackageSources(config, [target('linux', 'x64', 'mt', 'debug')]);
    await preparePackageSources(config, [target('linux', 'x64', 'mt', 'debug')]);
    expect(said.mock.calls).toEqual([[expect.stringMatching(/^crossbind: conan:joltphysics .*NDEBUG.*assert\(\)/)]]);
});

test('a project that declares no package of any source installs nothing', async () => {
    config = { packageSources: [{ name: 'conan' }], packages: { conan: {} } };

    await preparePackageSources(config, [WASM32]);

    expect(installPackageSources).not.toHaveBeenCalled();
});

test('an iOS simulator debug build stages only its release archive', async () => {
    config.targets = [WASM32, ...IOS];

    await preparePackageSources(config, [target('ios', 'iphonesimulator', 'mt', 'debug')]);

    expect(installed()).toEqual([SIMULATOR.path]);
});

const library = (name, libName, trail = []) => ({
    general: { name }, paths: { output: 'dist' }, library: { platform: 'wasm', libName, trail },
});
const staged = (name, libs, requires = [], source = 'conan') => ({
    general: { packageSource: { name: source, package: { name }, targets: {
        [WASM32.path]: { name, libs, requires },
    } } },
});

test('a transitive package conflicts after staging and on an unchanged debug rebuild', async () => {
    config.packages.conan = { libpng: '1.6.58' };
    config.allDependencies = [library('zlib', 'z', ['tiff'])];
    refreshPackageSources.mockImplementationOnce(() => {
        config.allDependencies.push(staged('libpng', ['png'], ['zlib']), staged('zlib', ['z']));
    });
    const debug = target('wasm', 'wasm32', 'st', 'debug');
    for (const job of [WASM32, debug]) {
        await expect(preparePackageSources(config, [job])).rejects.toThrow(/tiff → zlib.*conan.*libpng → zlib/);
    }
});

test('different package names can supply the same library, including a secondary archive', async () => {
    config.packages.conan = { libtiff: '4.7.1' };
    config.allDependencies = [library('tiff', ['tiffxx', 'tiff']), staged('libtiff', ['other', 'tiff'])];
    await expect(preparePackageSources(config, [WASM32])).rejects.toThrow(/wasm-wasm32-st-release.*tiff.*conan.*libtiff/);
});

test('a transitive copy keeps its package identity when the target changes the archive name', async () => {
    config.packages.conan = { libpng: '1.6.58' };
    config.allDependencies = [library('zlib', 'z'), staged('libpng', ['png'], ['zlib']), staged('zlib', ['zlibstatic'])];
    await expect(preparePackageSources(config, [WASM32])).rejects.toThrow(/library zlib.*conan.*libpng → zlib/);
});

test('two requests resolved to the same package and unrelated archive names stay valid', async () => {
    config.packages.conan = { libpng: '1.6.58', zlib: '1.4' };
    config.allDependencies = [library('pictures', 'image'), staged('libpng', ['png'], ['zlib']), staged('zlib', ['z'])];
    await preparePackageSources(config, [WASM32]);
});

test('only the requested link counts, even when another target is staged for headers', async () => {
    const port = library('pictures', ({ arch, buildType }) => arch === 'wasm64' && buildType === 'debug' ? 'z64' : 'z');
    const pkg = staged('zlib', ['z']);
    pkg.general.packageSource.targets[WASM64.path] = { name: 'zlib', libs: ['z64'], requires: [] };
    config.allDependencies = [port, pkg, staged('headers', [])];
    await preparePackageSources(config, [WASM64]);
    await preparePackageSources(config, [ANDROID]);
    await expect(preparePackageSources(config, [target('wasm', 'wasm64', 'st', 'debug')])).rejects.toThrow(/z64/);
});

test('two package sources cannot supply the same library', async () => {
    config.allDependencies = [staged('zlib', ['z']), staged('other', ['z'], [], 'vendor')];
    await expect(preparePackageSources(config, [WASM32])).rejects.toThrow(/conan.*zlib.*vendor.*other/);
});

test('two distinct ports cannot supply one archive even without a package manager', async () => {
    config.packages = {};
    config.allDependencies = [library('compression', 'z'), library('zlib', 'z')];
    await expect(preparePackageSources(config, [WASM32])).rejects.toThrow(/compression.*zlib/);
    await expect(preparePackageSources(config, [WASM32])).rejects.toThrow(/one library comes from one source\. Remove one provider or get both dependencies from the same source\.$/);
});

test('a port of another platform takes no part in the link', async () => {
    const pkg = staged('zlib', ['z']);
    pkg.general.packageSource.targets[ANDROID.path] = { name: 'zlib', libs: ['z'], requires: [] };
    config.allDependencies = [library('compression', 'z'), pkg];
    await preparePackageSources(config, [ANDROID]);
    await expect(preparePackageSources(config, [WASM32])).rejects.toThrow(/compression.*conan.*zlib/);
});

test('a package that repeats a library in its link order does not conflict with itself', async () => {
    config.allDependencies = [staged('cycle', ['a', 'b', 'a'], [], 'vendor')];
    await preparePackageSources(config, [WASM32]);
});
