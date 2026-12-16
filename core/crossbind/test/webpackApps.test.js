import { describe, expect, test } from 'vitest';
import pagePlugin from '../../../extensions/webpack/src/pagePlugin.js';
import webpackPlugin from '../../../extensions/webpack/src/plugin.js';

const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';

// A compiler of webpack's or Rspack's, as far as crossbind's plugin uses one: the hooks it taps, and the plugins it
// applies, recorded.
function compilerOf(mode, { devServer = false } = {}) {
    const taps = {};
    const applied = [];
    const hook = (name) => ({ tap: (plugin, fn) => { taps[name] = fn; }, tapPromise: (plugin, fn) => { taps[name] = fn; } });
    class DefinePlugin {
        constructor(definitions) { this.definitions = definitions; }

        apply() { applied.push({ define: this.definitions }); }
    }
    class NormalModuleReplacementPlugin {
        constructor(test, replace) { this.replace = replace; }

        apply() { applied.push({ replace: this.replace }); }
    }
    const compiler = {
        options: { mode, module: { rules: [] }, plugins: [], devServer, output: { path: '/project/dist' } },
        webpack: { DefinePlugin, NormalModuleReplacementPlugin, Compilation: { PROCESS_ASSETS_STAGE_SUMMARIZE: 1000 } },
        hooks: Object.fromEntries(['beforeRun', 'watchRun', 'afterCompile', 'done', 'thisCompilation'].map((name) => [name, hook(name)])),
    };
    return { compiler, taps, applied };
}

// The api crossbind() hands the plugin, of an app build for a platform, or of a web build; what it is asked, recorded.
function apiOf({ platform = null, pageApi = '/host/page-api.js', isPreview = false } = {}) {
    const calls = [];
    const record = (name) => async (...args) => { calls.push([name, ...args]); };
    const api = {
        preview: isPreview ? { platform: 'globalThis.__crossbind_device?.platform', moduleFile: async () => '/project/.crossbind/build/preview/app.mjs' } : null,
        ready: async () => api,
        targets: { release: { buildType: 'release' }, debug: { buildType: 'debug' } },
        packageEntries: () => [],
        languages: () => [{ name: 'rust', files: ['rs'], schemes: ['cargo'] }],
        languageOf: (file) => (file.endsWith('.rs') ? 'rust' : null),
        pageApi: () => pageApi,
        app: platform && { platform, check: record('check'), build: record('build'), publish: record('publish') },
        prepare: record('prepare'),
        link: record('link'),
        writeOutputs: (target, dir) => calls.push(['writeOutputs', target.buildType, dir]),
        dirs: { output: null },
        nativeDirs: () => ['/project/src/native'],
        isolationHeaders: {},
        kindOf: () => null,
        resolve: () => null,
        licenses: async (files, { dir }) => { calls.push(['licenses', files, dir]); },
        licensesModule: () => '/project/.crossbind/build/licenses.mjs',
    };
    return { api, calls };
}

const compilationOf = (mode, errors = []) => ({ compilation: { options: { mode, output: { path: '/project/dist' } }, errors } });

// A compilation of the page, whose chunks hold these modules, as the plugin sees it once its assets are processed.
async function pageOf(compiler, taps, mode, chunks, errors = []) {
    let processAssets = null;
    const compilation = {
        options: { mode, output: { path: '/project/dist' } },
        errors,
        chunks: new Set(chunks.map((modules) => ({ modules }))),
        chunkGraph: { getChunkModulesIterable: (chunk) => chunk.modules },
        hooks: { processAssets: { tapPromise: ({ stage }, fn) => { processAssets = { stage, fn }; } } },
    };
    taps.thisCompilation(compilation);
    expect(processAssets.stage).toBe(compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE);
    await processAssets.fn();
    return { compilation };
}

const CORE = '/project/node_modules/crossbind/src/licenses/core.js';
const PAGE_MODULES = [
    { resource: CORE },
    // What webpack concatenated into one module.
    { modules: [{ resource: '/project/node_modules/lib/a.js' }, { resource: '/project/node_modules/lib/raw.txt?raw' }] },
    // A runtime module, which no file holds.
    { name: 'webpack/runtime/define property getters' },
    // A stylesheet's url() brings the font as an asset module.
    { resource: '/project/node_modules/font-pkg/f.woff2' },
];
const PAGE_FILES = [CORE, '/project/node_modules/lib/a.js', '/project/node_modules/lib/raw.txt?raw', '/project/node_modules/font-pkg/f.woff2'];

describe("crossbind's webpack and Rspack plugin", () => {
    test("in an app build, defines the app's platform, checks the app before the dependencies compile, and puts the page into it once written", async () => {
        const { api, calls } = apiOf({ platform: 'ios' });
        const { compiler, taps, applied } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        await taps.done(compilationOf('production'));

        expect(applied.filter(({ define }) => define)).toEqual([{ define: { [PLATFORM]: '"ios"' } }]);
        expect(calls).toEqual([['check'], ['prepare', { buildType: 'release' }], ['build'], ['writeOutputs', 'release', '/project/dist'], ['licenses', [], '/project/dist'], ['publish', '/project/dist']]);
    });

    test('leaves the app as it was when the page failed to build', async () => {
        const { api, calls } = apiOf({ platform: 'macos' });
        const { compiler, taps } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        await taps.done(compilationOf('production', [new Error('Module not found')]));

        expect(calls.map(([name]) => name)).toEqual(['check', 'prepare']);
    });

    test("during an app's development, leaves the app's host, its glue and the native code's edits to the app's session", async () => {
        const { api, calls } = apiOf({ platform: 'macos' });
        const { compiler, taps } = compilerOf('development', { devServer: {} });
        webpackPlugin(api).apply(compiler);
        const watched = [];
        compiler.options.devServer.setupMiddlewares([], { watchFiles: (dirs) => watched.push(...dirs) });

        await taps.watchRun();
        await taps.done(compilationOf('development'));

        expect(calls).toEqual([['prepare', { buildType: 'debug' }]]);
        expect(watched).toEqual([]);
    });

    test('in a web build of a page an app shares, defines no platform and takes crossbind/app from the app host', async () => {
        const { api, calls } = apiOf();
        const { compiler, taps, applied } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        const resource = { request: 'crossbind/app' };
        applied.find(({ replace }) => replace).replace(resource);
        await taps.done(compilationOf('production'));

        expect(applied.filter(({ define }) => define)).toEqual([{ define: { [PLATFORM]: 'undefined' } }]);
        expect(resource.request).toBe('/host/page-api.js');
        expect(calls.map(([name]) => name)).toEqual(['prepare', 'link', 'writeOutputs', 'licenses']);
    });

    test("in a preview, reads the device's platform as the page runs and takes crossbind/app and crossbind/app/core from the crossbind app on it", async () => {
        const { api } = apiOf({ isPreview: true });
        const { compiler, taps, applied } = compilerOf('development', { devServer: true });
        webpackPlugin(api).apply(compiler);

        await taps.watchRun();
        const replaced = ['crossbind/app', 'crossbind/app/core', 'other'].map((request) => {
            const resource = { request };
            applied.find(({ replace }) => replace).replace(resource);
            return resource.request;
        });

        expect(applied.filter(({ define }) => define)).toEqual([{ define: { [PLATFORM]: 'globalThis.__crossbind_device?.platform' } }]);
        expect(replaced).toEqual(['/project/.crossbind/build/preview/app.mjs', '/project/.crossbind/build/preview/app.mjs', 'other']);
    });

    test('in a web build, lists the licenses of what the chunks hold where the glue goes, and takes crossbind/licenses from the module crossbind writes', async () => {
        const { api, calls } = apiOf();
        const { compiler, taps, applied } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        const resource = { request: 'crossbind/licenses' };
        applied.find(({ replace }) => replace).replace(resource);
        await taps.done(await pageOf(compiler, taps, 'production', [PAGE_MODULES, [{ resource: CORE }]]));

        expect(resource.request).toBe('/project/.crossbind/build/licenses.mjs');
        expect(calls.slice(1)).toEqual([['link', { buildType: 'release' }], ['writeOutputs', 'release', '/project/dist'], ['licenses', [...PAGE_FILES, CORE], '/project/dist']]);
    });

    test("lists them in the folder crossbind.config.js puts the page's files in", async () => {
        const { api, calls } = apiOf();
        api.dirs.output = '/project/www';
        const { compiler, taps } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        await taps.done(await pageOf(compiler, taps, 'production', [PAGE_MODULES]));

        expect(calls.at(-1)).toEqual(['licenses', PAGE_FILES, '/project/www']);
    });

    test('in an app build, lists them before the page goes into the app', async () => {
        const { api, calls } = apiOf({ platform: 'macos' });
        const { compiler, taps } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        await taps.done(await pageOf(compiler, taps, 'production', [PAGE_MODULES]));

        expect(calls.map(([name]) => name)).toEqual(['check', 'prepare', 'build', 'writeOutputs', 'licenses', 'publish']);
    });

    test('lists none during development, where the dev server has no list', async () => {
        const { api, calls } = apiOf();
        const { compiler, taps } = compilerOf('development', { devServer: {} });
        webpackPlugin(api).apply(compiler);

        await taps.watchRun();
        await taps.done(await pageOf(compiler, taps, 'development', [PAGE_MODULES]));

        expect(calls.map(([name]) => name)).toEqual(['prepare', 'link']);
    });

    test('defines nothing in a web build of a project without the app host', async () => {
        const { api } = apiOf({ pageApi: null });
        const { compiler, taps, applied } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();

        expect(applied.filter(({ define }) => define)).toEqual([]);
    });
});

test('webpack and Rspack report the public path that serves the page', () => {
    const paths = [];
    const api = { page: { into: dir => dir, served: at => paths.push(at) } };
    for (const devServer of [false, { devMiddleware: { publicPath: '/override/' } }]) {
        const { compiler } = compilerOf('development', { devServer });
        compiler.options.output.publicPath = '/app/';
        pagePlugin(api).apply(compiler);
    }
    expect(paths).toEqual(['/app/', '/override/']);
});
