import { describe, expect, test } from 'vitest';
import webpackPlugin from '../../../extensions/webpack/src/plugin.js';

const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';

// A compiler of webpack's or Rspack's, as far as crossbind's plugin uses one: the hooks it taps, and the plugins it
// applies, recorded.
function compilerOf(mode, { devServer = false } = {}) {
    const taps = {};
    const applied = [];
    const hook = (name) => ({ tapPromise: (plugin, fn) => { taps[name] = fn; } });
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
        webpack: { DefinePlugin, NormalModuleReplacementPlugin },
        hooks: Object.fromEntries(['beforeRun', 'watchRun', 'afterCompile', 'done'].map((name) => [name, hook(name)])),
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
    };
    return { api, calls };
}

const compilationOf = (mode, errors = []) => ({ compilation: { options: { mode, output: { path: '/project/dist' } }, errors } });

describe("crossbind's webpack and Rspack plugin", () => {
    test("in an app build, defines the app's platform, checks the app before the dependencies compile, and puts the page into it once written", async () => {
        const { api, calls } = apiOf({ platform: 'ios' });
        const { compiler, taps, applied } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();
        await taps.done(compilationOf('production'));

        expect(applied.filter(({ define }) => define)).toEqual([{ define: { [PLATFORM]: '"ios"' } }]);
        expect(calls).toEqual([['check'], ['prepare', { buildType: 'release' }], ['build'], ['writeOutputs', 'release', '/project/dist'], ['publish', '/project/dist']]);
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
        expect(calls.map(([name]) => name)).toEqual(['prepare', 'link', 'writeOutputs']);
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

    test('defines nothing in a web build of a project without the app host', async () => {
        const { api } = apiOf({ pageApi: null });
        const { compiler, taps, applied } = compilerOf('production');
        webpackPlugin(api).apply(compiler);

        await taps.beforeRun();

        expect(applied.filter(({ define }) => define)).toEqual([]);
    });
});
