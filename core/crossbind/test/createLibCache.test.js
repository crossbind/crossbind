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
