import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import upath from 'upath';

// crossbind's integration api, which a bundler's plugin reaches crossbind through, with the steps under it stood in for.
const holder = {
    config: {}, web: [],
};
vi.mock('../src/actions/target.js', () => ({
    getFilteredBuildTargets: (_config, params, filter) => holder.web
        .filter((target) => target.buildType === filter.buildType && (!filter.output || target.output === filter.output)),
}));
vi.mock('../src/actions/buildDependencies.js', () => ({ default: vi.fn(async () => {}) }));
vi.mock('../../../extensions/cpp/src/createInterface.js', () => ({ default: vi.fn((header) => `${header}.bridge`) }));
vi.mock('../src/build/output.js', () => ({ buildOutput: vi.fn(async () => true) }));
vi.mock('../src/actions/getAllBridges.js', () => ({ default: vi.fn(() => ['on-disk.i.cpp']) }));
vi.mock('../src/actions/pageLicenses.js', () => ({ default: vi.fn(async () => ({ fileName: 'licenses.json', source: '[]' })) }));
vi.mock('../src/integration/getCrossbindScript.js', async (importOriginal) => ({
    default: vi.fn((_config, target, bridge) => `module of ${bridge}`),
    getLanguageScript: vi.fn((_config, target, file) => `rust module of ${file}`),
    getLicensesScript: (await importOriginal()).getLicensesScript,
}));
vi.mock('../src/integration/getDependFilePath.js', () => ({ default: vi.fn((_config, source) => (source === 'dep/x.h' ? '/deps/x.h' : undefined)) }));
vi.mock('../../../extensions/cpp/src/bindImports.js', () => ({ default: vi.fn(() => []) }));
vi.mock('../src/utils/appSources.js', () => ({
    default: vi.fn(() => ['/project/src/main.js']),
    isAppSource: vi.fn((project, file) => file.endsWith('.js')),
}));
const { default: integrationApi } = await import('../src/integration/api.js');
const { default: buildDependencies } = await import('../src/actions/buildDependencies.js');
const { default: createBridgeFile } = await import('../../../extensions/cpp/src/createInterface.js');
const { buildOutput } = await import('../src/build/output.js');
const { default: pageLicensesAsset } = await import('../src/actions/pageLicenses.js');
const { default: getCrossbindScript, getLanguageScript } = await import('../src/integration/getCrossbindScript.js');
const { default: getDependFilePath } = await import('../src/integration/getDependFilePath.js');
const { default: bindImports } = await import('../../../extensions/cpp/src/bindImports.js');

const web = (buildType) => ({
    platform: 'wasm',
    arch: 'wasm32',
    runtime: 'st',
    buildType,
    output: 'browser',
    path: `wasm-wasm32-st-${buildType}`,
    jsName: `${buildType}.js`,
    wasmName: `${buildType}.wasm`,
    dataTxtName: `${buildType}.data.txt`,
});
const release = web('release');
const debug = web('debug');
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
    holder.config.targets = [release, debug, { platform: 'ios', arch: 'arm64', buildType: 'release' }];
    holder.web = [release, debug];
    vi.clearAllMocks();
});

afterEach(() => {
    fs.rmSync(work, { recursive: true, force: true });
});

describe('the targets of the page a tool builds', () => {
    test('a flat project keeps the bundler directory and its chosen web machines', async () => {
        const { default: loadConfig } = await import('../src/config/loadConfig.js');
        fs.writeFileSync(`${work}/package.json`, '{"name":"demo"}');
        holder.config = await loadConfig(work, undefined, { platform: 'wasm', source: {
            output: ['browser', 'node-addon'], platforms: ['macos', 'wasm'], threading: 'mt', outDir: 'release',
            arch: ({ platform, buildType }) => (platform === 'wasm' && buildType === 'release' ? 'wasm64' : null),
        } });
        holder.config.targets = [release, debug].map((t) => ({ ...t, arch: t === release ? 'wasm64' : 'wasm32', runtime: 'mt' }));
        const api = integrationApi(holder.config);
        expect(api.dirs.output).toBeNull();
        expect(api.web.release).toMatchObject({ arch: 'wasm64', runtime: 'mt' });
        expect(api.web.debug).toMatchObject({ arch: 'wasm32', runtime: 'mt' });
    });

    test("a browser's wasm, release and debug", () => {
        expect(integrationApi(holder.config).targets).toMatchObject({ release, debug });
    });

    test('each of release and debug stands in for the other', () => {
        holder.web = [release];
        expect(integrationApi(holder.config).targets).toMatchObject({ release, debug: release });
        holder.web = [debug];
        expect(integrationApi(holder.config).targets).toMatchObject({ release: debug, debug });
    });

    test('a project that builds no wasm32 browser target stops, naming why', () => {
        holder.web = [];
        expect(() => integrationApi(holder.config).targets).toThrow('crossbind.config.js leaves no wasm32 browser target');
        expect(integrationApi(holder.config).web).toBeNull();
    });

    test("React Native's target for iOS and Android", () => {
        expect(integrationApi(holder.config).nativeTarget('ios')).toBe(holder.config.targets[2]);
        expect(integrationApi(holder.config).nativeTarget('android')).toBeUndefined();
    });
});

describe('what a native import becomes', () => {
    test('tells headers, modules, sources and Rust apart', () => {
        const { kindOf } = integrationApi(holder.config);
        expect(['a.h', 'b.hpp', 'c.i', 'd.cpp', 'e.rs', 'f.js', 'g.h?import'].map(kindOf))
            .toEqual(['header', 'header', 'module', 'source', 'rust', null, null]);
    });

    test('names the languages it binds and the one a file is, so a tool names none', () => {
        const { languages, languageOf } = integrationApi(holder.config);
        expect(languages()).toEqual([
            { name: 'cpp', files: ['h', 'hpp', 'hxx', 'hh', 'i'], schemes: [] }, { name: 'rust', files: ['rs'], schemes: ['cargo'] },
        ]);
        expect(['e.rs', 'a.h', 'c.i', 'f.js'].map(languageOf)).toEqual(['rust', 'cpp', 'cpp', null]);
    });

    test('a header binds for the target and becomes its module, its bridge kept for the link', async () => {
        const api = integrationApi(holder.config);
        expect(api.transform('/project/src/native.h', release, { base: '/app/', liveExports: true })).toBe('module of /project/src/native.h.bridge');
        expect(createBridgeFile).toHaveBeenCalledWith('/project/src/native.h', release);
        expect(getCrossbindScript).toHaveBeenCalledWith(holder.config, release, '/project/src/native.h.bridge', { base: '/app/', liveExports: true, atBase: false });
        await api.link(release);
        expect(buildOutput).toHaveBeenCalledWith(holder.config, expect.any(Map), expect.any(Object), expect.objectContaining({ pageBridges: ['/project/src/native.h.bridge'] }));
    });

    test('a Rust surface needs no bridge, and other files are none of crossbind', () => {
        const api = integrationApi(holder.config);
        expect(api.transform('/project/src/lib.rs', release, { base: '/app/', atBase: true })).toBe('rust module of /project/src/lib.rs');
        expect(getLanguageScript).toHaveBeenCalledWith(holder.config, release, '/project/src/lib.rs', { base: '/app/', atBase: true });
        expect(createBridgeFile).not.toHaveBeenCalled();
        expect(api.transform('/project/src/main.js', release)).toBeNull();
    });

    test('a file of the native folders that no language builds stops, as a tool would read it as JavaScript', () => {
        const api = integrationApi(holder.config);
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
            expect(() => integrationApi(holder.config).transform(`${work}/src/native/math.hpp`, release)).toThrow(
                "crossbind: src/native/math.hpp: no extension of this project builds .hpp files. C and C++ headers are cpp's: list cpp() in crossbind.config.js (crossbind add @crossbind/extension-cpp).",
            );
        } finally {
            useLanguages(listedOf(listed));
        }
    });

    test("resolves a dependency's file, and nothing else", () => {
        const api = integrationApi(holder.config);
        expect(api.resolve('dep/x.h', release)).toBe('/deps/x.h');
        expect(api.resolve('react', release)).toBeNull();
    });
});

describe('a bundle for a device beside the page', () => {
    test("takes the device's target, and binds and resolves with the device's libraries", async () => {
        const { languageConfig } = await import('../src/utils/languages.js');
        const page = holder.config;
        const ios = { ...page, targets: [{ platform: 'ios', arch: 'arm64', buildType: 'release' }] };
        const api = integrationApi(page, new Map([['ios', ios]]));
        const target = api.nativeTarget('ios');
        expect(target).toBe(ios.targets[0]);

        const read = [];
        const reads = (result) => () => {
            read.push(languageConfig(null));
            return result;
        };
        createBridgeFile.mockImplementationOnce(reads('ios.bridge')).mockImplementationOnce(reads('web.bridge'));
        bindImports.mockImplementationOnce(reads([]));
        api.transform('/project/src/native.h', target);
        api.transform('/project/src/native.h', release);
        api.bindImports('', '/project/src/main.js', target);
        expect(read).toEqual([ios, page, ios]);
        expect(getCrossbindScript.mock.calls.map(([config]) => config)).toEqual([ios, page]);
        api.resolve('dep/x.h', target);
        api.resolve('dep/x.h', release);
        expect(getDependFilePath.mock.calls.map(([config]) => config)).toEqual([ios, page]);
    });
});

describe('the glue a tool links', () => {
    test('links the requested build through the same output as a CLI build', async () => {
        await integrationApi(holder.config).link(debug);
        expect(buildOutput).toHaveBeenCalledWith(holder.config, expect.any(Map), expect.objectContaining({ buildType: ['debug'] }), { pageBridges: expect.any(Array) });
        expect(buildDependencies).not.toHaveBeenCalled();
    });

    test('builds the dependencies first when asked, for the build type linked', async () => {
        await integrationApi(holder.config).link(debug, { prepare: true });
        expect(buildDependencies).toHaveBeenCalledWith(holder.config, { targetParams: expect.objectContaining({ buildType: ['debug'] }) });
    });

    test('takes the bridges in the build directory for a tool that transformed in other processes', async () => {
        await integrationApi(holder.config).link(release, { allBridges: true });
        expect(buildOutput).toHaveBeenCalledWith(holder.config, expect.any(Map), expect.any(Object), expect.objectContaining({ pageBridges: ['on-disk.i.cpp'] }));
    });

    test('a link asked for while one runs shares it; one asked for after it settles links again', async () => {
        const { promise, resolve } = Promise.withResolvers();
        buildOutput.mockReturnValueOnce(promise);
        const api = integrationApi(holder.config);
        const first = api.link(debug);
        expect(api.link(debug)).toBe(first);
        resolve(true);
        await first;
        await api.link(debug);
        expect(buildOutput).toHaveBeenCalledTimes(2);
    });

    // Each api has a linker of its own, as each of a tool's processes has: loaders that link, as Next's do under `next
    // dev`, would otherwise write one target's outputs at once.
    test('two processes link a target one after the other', async () => {
        let active = 0;
        let most = 0;
        buildOutput.mockImplementation(async () => {
            active += 1;
            most = Math.max(most, active);
            await new Promise((resolve) => { setTimeout(resolve, 100); });
            active -= 1;
            return true;
        });
        await Promise.all([integrationApi(holder.config).link(debug), integrationApi(holder.config).link(debug)]);
        expect(buildOutput).toHaveBeenCalledTimes(2);
        expect(most).toBe(1);
    });

    test("names a web target's files", () => {
        expect(integrationApi(holder.config).outputs(release).map(({ name, path, optional }) => [name, path, optional])).toEqual([
            ['crossbind.js', `${work}/build/release.js`, false],
            ['crossbind.wasm', `${work}/build/release.wasm`, false],
            ['crossbind.data.txt', `${work}/build/release.data.txt`, true],
        ]);
    });

    test('copies the files into a directory it makes, leaving out data the build has none of', () => {
        fs.writeFileSync(`${work}/build/release.js`, 'js');
        fs.writeFileSync(`${work}/build/release.wasm`, 'wasm');
        integrationApi(holder.config).writeOutputs(release, `${work}/out/page`);
        expect(fs.readdirSync(`${work}/out/page`).sort()).toEqual(['crossbind.js', 'crossbind.wasm']);
    });

    test('leaves the output directory to the bundler', () => {
        expect(integrationApi(holder.config).dirs.output).toBeNull();
        holder.config.paths.output = `${work}/public`;
        expect(integrationApi(holder.config).dirs.output).toBeNull();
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
        const url = await listen(integrationApi(holder.config).serve(debug, { isolate: true }));
        const response = await fetch(`${url}/app/crossbind.wasm?v=1`);
        expect(response.status).toBe(200);
        expect(await response.text()).toBe('wasm bytes');
        expect(response.headers.get('content-type')).toBe('application/wasm');
        expect(response.headers.get('cross-origin-embedder-policy')).toBe('require-corp');
        expect((await fetch(`${url}/app/main.js`)).status).toBe(418);
    });

    test('answers 404 for a file the build has not made', async () => {
        const url = await listen(integrationApi(holder.config).serve(debug));
        const response = await fetch(`${url}/crossbind.data.txt`);
        expect(response.status).toBe(404);
        expect(response.headers.get('cross-origin-opener-policy')).toBeNull();
    });

    test('links the glue a page asks for, and the wasm waits for that link', async () => {
        fs.writeFileSync(`${work}/build/debug.js`, 'glue');
        fs.writeFileSync(`${work}/build/debug.wasm`, 'old');
        let finish;
        const linking = new Promise((started) => {
            buildOutput.mockImplementationOnce(() => new Promise((done) => {
                finish = () => {
                    fs.writeFileSync(`${work}/build/debug.wasm`, 'linked');
                    done(true);
                };
                started();
            }));
        });
        const url = await listen(integrationApi(holder.config).serve(debug, { link: { prepare: true } }));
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
        buildOutput.mockRejectedValueOnce(new Error('crossbind: the link failed'));
        const url = await listen(integrationApi(holder.config).serve(debug, { link: {} }));
        const response = await fetch(`${url}/crossbind.js`);
        expect(response.status).toBe(500);
        expect(await response.text()).toBe('crossbind: the link failed');
        quiet.mockRestore();
    });
});

describe("a dev server's answer to an edit", () => {
    test('a header binds and relinks the debug glue', async () => {
        expect(await integrationApi(holder.config).changed(`${work}/src/native.h`)).toEqual({});
        expect(createBridgeFile).toHaveBeenCalledWith(`${work}/src/native.h`, release);
        expect(buildOutput).toHaveBeenCalledWith(holder.config, expect.any(Map), expect.objectContaining({ buildType: ['debug'] }), { pageBridges: expect.any(Array) });
    });

    test('a source rebuilds its lib, and a Rust file its surface', async () => {
        const api = integrationApi(holder.config);
        expect(await api.changed(`${work}/src/native.cpp`)).toEqual({});
        expect(await api.changed(`${work}/src/lib.rs`)).toEqual({});
        expect(getLanguageScript).toHaveBeenCalledWith(holder.config, debug, `${work}/src/lib.rs`);
    });

    test('an app source binds the headers it imports again, naming them when a bridge changed', async () => {
        const header = `${work}/src/native.h`;
        fs.mkdirSync(`${work}/src`, { recursive: true });
        fs.writeFileSync(header, 'int one();\n');
        const bridge = `${work}/build/bridge/native.h.i.cpp`;
        fs.writeFileSync(bridge, 'one');
        fs.writeFileSync(`${bridge}.source`, `${header}\n`);
        const api = integrationApi(holder.config);
        createBridgeFile.mockReturnValueOnce(bridge);
        api.transform(header, release);
        createBridgeFile.mockImplementationOnce(() => fs.writeFileSync(bridge, 'one two'));
        expect(await api.changed(`${work}/src/main.js`)).toEqual({ headers: [header] });
        expect(await api.changed(`${work}/src/main.js`)).toBeNull();
    });

    test('what crossbind writes itself is no edit', async () => {
        expect(await integrationApi(holder.config).changed(`${work}/build/bridge/x.h`)).toBeNull();
        expect(await integrationApi(holder.config).changed(`${work}/cache/conan/x.h`)).toBeNull();
        expect(buildOutput).not.toHaveBeenCalled();
    });
});

describe("the page's licenses", () => {
    test('are written into the folder the glue goes to, which a tool may give as its working directory does', async () => {
        const cwd = process.cwd();
        process.chdir(work);
        try {
            expect(await integrationApi(holder.config).licenses([`${work}/src/main.js`], { dir: 'dist/page' })).toEqual({ fileName: 'licenses.json', source: '[]' });
        } finally {
            process.chdir(cwd);
        }
        expect(fs.readFileSync(`${work}/dist/page/licenses.json`, 'utf8')).toBe('[]');
        expect(pageLicensesAsset).toHaveBeenCalledWith(holder.config, [`${work}/src/main.js`], { platform: 'wasm', hasHost: false });
    });

    test('write nothing for a page that does not read them', async () => {
        pageLicensesAsset.mockResolvedValueOnce(null);
        expect(await integrationApi(holder.config).licenses([`${work}/src/main.js`], { dir: `${work}/dist` })).toBeNull();
        expect(fs.existsSync(`${work}/dist`)).toBe(false);
    });

    test('are found from a list of files alone, which the api names', async () => {
        await expect(integrationApi(holder.config).licenses({ 'main.js': { type: 'chunk' } }, { root: work }))
            .rejects.toThrow("crossbind: api.licenses(files) takes the files the page's output holds, a list of their paths as the tool names them.");
        expect(pageLicensesAsset).not.toHaveBeenCalled();
    });

    test('are read by the crossbind/licenses crossbind writes for the page, at the base the page loads the glue from, anew only as it changes', async () => {
        const file = integrationApi(holder.config).licensesModule({ base: '/geosmith/' });
        expect(file).toBe(`${work}/build/licenses.mjs`);
        expect(fs.readFileSync(file, 'utf8')).toBe("import { licensesAt } from 'crossbind/runtime/licenses.js';\n\n"
            + 'export const licenses = () => licensesAt((typeof __webpack_public_path__ === \'string\' ? __webpack_public_path__ : "/geosmith/"));\n');
        const written = fs.statSync(file).mtimeMs;
        await new Promise((resolve) => { setTimeout(resolve, 20); });
        integrationApi(holder.config).licensesModule({ base: '/geosmith/' });
        expect(fs.statSync(file).mtimeMs).toBe(written);
        integrationApi(holder.config).licensesModule({ base: '/_next/static/crossbind/', atBase: true });
        expect(fs.readFileSync(file, 'utf8')).toContain('licensesAt("/_next/static/crossbind/")');
    });
});

describe('what a tool watches', () => {
    test('every file under the native directories that exist', () => {
        fs.mkdirSync(`${work}/src/native/inner`, { recursive: true });
        fs.writeFileSync(`${work}/src/native/a.cpp`, '');
        fs.writeFileSync(`${work}/src/native/inner/b.h`, '');
        holder.config.paths.native.push(`${work}/missing`);
        expect(integrationApi(holder.config).nativeFiles().sort()).toEqual([`${work}/src/native/a.cpp`, `${work}/src/native/inner/b.h`]);
        expect(integrationApi(holder.config).nativeDirs()).toEqual([`${work}/src/native`, `${work}/missing`]);
    });

    test("a cargo dependency's crate root, for a tool that resolves bare imports as Node does", () => {
        fs.mkdirSync(`${work}/rust/crate/src`, { recursive: true });
        fs.writeFileSync(`${work}/rust/crate/src/lib.rs`, '');
        holder.config.allDependencies = [
            { package: { name: '@demo/rust' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: `${work}/rust` } },
            { package: { name: '@demo/gone' }, export: { type: 'rust', options: { crate: 'crate' } }, paths: { project: `${work}/gone` } },
            { package: { name: '@demo/cpp' }, export: { type: 'cmake' }, paths: { project: `${work}/cpp` } },
        ];
        expect(integrationApi(holder.config).packageEntries()).toEqual([{ name: '@demo/rust', entry: `${work}/rust/crate/src/lib.rs` }]);
    });
});
