import appOutput from '../../../extensions/app/index.js';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { getContentHash } from '../src/utils/hash.js';

const { run, state, getData, getCmakeParameters } = vi.hoisted(() => ({
    run: vi.fn(), state: { config: {} }, getData: vi.fn(), getCmakeParameters: vi.fn(() => []),
}));

vi.mock('../src/actions/run.js', () => ({ default: (_config, ...args) => run(...args) }));
vi.mock('../../../extensions/rust/src/buildCargo.js', () => ({ default: vi.fn() }));
vi.mock('../src/actions/getCmakeParameters.js', () => ({ default: (_config, ...args) => getCmakeParameters(...args) }));
vi.mock('../src/actions/getData.js', () => ({ default: (_config, ...args) => getData(...args) }));
vi.mock('../src/utils/logger.js', () => ({
    default: { info() {}, error() {}, startStep() {}, doneStep() {}, cachedStep() {} },
}));


const { default: createLib } = await import('../src/actions/createLib.js');
const { default: buildCargo } = await import('../../../extensions/rust/src/buildCargo.js');

const target = {
    platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', path: 'wasm-wasm32-st-release',
};

describe('createLib cache', () => {
    let work;
    let bridge;
    let header;

    const build = (options = {}) => {
        run.mockClear();
        createLib(state.config, target, 'Bridge', { buildSource: false, nativeGlob: [bridge], ...options });
        // run is mocked, so stand in for `make install` creating the library directory.
        fs.mkdirSync(`${work}/build/Bridge-Release/prebuilt/${target.path}/lib`, { recursive: true });
        return run.mock.calls.length > 0;
    };

    beforeEach(() => {
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-createlib-'));
        bridge = `${work}/bridge.i.cpp`;
        header = `${work}/val.h`;
        fs.writeFileSync(bridge, '// bridge');
        fs.writeFileSync(header, '// runtime v1');
        getData.mockReset();
        getData.mockReturnValue([]);
        buildCargo.mockReset();
        state.config = {
            paths: { build: `${work}/build`, cmakeDir: `${work}/cmake` },
            build: {},
            export: {},
            allDependencyPaths: { [target.path]: {} },
        };
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('only a link flag that changes bridge compilation invalidates the archive', () => {
        const link = [];
        getData.mockImplementation(kind => kind === 'linkFlags' ? link : []);
        expect(build()).toBe(true);
        link.push('-sSTACK_SIZE=1MB');
        expect(build()).toBe(false);
        link.push('-sJSPI');
        expect(build()).toBe(true);
        expect(run.mock.calls[0][4].params).toContain('CXXFLAGS=-DCROSSBIND_JSPI');
        expect(build()).toBe(false);
        link.pop();
        expect(build()).toBe(true);
    });

    test('serves the built library while its sources are unchanged', () => {
        expect(build()).toBe(true);

        expect(build()).toBe(false);
    });

    test('builds an automatically loaded cargo dependency without CMake dependency paths', () => {
        state.config.export.type = 'rust';
        state.config.export.options = { crate: 'crate' };
        delete state.config.allDependencyPaths;
        buildCargo.mockImplementation((_target, libdir) => {
            fs.mkdirSync(`${libdir}/lib`, { recursive: true });
            return true;
        });
        run.mockClear();

        expect(createLib(state.config, target, 'Source', { buildSource: true })).toBe(true);
        expect(buildCargo).toHaveBeenCalledOnce();
        expect(run).not.toHaveBeenCalled();
    });

    // A library built before Android libraries linked the shared C++ runtime carries libc++, and exports it, until it links
    // again; the key of one built then names no runtime.
    test('links an Android library built before the shared C++ runtime again, once', () => {
        const android = {
            platform: 'android', arch: 'arm64-v8a', runtime: 'mt', buildType: 'release', path: 'android-arm64-v8a-mt-release',
        };
        state.config.system = {};
        state.config.allDependencyPaths = { [android.path]: {} };
        const libdir = upath.join(work, 'build', 'Bridge-Release', 'prebuilt', android.path);
        const buildAndroid = () => {
            run.mockClear();
            createLib(state.config, android, 'Bridge', { buildSource: false, nativeGlob: [bridge] });
            fs.mkdirSync(upath.join(libdir, 'lib'), { recursive: true });
            return run.mock.calls.length > 0;
        };
        buildAndroid();
        fs.writeFileSync(upath.join(libdir, 'crossbind-emccflags.fingerprint'), getContentHash(JSON.stringify([])));

        expect(buildAndroid()).toBe(true);
        expect(buildAndroid()).toBe(false);
    });

    // A project's library is named after it, so the same folder built under another name, as a second project, links a
    // library its first build did not make.
    test("rebuilds when the project's name changes", () => {
        state.config.general = { name: 'device-check' };
        expect(build()).toBe(true);
        expect(build()).toBe(false);
        state.config.general = { name: 'device-check-2' };

        expect(build()).toBe(true);
        expect(build()).toBe(false);
    });

    // A dependency's compile options (Lerc's LERC_STATIC on Windows) change how the same sources compile.
    test('rebuilds when the compile options the dependencies declare change', () => {
        build();
        getData.mockImplementation((kind) => (kind === 'compileFlags' ? ['-DLERC_STATIC'] : []));

        expect(build()).toBe(true);
    });

    test('refreshes CMake’s cached environment when JSPI is enabled or disabled', () => {
        expect(build()).toBe(true);
        for (const flags of [['-sJSPI'], []]) {
            getData.mockImplementation(kind => kind === 'linkFlags' ? flags : []);
            expect(build({ bypassCmake: true })).toBe(true);
            const configure = run.mock.calls.find(([, args]) => args[0] === 'cmake');
            expect(configure?.[1]).toEqual(expect.arrayContaining(['-UCMAKE_C_FLAGS', '-UCMAKE_CXX_FLAGS']));
            expect(configure[4].params.includes('CXXFLAGS=-DCROSSBIND_JSPI')).toBe(flags.length > 0);
            expect(build()).toBe(false);
        }
    });

    test('rebuilds when a header the sources compile against changes', () => {
        build({ inputs: [header] });
        fs.writeFileSync(header, '// runtime v2');

        expect(build({ inputs: [header] })).toBe(true);
    });

    // A header edit can leave SWIG's output as it was (gdal3.js changed a parameter's type): the bridge is made again,
    // with another key, and the objects compiled from the old header are stale.
    test('rebuilds when a bridge is made again from a changed header, though its text is the same', () => {
        fs.writeFileSync(`${bridge}.key`, 'header v1');
        expect(build()).toBe(true);
        expect(build()).toBe(false);
        fs.writeFileSync(`${bridge}.key`, 'header v2');

        expect(build()).toBe(true);
    });

    test('rebuilds when a bridge the listed one depends on is made again from a changed header', () => {
        const dependency = `${work}/types.i.cpp`;
        fs.writeFileSync(dependency, '// dependency bridge');
        fs.writeFileSync(`${bridge}.deps`, `${dependency}\n`);
        fs.writeFileSync(`${dependency}.key`, 'header v1');
        build();
        fs.writeFileSync(`${dependency}.key`, 'header v2');

        expect(build()).toBe(true);
    });

    // An older crossbind, or a cache CI restores, leaves its bridges without keys.
    test('serves the library built from bridges without keys until one is made again', () => {
        expect(build()).toBe(true);
        expect(build()).toBe(false);
        fs.writeFileSync(`${bridge}.key`, 'header v2');

        expect(build()).toBe(true);
    });
});

describe('createLib wasi source', () => {
    const wasi = {
        platform: 'wasi', arch: 'wasm32', runtime: 'st', buildType: 'release', path: 'wasi-wasm32-st-release',
    };
    let work;
    let header;

    const build = () => {
        run.mockClear();
        createLib(state.config, wasi, 'Source', { buildSource: true });
        fs.mkdirSync(`${work}/build/Source-Release/prebuilt/${wasi.path}/lib`, { recursive: true });
        return run.mock.calls.length > 0;
    };

    beforeEach(() => {
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-createlib-wasi-'));
        const runtime = `${work}/cli`;
        header = `${runtime}/http.h`;
        wasi.compileInputs = [header];
        fs.mkdirSync(path.dirname(header), { recursive: true });
        fs.writeFileSync(header, '// api v1');
        fs.writeFileSync(`${runtime}/stubs.c`, '');
        getData.mockReset();
        getData.mockReturnValue([]);
        state.config = {
            paths: {
                build: `${work}/build`, cmakeDir: `${work}/cmake`, cli: `${work}/cli`, native: [],
            },
            build: {},
            export: {},
            allDependencyPaths: { [wasi.path]: {} },
        };
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('an HTTP output supplies its public include directory and tracks the header', async () => {
        const extension = (await import('@crossbind/extension-wasi-http')).default();
        const spec = extension.outputs['wasi-http'];
        const [include] = spec.compileFlags({ root: extension.root });
        expect(include.startsWith('-I')).toBe(true);
        expect(spec.inputs()).toContain(include.slice(2) + '/crossbind/http.h');
    });

    test('a compile input directory tracks edits but ignores its output tree', () => {
        const input = upath.dirname(header);
        const output = input + '/release';
        state.config.paths.output = output;
        wasi.compileInputs = [input];
        expect(build()).toBe(true);
        fs.mkdirSync(output);
        fs.writeFileSync(output + '/app.wasm', 'built');
        expect(build()).toBe(false);
        fs.writeFileSync(header, '// api v2');
        expect(build()).toBe(true);
    });

    test('rebuilds when crossbind brings a new <crossbind/http.h>', () => {
        expect(build()).toBe(true);
        expect(build()).toBe(false);
        fs.writeFileSync(header, '// api v2');

        expect(build()).toBe(true);
    });
});

describe('createLib app source', () => {
    const linux = {
        platform: 'linux', arch: 'x64', runtime: 'mt', buildType: 'release', path: 'linux-x64-mt-release',
    };
    let work;
    let header;

    const build = (target) => {
        run.mockClear();
        getCmakeParameters.mockClear();
        createLib(state.config, target, 'Source', { buildSource: true });
        fs.mkdirSync(`${work}/build/Source-Release/prebuilt/${target.path}/lib`, { recursive: true });
        return run.mock.calls.length > 0;
    };
    const headerDirs = () => getCmakeParameters.mock.calls.at(-1)[1].headerDirs;

    beforeEach(() => {
        work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-createlib-app-'));
        header = `${work}/app-host/cpp/include/crossbind/app.h`;
        fs.mkdirSync(path.dirname(header), { recursive: true });
        fs.writeFileSync(header, '// api v1');
        getData.mockReset();
        getData.mockReturnValue([]);
        state.config = {
            paths: {
                build: `${work}/build`, cmakeDir: `${work}/cmake`, cli: `${work}/cli`, native: [],
            },
            build: {},
            export: {},
            target: { output: 'app' },
            extensions: [{ ...appOutput(), root: `${work}/app-host`, host: async () => ({}) }],
            allDependencyPaths: { [linux.path]: {}, 'wasm-wasm32-st-release': {} },
        };
    });

    afterEach(() => {
        fs.rmSync(work, { recursive: true, force: true });
    });

    test("a library's app-flavoured archives need no app host", () => {
        state.config.target = { output: 'browser' };
        state.config.extensions = [];

        expect(build({ ...linux, output: 'app' })).toBe(true);
        expect(headerDirs()).toEqual([]);
    });

    test("an app's code compiles against a staged <crossbind/app.h> in every flavour of an app platform", () => {
        expect(build({ ...linux, output: 'node' })).toBe(true);
        expect(headerDirs()).toEqual([`${work}/build/Source-Release/${linux.path}/crossbind-app/include`]);
        expect(fs.readFileSync(`${headerDirs()[0]}/crossbind/app.h`, 'utf8')).toBe('// api v1');

        // The flavours share one build, so the next one finds it built.
        expect(build({ ...linux, output: 'app' })).toBe(false);
    });

    test("an app's web build gets no <crossbind/app.h>", () => {
        build({
            platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', path: 'wasm-wasm32-st-release', output: 'browser',
        });

        expect(headerDirs()).toEqual([]);
    });

    test('rebuilds when the app host brings a new <crossbind/app.h>', () => {
        const app = { ...linux, output: 'app' };
        expect(build(app)).toBe(true);
        expect(build(app)).toBe(false);
        fs.writeFileSync(header, '// api v2');

        expect(build(app)).toBe(true);
    });
});

// A header edit rebuilds the archive. CMake's configure, a second or so in a container, runs only when what it reads changes.
describe('createLib configure', () => {
    let work;
    const wasm = { platform: 'wasm', arch: 'wasm32', runtime: 'st', buildType: 'release', path: 'wasm-wasm32-st-release' };
    const cmakeDir = () => `${work}/cmake`;
    const buildPath = () => `${work}/build/Source-Release/${wasm.path}`;
    const configures = (target = wasm) => {
        run.mockClear();
        createLib(state.config, target, 'Source', { buildSource: true, force: true });
        return run.mock.calls.filter(([, args]) => args[0] === 'cmake' && args[1] === cmakeDir()).length;
    };
    const prebuilt = (name, text) => {
        const dir = `${work}/node_modules/${name}/dist/prebuilt`;
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(`${dir}/CMakeLists.txt`, text);
        return dir;
    };

    beforeEach(() => {
        vi.stubEnv('CROSSBIND_RUNNER', '');
        vi.stubEnv('CROSSBIND_SCCACHE', '');
        work = upath.normalize(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-configure-')));
        fs.mkdirSync(cmakeDir());
        fs.writeFileSync(`${cmakeDir()}/CMakeLists.txt`, 'project(crossbind)');
        run.mockReset();
        // Stands in for CMake writing its cache, which names the project and the tree as the container saw them.
        run.mockImplementation((_program, args, prefix, target) => {
            if (args[0] !== 'cmake' || args[1] !== cmakeDir()) return;
            const tree = `build/${prefix}/${target.path}`;
            fs.mkdirSync(`${work}/${tree}`, { recursive: true });
            fs.writeFileSync(`${work}/${tree}/CMakeCache.txt`,
                `CMAKE_CACHEFILE_DIR:INTERNAL=/tmp/crossbind/live/${tree}\nCMAKE_HOME_DIRECTORY:INTERNAL=/tmp/crossbind/live/cmake\n`);
        });
        getData.mockReset();
        getData.mockReturnValue([]);
        getCmakeParameters.mockReset();
        getCmakeParameters.mockReturnValue(['-DNATIVE_GLOB=/project/src/native/*.cpp']);
        state.config = {
            paths: { base: work, build: `${work}/build`, cmakeDir: cmakeDir(), cmake: `${cmakeDir()}/CMakeLists.txt`, cliCMakeListsTxt: `${cmakeDir()}/CMakeLists.txt` },
            build: {},
            export: {},
            allDependencyPaths: { [wasm.path]: {} },
        };
    });

    afterEach(() => {
        vi.unstubAllEnvs();
        fs.rmSync(work, { recursive: true, force: true });
    });

    test('configures once, then only makes while what the configure reads is unchanged', () => {
        expect(configures()).toBe(1);
        expect(configures()).toBe(0);
        expect(configures()).toBe(0);
        expect(run.mock.calls.map(([, args]) => args[0])).toEqual(['make']);
    });

    test('configures again when its arguments, the CMake project or a prebuilt dependency change, by contents', () => {
        const webp = prebuilt('@crossbind/extension-webp-wasm', 'set(FILES "libwebp.a")');
        getCmakeParameters.mockReturnValue(['-DNATIVE_GLOB=/project/src/native/*.cpp', `-DDEPENDS_CMAKE_PATHS=${webp}`]);
        expect(configures()).toBe(1);
        expect(configures()).toBe(0);

        // npm unpacks every file with one old date, so an update changes contents but not times.
        const packed = new Date('1985-10-26T08:15:00Z');
        for (const [file, text] of [[`${webp}/CMakeLists.txt`, 'set(FILES "libwebp.a;libsharpyuv.a")'], [`${cmakeDir()}/CMakeLists.txt`, 'project(crossbind) # v2']]) {
            fs.writeFileSync(file, text);
            fs.utimesSync(file, packed, packed);
            expect(configures()).toBe(1);
            expect(configures()).toBe(0);
        }

        getCmakeParameters.mockReturnValue(['-DNATIVE_GLOB=/project/src/native/*.cpp', `-DDEPENDS_CMAKE_PATHS=${webp}`, '-DCOMPILE_OPTIONS=-O2']);
        expect(configures()).toBe(1);
        vi.stubEnv('CROSSBIND_SCCACHE', '1');
        expect(configures()).toBe(1);
        fs.rmSync(`${buildPath()}/CMakeCache.txt`);
        expect(configures()).toBe(1);
        expect(configures()).toBe(0);
    });

    test('a configure that failed runs again', () => {
        expect(configures()).toBe(1);
        getCmakeParameters.mockReturnValue(['-DNATIVE_GLOB=/project/src/native/*.cpp', '-DCOMPILE_OPTIONS=-O2']);
        run.mockImplementationOnce(() => { throw new Error('cmake failed'); });
        expect(() => configures()).toThrow('cmake failed');

        expect(configures()).toBe(1);
    });

    test("always configures another project's CMake or a dependency built from sources", () => {
        const always = () => [configures(), configures()];

        state.config.paths.cmake = `${work}/project/CMakeLists.txt`;
        expect(always()).toEqual([1, 1]);
        state.config.paths.cmake = state.config.paths.cliCMakeListsTxt;
        getCmakeParameters.mockReturnValue([`-DDEPENDS_CMAKE_PATHS=${prebuilt('zlib', '')};${work}/packages/own-library`]);
        expect(always()).toEqual([1, 1]);
    });

    test("every glob in crossbind's CMake project lets make notice a source added or removed", () => {
        const project = fs.readFileSync(upath.resolve(import.meta.dirname, '../src/assets/cmake/CMakeLists.txt'), 'utf8');
        const globs = project.match(/file\(GLOB[^)]*\)/g);

        expect(globs.length).toBeGreaterThan(0);
        for (const glob of globs) expect(glob).toMatch(/^file\(GLOB(?:_RECURSE)? \w+ CONFIGURE_DEPENDS /);
    });
});
