import { describe, expect, test } from 'vitest';
import esbuildPlugin from '../../../extensions/esbuild/src/plugin.js';

const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';

// esbuild's build, or Bun's, which keeps its own config beside the initial options, as far as crossbind's plugin uses
// it: the callbacks it registers.
function buildOf({ isBun = false } = {}) {
    const callbacks = { resolve: [] };
    const build = {
        initialOptions: { outdir: '/project/dist', define: { OWN: '"yes"' } },
        ...(isBun ? { config: { define: { OWN: '"yes"' } } } : {}),
        onStart: (fn) => { callbacks.start = fn; },
        onResolve: ({ filter }, fn) => { callbacks.resolve.push({ filter, fn }); },
        onLoad: () => {},
        onEnd: (fn) => { callbacks.end = fn; },
    };
    return { build, callbacks };
}

// The api crossbind() hands the plugin, of an app build or a web build; what it is asked, recorded.
function apiOf({
    platform = null, pageApi = '/host/page-api.js', isDev = false, isPreview = false,
} = {}) {
    const calls = [];
    const record = (name) => async (...args) => { calls.push([name, ...args]); };
    const api = {
        preview: isPreview ? { moduleFile: async () => '/project/.crossbind/build/preview/app.mjs', served: (dir) => calls.push(['previewed', dir]) } : null,
        ready: async () => api,
        targets: { release: { buildType: 'release' } },
        app: platform && {
            platform, isDev, check: record('check'), build: record('build'), publish: record('publish'), served: (dir) => calls.push(['served', dir]),
        },
        pageApi: () => pageApi,
        packageEntries: () => [],
        languages: () => [{ name: 'rust', files: ['rs'], schemes: ['cargo'] }],
        languageOf: (file) => (file.endsWith('.rs') ? 'rust' : null),
        ext: { header: ['h'], module: ['i'] },
        dirs: { output: null },
        prepare: record('prepare'),
        link: record('link'),
        writeOutputs: (target, dir) => calls.push(['writeOutputs', dir]),
        resolve: () => null,
    };
    return { api, calls };
}

const resolved = (callbacks, request) => callbacks.resolve.find(({ filter }) => filter.test(request))?.fn({ path: request });

describe("crossbind's esbuild and Bun plugin", () => {
    test("in an app build, defines the app's platform, takes crossbind/app from the app host, checks the app before the dependencies compile, and puts the page into it once built", async () => {
        const { api, calls } = apiOf({ platform: 'macos' });
        const { build, callbacks } = buildOf();

        await esbuildPlugin(api).setup(build);
        await callbacks.end({ errors: [] });

        expect(build.initialOptions.define).toEqual({ OWN: '"yes"', [PLATFORM]: '"macos"' });
        expect(resolved(callbacks, 'crossbind/app')).toEqual({ path: '/host/page-api.js' });
        expect(calls).toEqual([['check'], ['prepare', { buildType: 'release' }], ['build'], ['writeOutputs', '/project/dist'], ['publish', '/project/dist']]);
    });

    test("defines it in Bun's own config, which Bun reads in place of the initial options", async () => {
        const { api } = apiOf({ platform: 'ios' });
        const { build } = buildOf({ isBun: true });

        await esbuildPlugin(api).setup(build);

        expect(build.config.define).toEqual({ OWN: '"yes"', [PLATFORM]: '"ios"' });
    });

    test("in a dev run of crossbind's own session, builds the page alone and says where it went", async () => {
        const { api, calls } = apiOf({ platform: 'macos', isDev: true });
        const { build, callbacks } = buildOf();

        await esbuildPlugin(api).setup(build);
        await callbacks.end({ errors: [] });

        expect(build.initialOptions.define).toEqual({ OWN: '"yes"', [PLATFORM]: '"macos"' });
        expect(calls).toEqual([['prepare', { buildType: 'release' }], ['served', '/project/dist']]);
    });

    test('leaves the app as it was when the page failed to build', async () => {
        const { api, calls } = apiOf({ platform: 'macos' });
        const { build, callbacks } = buildOf();

        await esbuildPlugin(api).setup(build);
        await callbacks.end({ errors: [{ text: 'Could not resolve' }] });

        expect(calls.map(([name]) => name)).toEqual(['check', 'prepare']);
    });

    test('in a web build of a page an app shares, defines no platform and takes crossbind/app from the app host', async () => {
        const { api, calls } = apiOf();
        const { build, callbacks } = buildOf();

        await esbuildPlugin(api).setup(build);
        await callbacks.end({ errors: [] });

        expect(build.initialOptions.define).toEqual({ OWN: '"yes"', [PLATFORM]: 'undefined' });
        expect(resolved(callbacks, 'crossbind/app')).toEqual({ path: '/host/page-api.js' });
        expect(calls.map(([name]) => name)).toEqual(['prepare', 'link', 'writeOutputs']);
    });

    test("in a preview, reads the device's platform as the page runs, takes crossbind/app from the crossbind app on it, and says where the page went", async () => {
        const { api, calls } = apiOf({ isPreview: true });
        const { build, callbacks } = buildOf({ isBun: true });

        await esbuildPlugin(api).setup(build);
        await callbacks.end({ errors: [] });

        expect(build.initialOptions.define).toEqual({ OWN: '"yes"', [PLATFORM]: 'globalThis.__crossbind_device.platform' });
        expect(build.config.define).toEqual({ OWN: '"yes"', [PLATFORM]: 'globalThis.__crossbind_device.platform' });
        expect(resolved(callbacks, 'crossbind/app')).toEqual({ path: '/project/.crossbind/build/preview/app.mjs' });
        expect(resolved(callbacks, 'crossbind/app/core')).toEqual({ path: '/project/.crossbind/build/preview/app.mjs' });
        expect(calls.at(-1)).toEqual(['previewed', '/project/dist']);
    });

    test('defines nothing in a web build of a project without the app host', async () => {
        const { api } = apiOf({ pageApi: null });
        const { build } = buildOf();

        await esbuildPlugin(api).setup(build);

        expect(build.initialOptions.define).toEqual({ OWN: '"yes"' });
    });
});
