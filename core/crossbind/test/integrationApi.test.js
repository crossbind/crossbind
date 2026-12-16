import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import upath from 'upath';

// crossbind's integration api, which a bundler's plugin reaches crossbind through, with the steps under it stood in for.
const holder = {
    config: {}, targets: [], web: [],
};
vi.mock('../src/state/index.js', () => ({
    default: {
        get config() { return holder.config; },
        get targets() { return holder.targets; },
    },
}));
vi.mock('../src/actions/target.js', () => ({
    getTargetParams: (params) => ({ ...params, from: 'web' }),
    getFilteredBuildTargets: (params, filter) => holder.web
        .filter((target) => target.buildType === filter.buildType && (!filter.runtimeEnv || target.runtimeEnv === filter.runtimeEnv)),
}));
vi.mock('../src/actions/buildDependencies.js', () => ({ default: vi.fn(async () => {}) }));
vi.mock('../../../extensions/cpp/src/createInterface.js', () => ({ default: vi.fn((header) => `${header}.bridge`) }));
vi.mock('../src/actions/createLib.js', () => ({ default: vi.fn(() => false) }));
vi.mock('../src/actions/buildWasm.js', () => ({ default: vi.fn(async () => {}) }));
vi.mock('../src/actions/isSourceNewer.js', () => ({ default: vi.fn(() => false) }));
vi.mock('../src/actions/getAllBridges.js', () => ({ default: vi.fn(() => ['on-disk.i.cpp']) }));
vi.mock('../src/actions/pageLicenses.js', () => ({ default: vi.fn(async () => ({ fileName: 'licenses.json', source: '[]' })) }));
vi.mock('../src/integration/getCrossbindScript.js', async (importOriginal) => ({
    default: vi.fn((target, bridge) => `module of ${bridge}`),
    getLanguageScript: vi.fn((target, file) => `rust module of ${file}`),
    getLicensesScript: (await importOriginal()).getLicensesScript,
}));
vi.mock('../src/integration/getDependFilePath.js', () => ({ default: vi.fn((source) => (source === 'dep/x.h' ? '/deps/x.h' : undefined)) }));
vi.mock('../../../extensions/cpp/src/bindImports.js', () => ({ default: vi.fn(() => []) }));
vi.mock('../src/utils/appSources.js', () => ({
    default: vi.fn(() => ['/project/src/main.js']),
    isAppSource: vi.fn((project, file) => file.endsWith('.js')),
}));
const { default: integrationApi } = await import('../src/integration/api.js');
const { default: buildDependencies } = await import('../src/actions/buildDependencies.js');
const { default: createBridgeFile } = await import('../../../extensions/cpp/src/createInterface.js');
const { default: createLib } = await import('../src/actions/createLib.js');
const { default: buildWasm } = await import('../src/actions/buildWasm.js');
const { default: isSourceNewer } = await import('../src/actions/isSourceNewer.js');
const { default: pageLicensesAsset } = await import('../src/actions/pageLicenses.js');
const { default: getCrossbindScript, getLanguageScript } = await import('../src/integration/getCrossbindScript.js');

const web = (buildType) => ({
    platform: 'wasm',
    arch: 'wasm32',
    runtime: 'st',
    buildType,
    runtimeEnv: 'browser',
    path: `wasm-wasm32-st-${buildType}`,
    jsName: `${buildType}.js`,
    wasmName: `${buildType}.wasm`,
    dataTxtName: `${buildType}.data.txt`,
});
const release = web('release');
const debug = web('debug');
const COMMON_BRIDGES = '/cli/assets/cpp-runtime/commonBridges.cpp';
let work;

beforeEach(() => {
    work = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-integration-api-'))));
    fs.mkdirSync(`${work}/build/bridge`, { recursive: true });
    holder.config = {
        ext: { source: ['cpp', 'c'] },
        paths: {
            project: work, build: `${work}/build`, cache: `${work}/cache`, output: `${work}/build`, native: [`${work}/src/native`], cli: '/cli',
        },
        allDependencies: [],
    };
    holder.targets = [release, debug, { platform: 'ios', arch: 'arm64', buildType: 'release' }];
    holder.web = [release, debug];
    vi.clearAllMocks();
    isSourceNewer.mockReturnValue(false);
    createLib.mockReturnValue(false);
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

describe('the targets of the page a tool builds', () => {
    test('a flat project keeps the bundler directory and its chosen web machines', async () => {
        const { default: loadConfig } = await import('../src/state/loadConfig.js');
        fs.writeFileSync(`${work}/package.json`, '{"name":"demo"}');
        holder.config = await loadConfig(work, undefined, { platform: 'wasm', source: {
            output: ['browser', 'node-addon'], platforms: ['macos', 'wasm'], threading: 'mt', outDir: 'release',
            arch: ({ platform, buildType }) => (platform === 'wasm' && buildType === 'release' ? 'wasm64' : null),
        } });
        holder.targets = [release, debug].map((t) => ({ ...t, arch: t === release ? 'wasm64' : 'wasm32', runtime: 'mt' }));
        const api = integrationApi();
        expect(api.dirs.output).toBeNull();
        expect(api.web.release).toMatchObject({ arch: 'wasm64', runtime: 'mt' });
        expect(api.web.debug).toMatchObject({ arch: 'wasm32', runtime: 'mt' });
    });

    test("a browser's wasm, release and debug", () => {
        expect(integrationApi().targets).toMatchObject({ release, debug });
    });

    test('each of release and debug stands in for the other', () => {
        holder.web = [release];
        expect(integrationApi().targets).toMatchObject({ release, debug: release });
        holder.web = [debug];
        expect(integrationApi().targets).toMatchObject({ release: debug, debug });
    });

    test('a project that builds no wasm32 browser target stops, naming why', () => {
        holder.web = [];
        expect(() => integrationApi().targets).toThrow('crossbind.config.js leaves no wasm32 browser target');
        expect(integrationApi().web).toBeNull();
    });

    test("React Native's target for iOS and Android", () => {
        expect(integrationApi().nativeTarget('ios')).toBe(holder.targets[2]);
        expect(integrationApi().nativeTarget('android')).toBeUndefined();
    });
});

describe('what a native import becomes', () => {
    test('tells headers, modules, sources and Rust apart', () => {
        const { kindOf } = integrationApi();
        expect(['a.h', 'b.hpp', 'c.i', 'd.cpp', 'e.rs', 'f.js', 'g.h?import'].map(kindOf))
            .toEqual(['header', 'header', 'module', 'source', 'rust', null, null]);
    });

    test('names the languages it binds and the one a file is, so a tool names none', () => {
        const { languages, languageOf } = integrationApi();
        expect(languages()).toEqual([
            { name: 'cpp', files: ['h', 'hpp', 'hxx', 'hh', 'i'], schemes: [] }, { name: 'rust', files: ['rs'], schemes: ['cargo'] },
        ]);
        expect(['e.rs', 'a.h', 'c.i', 'f.js'].map(languageOf)).toEqual(['rust', 'cpp', 'cpp', null]);
    });

    test('a header binds for the target and becomes its module, its bridge kept for the link', async () => {
        const api = integrationApi();
        expect(api.transform('/project/src/native.h', release, { base: '/app/', liveExports: true })).toBe('module of /project/src/native.h.bridge');
        expect(createBridgeFile).toHaveBeenCalledWith('/project/src/native.h', release);
        expect(getCrossbindScript).toHaveBeenCalledWith(release, '/project/src/native.h.bridge', { base: '/app/', liveExports: true, atBase: false });
        await api.link(release);
        expect(createLib).toHaveBeenCalledWith(release, 'Bridge', expect.objectContaining({ nativeGlob: [COMMON_BRIDGES, '/project/src/native.h.bridge'] }));
    });

    test('a Rust surface needs no bridge, and other files are none of crossbind', () => {
        const api = integrationApi();
        expect(api.transform('/project/src/lib.rs', release, { base: '/app/', atBase: true })).toBe('rust module of /project/src/lib.rs');
        expect(getLanguageScript).toHaveBeenCalledWith(release, '/project/src/lib.rs', { base: '/app/', atBase: true });
        expect(createBridgeFile).not.toHaveBeenCalled();
        expect(api.transform('/project/src/main.js', release)).toBeNull();
    });

    test('a file of the native folders that no language builds stops, as a tool would read it as JavaScript', () => {
        const api = integrationApi();
        expect(() => api.transform(`${work}/src/native/hull.zig`, release)).toThrow(
            'crossbind: src/native/hull.zig: no extension of this project builds .zig files. List the one that does in crossbind.config.js (crossbind add <its package>); crossbind.dev/extensions lists them.',
        );
        expect(api.transform(`${work}/src/native/notes.md?raw`, release)).toBeNull();
        expect(api.transform(`${work}/src/native/glue.ts`, release)).toBeNull();
        expect(api.transform(`${work}/src/lib.zig`, release)).toBeNull();
    });

    test('a C or C++ header of a project that lists no cpp stops, naming cpp', async () => {
        const { languages, useLanguages } = await import('../src/utils/languages.js');
        const listed = languages().map((language) => ({ name: language.name, language }));
        const listedOf = (extensions) => ({ ext: holder.config.ext, extensions, packageSources: [] });
        useLanguages(listedOf(listed.filter(({ name }) => name !== 'cpp')));
        try {
            expect(() => integrationApi().transform(`${work}/src/native/math.hpp`, release)).toThrow(
                "crossbind: src/native/math.hpp: no extension of this project builds .hpp files. C and C++ headers are cpp's: list cpp() in crossbind.config.js (crossbind add @crossbind/extension-cpp).",
            );
        } finally {
            useLanguages(listedOf(listed));
        }
    });

    test("resolves a dependency's file, and nothing else", () => {
        const api = integrationApi();
        expect(api.resolve('dep/x.h', release)).toBe('/deps/x.h');
        expect(api.resolve('react', release)).toBeNull();
    });
});

describe('the glue a tool links', () => {
    test('links the sources and the bridges, forcing the wasm when a lib was rebuilt', async () => {
        createLib.mockImplementation((target, kind) => kind === 'Source');
        await integrationApi().link(debug);
        expect(createLib).toHaveBeenCalledWith(debug, 'Source', { force: false, buildSource: true });
        expect(buildWasm).toHaveBeenCalledWith(debug, { force: true });
        expect(buildDependencies).not.toHaveBeenCalled();
    });

    test('builds the dependencies first when asked, for the build type linked', async () => {
        await integrationApi().link(debug, { prepare: true });
        expect(buildDependencies).toHaveBeenCalledWith({ targetParams: expect.objectContaining({ buildType: ['debug'] }) });
    });

    test('takes the bridges in the build directory for a tool that transformed in other processes', async () => {
        await integrationApi().link(release, { allBridges: true });
        expect(createLib).toHaveBeenCalledWith(release, 'Bridge', expect.objectContaining({ nativeGlob: [COMMON_BRIDGES, 'on-disk.i.cpp'] }));
    });

    test('a link asked for while one runs shares it; one asked for after it settles links again', async () => {
        let finish;
        buildWasm.mockImplementationOnce(() => new Promise((resolve) => { finish = resolve; }));
        const api = integrationApi();
        const first = api.link(debug);
        expect(api.link(debug)).toBe(first);
        finish();
        await first;
        await api.link(debug);
        expect(buildWasm).toHaveBeenCalledTimes(2);
    });

    // Each api has a linker of its own, as each of a tool's processes has: loaders that link, as Next's do under `next
    // dev`, would otherwise write one target's outputs at once.
    test('two processes link a target one after the other', async () => {
        let active = 0;
        let most = 0;
        buildWasm.mockImplementation(async () => {
            active += 1;
            most = Math.max(most, active);
            await new Promise((resolve) => { setTimeout(resolve, 100); });
            active -= 1;
        });
        await Promise.all([integrationApi().link(debug), integrationApi().link(debug)]);
        expect(buildWasm).toHaveBeenCalledTimes(2);
        expect(most).toBe(1);
    });

    test("names a web target's files", () => {
        expect(integrationApi().outputs(release).map(({ name, path, optional }) => [name, path, optional])).toEqual([
            ['crossbind.js', `${work}/build/release.js`, false],
            ['crossbind.wasm', `${work}/build/release.wasm`, false],
            ['crossbind.data.txt', `${work}/build/release.data.txt`, true],
        ]);
    });

    test('copies the files into a directory it makes, leaving out data the build has none of', () => {
        fs.writeFileSync(`${work}/build/release.js`, 'js');
        fs.writeFileSync(`${work}/build/release.wasm`, 'wasm');
        integrationApi().writeOutputs(release, `${work}/out/page`);
        expect(fs.readdirSync(`${work}/out/page`).sort()).toEqual(['crossbind.js', 'crossbind.wasm']);
    });

    test('leaves the output directory to the bundler', () => {
        expect(integrationApi().dirs.output).toBeNull();
        holder.config.paths.output = `${work}/public`;
        expect(integrationApi().dirs.output).toBeNull();
    });
});

describe('what a dev server answers for the page', () => {
    let server = null;
    const listen = (middleware) => new Promise((resolve) => {
        server = http.createServer((req, res) => middleware(req, res, () => {
            res.statusCode = 418;
            res.end('next');
        }));
        server.listen(0, '127.0.0.1', () => resolve(`http://127.0.0.1:${server.address().port}`));
    });

    afterEach(() => new Promise((resolve) => {
        server.close(resolve);
    }));

    test('serves the files under any base, with their type, isolated when asked', async () => {
        fs.writeFileSync(`${work}/build/debug.wasm`, 'wasm bytes');
        const url = await listen(integrationApi().serve(debug, { isolate: true }));
        const response = await fetch(`${url}/app/crossbind.wasm?v=1`);
        expect(response.status).toBe(200);
        expect(await response.text()).toBe('wasm bytes');
        expect(response.headers.get('content-type')).toBe('application/wasm');
        expect(response.headers.get('cross-origin-embedder-policy')).toBe('require-corp');
        expect((await fetch(`${url}/app/main.js`)).status).toBe(418);
    });

    test('answers 404 for a file the build has not made', async () => {
        const url = await listen(integrationApi().serve(debug));
        const response = await fetch(`${url}/crossbind.data.txt`);
        expect(response.status).toBe(404);
        expect(response.headers.get('cross-origin-opener-policy')).toBeNull();
    });

    test('links the glue a page asks for, and the wasm waits for that link', async () => {
        fs.writeFileSync(`${work}/build/debug.js`, 'glue');
        fs.writeFileSync(`${work}/build/debug.wasm`, 'old');
        let finish;
        const linking = new Promise((started) => {
            buildWasm.mockImplementationOnce(() => new Promise((done) => {
                finish = () => {
                    fs.writeFileSync(`${work}/build/debug.wasm`, 'linked');
                    done();
                };
                started();
            }));
        });
        const url = await listen(integrationApi().serve(debug, { link: { prepare: true } }));
        const glue = fetch(`${url}/crossbind.js`).then((response) => response.text());
        await linking;
        let isAnswered = false;
        const wasm = fetch(`${url}/crossbind.wasm`).then((response) => {
            isAnswered = true;
            return response.text();
        });
        await new Promise((resolve) => { setTimeout(resolve, 100); });
        expect(isAnswered).toBe(false);
        finish();
        expect(await glue).toBe('glue');
        expect(await wasm).toBe('linked');
        expect(buildDependencies).toHaveBeenCalledTimes(1);
    });

    test('answers a link that failed with its message', async () => {
        const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
        buildWasm.mockRejectedValueOnce(new Error('crossbind: the link failed'));
        const url = await listen(integrationApi().serve(debug, { link: {} }));
        const response = await fetch(`${url}/crossbind.js`);
        expect(response.status).toBe(500);
        expect(await response.text()).toBe('crossbind: the link failed');
        quiet.mockRestore();
    });
});

describe("a dev server's answer to an edit", () => {
    test('a header binds and relinks the debug glue', async () => {
        expect(await integrationApi().changed(`${work}/src/native.h`)).toEqual({});
        expect(createBridgeFile).toHaveBeenCalledWith(`${work}/src/native.h`, release);
        expect(createLib).toHaveBeenCalledWith(debug, 'Bridge', expect.objectContaining({ force: true }));
        expect(buildWasm).toHaveBeenCalledWith(debug, { force: true });
    });

    test('a source rebuilds its lib, and a Rust file its surface', async () => {
        const api = integrationApi();
        expect(await api.changed(`${work}/src/native.cpp`)).toEqual({});
        expect(createLib).toHaveBeenCalledWith(debug, 'Source', { force: true, buildSource: true, bypassCmake: true });
        expect(await api.changed(`${work}/src/lib.rs`)).toEqual({});
        expect(getLanguageScript).toHaveBeenCalledWith(debug, `${work}/src/lib.rs`);
    });

    test('an app source binds the headers it imports again, naming them when a bridge changed', async () => {
        const header = `${work}/src/native.h`;
        fs.mkdirSync(`${work}/src`, { recursive: true });
        fs.writeFileSync(header, 'int one();\n');
        const bridge = `${work}/build/bridge/native.h.i.cpp`;
        fs.writeFileSync(bridge, 'one');
        fs.writeFileSync(`${bridge}.source`, `${header}\n`);
        const api = integrationApi();
        createBridgeFile.mockReturnValueOnce(bridge);
        api.transform(header, release);
        createBridgeFile.mockImplementationOnce(() => fs.writeFileSync(bridge, 'one two'));
        expect(await api.changed(`${work}/src/main.js`)).toEqual({ headers: [header] });
        expect(await api.changed(`${work}/src/main.js`)).toBeNull();
    });

    test('what crossbind writes itself is no edit', async () => {
        expect(await integrationApi().changed(`${work}/build/bridge/x.h`)).toBeNull();
        expect(await integrationApi().changed(`${work}/cache/conan/x.h`)).toBeNull();
        expect(buildWasm).not.toHaveBeenCalled();
    });
});

describe("the page's licenses", () => {
    test('are written into the folder the glue goes to, which a tool may give as its working directory does', async () => {
        const cwd = process.cwd();
        process.chdir(work);
        try {
            expect(await integrationApi().licenses([`${work}/src/main.js`], { dir: 'dist/page' })).toEqual({ fileName: 'licenses.json', source: '[]' });
        } finally {
            process.chdir(cwd);
        }
        expect(fs.readFileSync(`${work}/dist/page/licenses.json`, 'utf8')).toBe('[]');
        expect(pageLicensesAsset).toHaveBeenCalledWith([`${work}/src/main.js`], { platform: 'wasm', runtimeEnv: null });
    });

    test('write nothing for a page that does not read them', async () => {
        pageLicensesAsset.mockResolvedValueOnce(null);
        expect(await integrationApi().licenses([`${work}/src/main.js`], { dir: `${work}/dist` })).toBeNull();
        expect(fs.existsSync(`${work}/dist`)).toBe(false);
    });

    test('are found from a list of files alone, which the api names', async () => {
        await expect(integrationApi().licenses({ 'main.js': { type: 'chunk' } }, { root: work }))
            .rejects.toThrow("crossbind: api.licenses(files) takes the files the page's output holds, a list of their paths as the tool names them.");
        expect(pageLicensesAsset).not.toHaveBeenCalled();
    });

    test('are read by the crossbind/licenses crossbind writes for the page, at the base the page loads the glue from, anew only as it changes', async () => {
        const file = integrationApi().licensesModule({ base: '/geosmith/' });
        expect(file).toBe(`${work}/build/licenses.mjs`);
        expect(fs.readFileSync(file, 'utf8')).toBe("import { licensesAt } from 'crossbind/runtime/licenses.js';\n\n"
            + 'export const licenses = () => licensesAt((typeof __webpack_public_path__ === \'string\' ? __webpack_public_path__ : "/geosmith/"));\n');
        const written = fs.statSync(file).mtimeMs;
        await new Promise((resolve) => { setTimeout(resolve, 20); });
        integrationApi().licensesModule({ base: '/geosmith/' });
        expect(fs.statSync(file).mtimeMs).toBe(written);
        integrationApi().licensesModule({ base: '/_next/static/crossbind/', atBase: true });
        expect(fs.readFileSync(file, 'utf8')).toContain('licensesAt("/_next/static/crossbind/")');
    });
});

describe('what a tool watches', () => {
    test('every file under the native directories that exist', () => {
        fs.mkdirSync(`${work}/src/native/inner`, { recursive: true });
        fs.writeFileSync(`${work}/src/native/a.cpp`, '');
        fs.writeFileSync(`${work}/src/native/inner/b.h`, '');
        holder.config.paths.native.push(`${work}/missing`);
        expect(integrationApi().nativeFiles().sort()).toEqual([`${work}/src/native/a.cpp`, `${work}/src/native/inner/b.h`]);
        expect(integrationApi().nativeDirs()).toEqual([`${work}/src/native`, `${work}/missing`]);
    });

    test("a cargo dependency's crate root, for a tool that resolves bare imports as Node does", () => {
        fs.mkdirSync(`${work}/rust/crate/src`, { recursive: true });
        fs.writeFileSync(`${work}/rust/crate/src/lib.rs`, '');
        holder.config.allDependencies = [
            { package: { name: '@demo/rust' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: `${work}/rust` } },
            { package: { name: '@demo/gone' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: `${work}/gone` } },
            { package: { name: '@demo/cpp' }, export: { type: 'cmake' }, paths: { project: `${work}/cpp` } },
        ];
        expect(integrationApi().packageEntries()).toEqual([{ name: '@demo/rust', entry: `${work}/rust/crate/src/lib.rs` }]);
    });
});
