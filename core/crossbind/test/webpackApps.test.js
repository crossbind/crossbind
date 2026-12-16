import { describe, expect, test } from 'vitest';
import pagePlugin from '../../../extensions/webpack/src/pagePlugin.js';

const PLATFORM = 'process.env.CROSSBIND_PLATFORM';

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
function apiOf() {
    const calls = [];
    const record = (name) => async (...args) => { calls.push([name, ...args]); };
    const api = {
        page: { replaced: {}, into: dir => dir, written() {}, served() {} },
        ready: async () => api,
        targets: { release: { buildType: 'release' }, debug: { buildType: 'debug' } },
        packageEntries: () => [],
        languages: () => [{ name: 'rust', files: ['rs'], schemes: ['cargo'] }],
        languageOf: (file) => (file.endsWith('.rs') ? 'rust' : null),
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
    test.each(['"ios"', 'undefined', 'globalThis.__crossbind_device?.platform'])('defines %s for the page', async platform => {
        const { api } = apiOf();
        api.page.platform = platform;
        const { compiler, taps, applied } = compilerOf('production');
        pagePlugin(api).apply(compiler);
        await taps.beforeRun();
        expect(applied.find(one => one.define).define[PLATFORM]).toBe(platform);
    });

    test('in a web build, lists the licenses of what the chunks hold where the glue goes, and takes crossbind/licenses from the module crossbind writes', async () => {
        const { api, calls } = apiOf();
        const { compiler, taps, applied } = compilerOf('production');
        pagePlugin(api).apply(compiler);

        await taps.beforeRun();
        const resource = { request: 'crossbind/licenses' };
        applied.find(({ replace }) => replace).replace(resource);
        await taps.done(await pageOf(compiler, taps, 'production', [PAGE_MODULES, [{ resource: CORE }]]));

        expect(resource.request).toBe('/project/.crossbind/build/licenses.mjs');
        expect(calls.slice(1)).toEqual([['link', { buildType: 'release' }], ['writeOutputs', 'release', '/project/dist'], ['licenses', [...PAGE_FILES, CORE], '/project/dist']]);
    });

    test('lists none during development, where the dev server has no list', async () => {
        const { api, calls } = apiOf();
        const { compiler, taps } = compilerOf('development', { devServer: {} });
        pagePlugin(api).apply(compiler);

        await taps.watchRun();
        await taps.done(await pageOf(compiler, taps, 'development', [PAGE_MODULES]));

        expect(calls.map(([name]) => name)).toEqual(['prepare', 'link']);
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
