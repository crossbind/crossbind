import { describe, expect, test } from 'vitest';
import upath from 'upath';
import esbuildPlugin from '../../../extensions/esbuild/src/pagePlugin.js';

const PLATFORM = 'process.env.CROSSBIND_PLATFORM';

// esbuild's build, or Bun's, which keeps its own config beside the initial options, as far as crossbind's plugin uses
// it: the callbacks it registers.
function buildOf({ isBun = false, options = { outdir: '/project/dist' } } = {}) {
    const callbacks = { resolve: [], load: [] };
    const build = {
        initialOptions: { ...options, define: { OWN: '"yes"' } },
        ...(isBun ? { config: { define: { OWN: '"yes"' } } } : {}),
        onStart: (fn) => { callbacks.start = fn; },
        onResolve: ({ filter }, fn) => { callbacks.resolve.push({ filter, fn }); },
        onLoad: ({ filter }, fn) => { callbacks.load.push({ filter, fn }); },
        onEnd: (fn) => { callbacks.end = fn; },
    };
    return { build, callbacks };
}

// The api crossbind() hands the plugin, of an app build or a web build; what it is asked, recorded.
function apiOf({
    languages = [{ name: 'rust', files: ['rs'], schemes: ['cargo'] }],
} = {}) {
    const calls = [];
    const record = (name) => async (...args) => { calls.push([name, ...args]); };
    const api = {
        page: { replaced: {}, platform: '"ios"', into: dir => dir, written() {} },
        ready: async () => api,
        targets: { release: { buildType: 'release' } },
        packageEntries: () => [],
        languages: () => languages,
        languageOf: (file) => (file.endsWith('.rs') ? 'rust' : null),
        ext: { header: ['h'], module: ['i'] },
        dirs: { output: null },
        prepare: record('prepare'),
        link: record('link'),
        writeOutputs: (target, dir) => calls.push(['writeOutputs', dir]),
        resolve: () => null,
        licenses: async (files, { dir }) => {
            calls.push(['licenses', files.map((file) => upath.normalize(file)), dir]);
            return files.length > 0 ? { fileName: 'crossbind-licenses.json', source: '[]' } : null;
        },
        licensesModule: ({ base }) => `/project/.crossbind/build/licenses.mjs#${base}`,
    };
    return { api, calls };
}

// What esbuild's metafile, or Bun's, says the outputs hold, by the path each input has from the working directory.
const METAFILE = {
    outputs: {
        'dist/main.js': {
            inputs: {
                'node_modules/crossbind/src/licenses/core.js': { bytesInOutput: 210 },
                'node_modules/lib/used.js': { bytesInOutput: 20 },
                // Shaken out to nothing.
                'node_modules/lib/unused.js': { bytesInOutput: 0 },
                // A module of a plugin's own namespace, which no file holds.
                'virtual-icons:close': { bytesInOutput: 40 },
            },
        },
        'dist/main.css': { inputs: { 'node_modules/css-only/style.css': { bytesInOutput: 16 } } },
        'dist/f-X7.woff2': { inputs: { 'node_modules/font-pkg/f.woff2': { bytesInOutput: 5000 } } },
    },
};
const listed = (from) => ['node_modules/crossbind/src/licenses/core.js', 'node_modules/lib/used.js', 'node_modules/css-only/style.css', 'node_modules/font-pkg/f.woff2']
    .map((file) => upath.resolve(from, file));

const resolved = (callbacks, request) => callbacks.resolve.find(({ filter }) => filter.test(request))?.fn({ path: request });

describe("crossbind's esbuild and Bun plugin", () => {
    // An app that binds nothing of its own lists no language, while its dependencies' code imports '.' and '..'.
    test('in a project that lists no language, takes no import and no file by an ending, though one ends in a dot', async () => {
        const { api } = apiOf({ languages: [] });
        const { build, callbacks } = buildOf();

        await esbuildPlugin(api).setup(build);

        expect(['.', '..', 'pkg.'].filter((request) => callbacks.resolve.some(({ filter }) => filter.test(request)))).toEqual([]);
        expect(callbacks.load.filter(({ filter }) => filter.test('/project/src/a.'))).toEqual([]);
    });

    test.each([true, false])('sets the platform and the page folder, Bun = %s', async isBun => {
        const { api } = apiOf();
        const { build, callbacks } = buildOf({ isBun });
        const written = [];
        api.page.written = dir => written.push(dir);
        await esbuildPlugin(api).setup(build);
        expect((isBun ? build.config : build.initialOptions).define[PLATFORM]).toBe('"ios"');
        await callbacks.end({ errors: ['broken'] });
        expect(written).toEqual([]);
        await callbacks.end({ errors: [], metafile: METAFILE });
        expect(written).toHaveLength(1);
    });

    test("turns on the metafile, which says what the page holds, in esbuild's options and in Bun's own config", async () => {
        const { build } = buildOf({ isBun: true });

        await esbuildPlugin(apiOf().api).setup(build);

        expect(build.initialOptions.metafile).toBe(true);
        expect(build.config.metafile).toBe(true);
    });

    test('in a web build, lists the licenses of the inputs whose code went into an output where the glue goes, from the working directory esbuild names them by', async () => {
        const { api, calls } = apiOf();
        const { build, callbacks } = buildOf({ options: { outdir: '/project/dist', absWorkingDir: '/project' } });

        await esbuildPlugin(api).setup(build);
        await callbacks.end({ errors: [], metafile: METAFILE });

        expect(calls.slice(-2)).toEqual([['writeOutputs', '/project/dist'], ['licenses', listed('/project'), '/project/dist']]);
    });

    test('stops a build whose page reads its licenses and that writes no folder to list them in, naming what to give', async () => {
        const { api, calls } = apiOf();
        const { build, callbacks } = buildOf({ options: { write: false } });

        await esbuildPlugin(api).setup(build);

        await expect(callbacks.end({ errors: [], metafile: METAFILE })).rejects.toThrow("crossbind: the page reads its licenses with crossbind/licenses, which the build lists beside crossbind's glue: give the build an outdir or an outfile.");
        expect(calls.at(-1)[0]).toBe('licenses');
    });

    test('builds a page that reads no licenses with no folder', async () => {
        const { api } = apiOf();
        const { build, callbacks } = buildOf({ options: { write: false } });

        await esbuildPlugin(api).setup(build);

        await expect(callbacks.end({ errors: [], metafile: { outputs: { 'main.js': { inputs: {} } } } })).resolves.toBeUndefined();
    });

    test.each([
        ['the root, with no public path', {}, '/'],
        ['the public path the outputs are served at', { publicPath: 'https://cdn.example.org/app' }, 'https://cdn.example.org/app/'],
    ])('takes crossbind/licenses from the module crossbind writes, which reads them at %s', async (_, options, base) => {
        const { api } = apiOf();
        const { build, callbacks } = buildOf({ options: { outdir: '/project/dist', ...options } });

        await esbuildPlugin(api).setup(build);

        expect(resolved(callbacks, 'crossbind/licenses')).toEqual({ path: `/project/.crossbind/build/licenses.mjs#${base}` });
        expect(resolved(callbacks, 'crossbind/licenses/core')).toBeUndefined();
    });

});
