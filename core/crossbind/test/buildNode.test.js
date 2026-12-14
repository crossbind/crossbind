import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';

const {
    run, state, rollup, getData, appRustCrates, abi,
} = vi.hoisted(() => ({
    run: vi.fn(),
    state: { config: {}, targets: [] },
    rollup: vi.fn(),
    getData: vi.fn(),
    appRustCrates: vi.fn(),
    abi: { dir: null },
}));

vi.mock('rollup', () => ({ rollup }));
vi.mock('../src/actions/run.js', () => ({ default: run }));
vi.mock('../src/actions/getDependLibs.js', () => ({ default: () => ['/deps/libproj.a'] }));
vi.mock('../src/actions/getData.js', () => ({ default: getData }));
vi.mock('../src/utils/resolveEmbindNapi.js', () => ({
    default: () => '/napi',
    resolveEmbindJsiRoot: () => '/jsi',
}));
vi.mock('../../../extensions/rust/src/appRustCrates.js', () => ({ default: appRustCrates }));
vi.mock('../src/utils/logger.js', () => ({
    default: { info() {}, error() {}, startStep() {}, doneStep() {}, cachedStep() {} },
}));
vi.mock('../src/state/index.js', () => ({ default: state }));
vi.mock(import('../src/utils/embindAbi.js'), async (original) => ({
    ...await original(),
    get EMBIND_ABI_DIR() {
        return abi.dir ?? '/nowhere';
    },
}));

const {
    default: buildNode, addonsInPackages, bundleNodeLoader, filesUnder, nodeLoaderConfig, publishNodeData,
} = await import('../src/actions/buildNode.js');
const { embindAbiAdapter } = await import('../src/utils/embindAbi.js');

const target = {
    platform: 'darwin',
    arch: 'arm64',
    runtime: 'mt',
    buildType: 'release',
    runtimeEnv: 'node',
    path: 'darwin-arm64-mt-release',
    addonPattern: 'demo.{platform}-{arch}.node',
    addonName: 'demo.darwin-arm64.node',
    jsName: 'demo.native.cjs',
};

const cmakeCalls = () => run.mock.calls.map(([, args]) => args);
const defineOf = (args, key) => args.find((arg) => String(arg).startsWith(`-D${key}=`))?.slice(key.length + 3);

describe('buildNode', () => {
    const hostPlatform = Object.getOwnPropertyDescriptor(process, 'platform');
    let work;
    let written;

    beforeEach(() => {
        // A macOS addon links on a macOS host only; these tests describe that link on any host.
        Object.defineProperty(process, 'platform', { ...hostPlatform, value: 'darwin' });
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-buildnode-'));
        state.config = {
            export: {},
            general: { name: 'demo' },
            paths: { build: work, output: `${work}/out` },
            dependencyParameters: { getCmakeDepends: () => [] },
        };
        state.targets = [target];
        getData.mockReset();
        getData.mockReturnValue({});
        appRustCrates.mockReset();
        appRustCrates.mockReturnValue([]);
        written = [];
        run.mockReset();
        run.mockImplementation((program, args, prefix, calledTarget) => {
            if (args[1] === '--build') {
                const dir = `${work}/${prefix}/${calledTarget.path}`;
                fs.mkdirSync(dir, { recursive: true });
                fs.writeFileSync(`${dir}/${calledTarget.addonName}`, 'addon');
            }
        });
        rollup.mockReset();
        rollup.mockImplementation(async (options) => ({
            write: async (output) => {
                written.push({ options, output });
                fs.writeFileSync(output.file, 'loader');
            },
            close: async () => {},
        }));
    });

    afterEach(() => {
        Object.defineProperty(process, 'platform', hostPlatform);
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('leaves a macOS addon to a macOS host', async () => {
        Object.defineProperty(process, 'platform', { ...hostPlatform, value: 'linux' });

        expect(await buildNode(target, { force: true })).toBe(false);
        expect(run).not.toHaveBeenCalled();
    });

    // An upgrade moves the addon project (node_modules/.pnpm/@crossbind+core-embind-napi@<version>/...), and CMake
    // refuses a cache configured from another directory.
    test('starts the addon tree afresh from a cache another source directory made', async () => {
        const tree = `${work}/Node-Release/${target.path}`;
        fs.mkdirSync(`${tree}/CMakeFiles`, { recursive: true });
        fs.writeFileSync(`${tree}/CMakeCache.txt`, 'CMAKE_HOME_DIRECTORY:INTERNAL=/old-napi/cpp\n');
        const build = run.getMockImplementation();
        const cacheAtConfigure = [];
        run.mockImplementation((program, args, ...rest) => {
            if (args[0] === 'cmake' && args[1] === '/napi/cpp') cacheAtConfigure.push(fs.existsSync(`${tree}/CMakeCache.txt`));
            return build(program, args, ...rest);
        });

        await buildNode(target, { force: true });

        expect(cacheAtConfigure).toEqual([false]);
    });

    test('configures the addon project with the bridge force-loaded, then builds it', async () => {
        const built = await buildNode(target, { force: true });

        expect(built).toBe(true);
        const [configure, compile] = cmakeCalls();
        expect(configure.slice(0, 2)).toEqual(['cmake', '/napi/cpp']);
        expect(defineOf(configure, 'CMAKE_BUILD_TYPE')).toBe('Release');
        expect(defineOf(configure, 'CROSSBIND_ADDON_FILE')).toBe('demo.darwin-arm64.node');
        expect(defineOf(configure, 'CROSSBIND_JSI_ROOT')).toBe('/jsi');
        expect(defineOf(configure, 'CROSSBIND_LINK_ARGS')).toBe([
            '/deps/libproj.a',
            `${work}/Source-Release/darwin-arm64-mt-release/libdemo.a`,
            `-Wl,-force_load,${work}/Bridge-Release/darwin-arm64-mt-release/libdemo.a`,
        ].join(';'));
        expect(defineOf(configure, 'CROSSBIND_EXTRA_SOURCES')).toBe('');
        expect(compile.slice(0, 3)).toEqual(['cmake', '--build', '.']);
        expect(run.mock.calls.every(([program, , prefix, calledTarget]) => (
            program === null && prefix === 'Node-Release' && calledTarget === target))).toBe(true);
        expect(fs.readFileSync(`${work}/demo.darwin-arm64.node`, 'utf8')).toBe('addon');
    });

    test('compiles the addon in turn with other builds, configuring it freely', async () => {
        await buildNode(target, { force: true });

        const optionsOf = (isStep) => run.mock.calls.find(([, args]) => isStep(args))?.[4];
        expect(optionsOf((args) => args[1] === '--build')).toEqual({ exclusive: true });
        expect(optionsOf((args) => args[1] !== '--build')).toBeUndefined();
    });

    test('makes the addon link depend on every archive, force-loaded ones included', async () => {
        await buildNode(target, { force: true });

        const [configure] = cmakeCalls();
        expect(defineOf(configure, 'CROSSBIND_LINK_DEPENDS').split(';')).toEqual([
            '/deps/libproj.a',
            `${work}/Source-Release/darwin-arm64-mt-release/libdemo.a`,
            `${work}/Bridge-Release/darwin-arm64-mt-release/libdemo.a`,
        ]);
    });

    test('links Rust packages through the JSI adapter with their keep symbols pinned', async () => {
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };

        await buildNode(target, { force: true });

        const [configure] = cmakeCalls();
        expect(defineOf(configure, 'CROSSBIND_EXTRA_SOURCES')).toBe(embindAbiAdapter('native'));
        expect(defineOf(configure, 'CROSSBIND_LINK_ARGS').split(';')).toContain('-Wl,-u,_crossbind_keep_demo_rs');
    });

    test('links a linux addon with whole-archive groups and unprefixed keep symbols', async () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };

        await buildNode(linux, { force: true });

        const linkArgs = defineOf(cmakeCalls()[0], 'CROSSBIND_LINK_ARGS').split(';');
        expect(linkArgs).toContain('-Wl,--whole-archive');
        expect(linkArgs).toContain('-Wl,-u,crossbind_keep_demo_rs');
        expect(linkArgs.some((arg) => arg.includes('force_load'))).toBe(false);
    });

    test('links the app\'s Rust ahead of the packages, so their kept members find its std already there', async () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };
        appRustCrates.mockReturnValue([`${work}/libcrossbind_app_super.a`]);

        await buildNode(linux, { force: true });

        const linkArgs = defineOf(cmakeCalls()[0], 'CROSSBIND_LINK_ARGS').split(';');
        expect(linkArgs.indexOf(`${work}/libcrossbind_app_super.a`)).toBeLessThan(linkArgs.indexOf('/deps/libproj.a'));
        expect(linkArgs).not.toContain('-Wl,--allow-multiple-definition');
    });

    test('links the system libraries Rust std needs after everything else', async () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];
        state.config.dependencyParameters = {
            getCmakeDepends: () => [{ export: { type: 'rust', options: { crate: 'crate' }, libName: ['demo_rs'] }, paths: { project: work } }],
        };
        getData.mockImplementation((kind) => (kind === 'binary' ? { addonFlags: ['-lxml2'] } : {}));

        await buildNode(linux, { force: true });

        const linkArgs = defineOf(cmakeCalls()[0], 'CROSSBIND_LINK_ARGS').split(';');
        expect(linkArgs.slice(-7)).toEqual(['-lxml2', '-lgcc_s', '-lutil', '-lrt', '-lpthread', '-lm', '-ldl']);
    });

    test('links no Rust std libraries into an addon that carries no Rust', async () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];

        await buildNode(linux, { force: true });

        expect(defineOf(cmakeCalls()[0], 'CROSSBIND_LINK_ARGS').split(';')).not.toContain('-lgcc_s');
    });

    test('keeps the runtime notices a Windows addon takes from its toolchain image', async () => {
        const win32 = {
            ...target, platform: 'win32', arch: 'x64', path: 'win32-x64-mt-release', addonName: 'demo.win32-x64.node',
        };
        state.targets = [win32];

        await buildNode(win32, { force: true });

        const copy = run.mock.calls.find(([, args]) => args.join(' ').includes('/opt/licenses/llvm-mingw'));
        expect(copy[1].join(' ')).toContain('toolchain-licenses/win32');
        expect(copy[2]).toBeNull();
        expect(copy[3]).toBe(win32);
    });

    test('keeps the license and version of the C++ runtime a Linux addon takes from its toolchain image', async () => {
        const linux = {
            ...target, platform: 'linux', arch: 'x64', path: 'linux-x64-mt-release', addonName: 'demo.linux-x64.node',
        };
        state.targets = [linux];

        await buildNode(linux, { force: true });

        const copy = run.mock.calls.find(([, args]) => args.join(' ').includes('/opt/licenses/linux-sysroot/libcxx-LICENSE.TXT'));
        expect(copy[1].join(' ')).toContain('toolchain-licenses/linux/libcxx-version.txt');
        expect(copy[3]).toBe(linux);
    });

    test('links the system libraries the dependencies declare for addons', async () => {
        getData.mockImplementation((kind) => (kind === 'binary' ? { addonFlags: ['-lxml2'] } : {}));

        await buildNode(target, { force: true });

        const [configure] = cmakeCalls();
        expect(defineOf(configure, 'CROSSBIND_LINK_ARGS').split(';').at(-1)).toBe('-lxml2');
    });

    test('bundles the loader with the addon name pattern it resolves at runtime', async () => {
        await buildNode(target, { force: true });

        expect(written).toHaveLength(1);
        const [{ options, output }] = written;
        expect(options.input).toBe('/napi/js/loader.js');
        expect(options.plugins.map((plugin) => plugin.name)).toContain('crossbind-scoped-embind');
        expect(output).toMatchObject({ file: `${work}/demo.native.cjs`, format: 'cjs', exports: 'default' });
    });

    test('keeps each addon\'s env apart in the loader they share', () => {
        const x64 = {
            ...target, arch: 'x64', path: 'darwin-x64-mt-release', addonName: 'demo.darwin-x64.node',
        };
        const debug = { ...target, buildType: 'debug', jsName: 'demo.native.debug.cjs' };
        state.targets = [target, x64, debug, { platform: 'wasm', runtimeEnv: 'node', jsName: 'demo-wasm.node.js' }];
        getData.mockImplementation((kind, t) => (kind === 'env' ? { ARCH: t.arch, TAG: () => t.buildType } : {}));

        expect(nodeLoaderConfig(target)).toEqual({
            env: {
                'darwin-arm64': { ARCH: 'arm64', TAG: 'release' },
                'darwin-x64': { ARCH: 'x64', TAG: 'release' },
            },
            general: { name: 'demo' },
            paths: { addon: 'demo.{platform}-{arch}.node' },
        });
    });

    test('points the loader at the platform packages a package lists as optional dependencies', () => {
        state.config.package = {
            name: '@crossbind/extension-zlib-standalone-napi',
            optionalDependencies: { '@crossbind/extension-zlib-standalone-napi-darwin-arm64': '2.0.0' },
        };

        expect(nodeLoaderConfig(target).paths).toEqual({
            addon: 'demo.{platform}-{arch}.node',
            addonPackage: '@crossbind/extension-zlib-standalone-napi-{platform}-{arch}',
        });
    });

    // An app that has not built its addon yet must not be told to install a package that does not exist.
    test('keeps the loader to the addon beside it when no platform package is listed', () => {
        state.config.package = { name: 'demo-app', optionalDependencies: { fsevents: '2.3.3' } };

        expect(nodeLoaderConfig(target).paths).toEqual({ addon: 'demo.{platform}-{arch}.node' });
    });

    // Each listed platform package links its own addon, so the package that lists any builds none; the
    // packages it lists are the platforms it publishes for.
    test('finds addons in packages when the package lists any', () => {
        state.targets = [target, { ...target, arch: 'x64' }, { ...target, platform: 'linux', arch: 'x64' }];
        state.config.package = {
            name: '@crossbind/extension-zlib-standalone-napi',
            optionalDependencies: { '@crossbind/extension-zlib-standalone-napi-linux-x64': '2.0.0' },
        };

        expect(addonsInPackages()).toBe(true);
        state.config.package = { name: 'demo-app', optionalDependencies: { fsevents: '2.3.3' } };
        expect(addonsInPackages()).toBe(false);
    });

    test('tells the loader only about the platforms the package publishes addons for', () => {
        const linux = { ...target, platform: 'linux', arch: 'x64' };
        state.targets = [target, { ...target, arch: 'x64' }, linux];
        state.config.package = {
            name: '@crossbind/extension-zlib-standalone-napi',
            optionalDependencies: {
                '@crossbind/extension-zlib-standalone-napi-darwin-arm64': '2.0.0',
                '@crossbind/extension-zlib-standalone-napi-linux-x64': '2.0.0',
            },
        };

        expect(Object.keys(nodeLoaderConfig(linux).env)).toEqual(['darwin-arm64', 'linux-x64']);
    });

    test('bundles the loader alone, linking no addon', async () => {
        await bundleNodeLoader(target);

        expect(run).not.toHaveBeenCalled();
        expect(written.map(({ output }) => output.file)).toEqual([`${work}/demo.native.cjs`]);
    });

    test('serves the cached addon while its link inputs are unchanged', async () => {
        await buildNode(target, { force: true });
        run.mockClear();

        const built = await buildNode(target);

        expect(built).toBe(false);
        expect(run).not.toHaveBeenCalled();
    });

    test('relinks when the link inputs change', async () => {
        await buildNode(target, { force: true });
        run.mockClear();
        state.config.export.wholeArchive = true;

        const built = await buildNode(target);

        expect(built).toBe(true);
        expect(run).toHaveBeenCalledTimes(2);
    });

    // The flat ABI's adapter, which the link compiles, includes its header.
    test("relinks when the flat ABI's header changes", async () => {
        abi.dir = upath.join(upath.normalize(work), 'abi');
        fs.mkdirSync(upath.join(abi.dir, 'include'), { recursive: true });
        fs.writeFileSync(upath.join(abi.dir, 'include', 'crossbind_embind.h'), '// v1\n');
        await buildNode(target, { force: true });
        run.mockClear();
        fs.writeFileSync(upath.join(abi.dir, 'include', 'crossbind_embind.h'), '// v1, with one more declaration\n');

        const built = await buildNode(target);

        abi.dir = null;
        expect(built).toBe(true);
        expect(run).toHaveBeenCalledTimes(2);
    });

    test('builds macOS addons only on a macOS host', async () => {
        const platform = vi.spyOn(process, 'platform', 'get').mockReturnValue('linux');

        const built = await buildNode(target, { force: true });

        platform.mockRestore();
        expect(built).toBe(false);
        expect(run).not.toHaveBeenCalled();
    });

    test('leaves Rust packages to the consuming app', async () => {
        state.config.export.type = 'rust';
        state.config.export.options = { crate: 'crate' };

        const built = await buildNode(target, { force: true });

        expect(built).toBe(false);
        expect(run).not.toHaveBeenCalled();
    });
});

describe('publishNodeData', () => {
    let work;
    let source;

    beforeEach(() => {
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-nodedata-'));
        source = `${work}/dep/share/gdal`;
        fs.mkdirSync(source, { recursive: true });
        fs.writeFileSync(`${source}/gdalvrt.xsd`, 'v1');
        state.config = { paths: { build: work, output: `${work}/out` } };
        getData.mockReset();
        getData.mockImplementation((kind) => (kind === 'data' ? { [source]: 'gdal', [`${work}/missing`]: 'proj' } : {}));
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('puts each dependency data directory under dist/data, where the loader looks', () => {
        publishNodeData(target, { refresh: false });

        expect(fs.readFileSync(`${work}/out/data/gdal/gdalvrt.xsd`, 'utf8')).toBe('v1');
        expect(fs.existsSync(`${work}/out/data/proj`)).toBe(false);
    });

    test('rejects a destination that would replace a folder outside data', () => {
        getData.mockReturnValue({ [source]: '../other' });
        expect(() => publishNodeData(target, { refresh: true })).toThrow(/outside the data folder/);
    });

    test.each(['browser', 'edge'])('a %s link leaves Node data intact, including on a cached rebuild', (runtimeEnv) => {
        const node = { platform: 'wasm', runtimeEnv: 'node' };
        publishNodeData(node, { refresh: true });
        fs.writeFileSync(`${source}/gdalvrt.xsd`, 'v2');
        publishNodeData({ platform: 'wasm', runtimeEnv }, { refresh: true });
        expect(fs.readFileSync(`${work}/out/data/gdal/gdalvrt.xsd`, 'utf8')).toBe('v1');
        fs.rmSync(`${work}/out/data`, { recursive: true });
        publishNodeData(node, { refresh: false });
        expect(fs.readFileSync(`${work}/out/data/gdal/gdalvrt.xsd`, 'utf8')).toBe('v2');
    });

    test('keeps published data for a cached addon and replaces it after a relink', () => {
        publishNodeData(target, { refresh: false });
        fs.writeFileSync(`${source}/gdalvrt.xsd`, 'v2');

        publishNodeData(target, { refresh: false });
        expect(fs.readFileSync(`${work}/out/data/gdal/gdalvrt.xsd`, 'utf8')).toBe('v1');

        publishNodeData(target, { refresh: true });
        expect(fs.readFileSync(`${work}/out/data/gdal/gdalvrt.xsd`, 'utf8')).toBe('v2');
    });
});

describe('the files a build reads under a folder', () => {
    test("are its files, without a build's output, a package's own packages, a repository's history or a link that leads nowhere", () => {
        const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-files-under-'));
        ['native/clipboard.cpp', '.crossbind/build/app.fingerprint', 'node_modules/dep/dep.cpp', '.git/HEAD'].forEach((file) => {
            fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
            fs.writeFileSync(path.join(dir, file), '');
        });
        fs.symlinkSync(path.join(dir, 'missing.cpp'), path.join(dir, 'native', 'gone.cpp'));
        expect(filesUnder([dir, path.join(dir, 'none')])).toEqual([`${dir}/${path.join('native', 'clipboard.cpp')}`]);
        fs.rmSync(dir, { recursive: true, force: true });
    });

    test('are found without opening the folders left out, whose links may lead back to the folder itself', () => {
        const dir = fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-files-under-'));
        const locked = upath.join(dir, 'node_modules', 'locked');
        fs.mkdirSync(upath.join(dir, 'native'));
        fs.writeFileSync(upath.join(dir, 'native', 'clipboard.cpp'), '');
        fs.mkdirSync(locked, { recursive: true });
        // A folder nobody may read stands in for a link cycle: a walk that opens it fails at once instead of never ending.
        fs.chmodSync(locked, 0o000);
        try {
            expect(filesUnder([dir]).map((file) => upath.normalize(file))).toEqual([upath.join(dir, 'native', 'clipboard.cpp')]);
        } finally {
            fs.chmodSync(locked, 0o700);
            fs.rmSync(dir, { recursive: true, force: true });
        }
    });
});
