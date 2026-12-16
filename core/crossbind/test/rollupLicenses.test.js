import { describe, expect, test, vi } from 'vitest';
import upath from 'upath';
import rollupPlugin from '../../../extensions/rollup/src/pagePlugin.js';

const LIST = { fileName: 'crossbind-licenses.json', source: '[]' };

// The api crossbind() hands the Rollup plugin of a web build, with what it is asked of the page's licenses recorded.
function apiOf({ list = LIST } = {}) {
    const api = {
        ready: async () => api,
        targets: { release: { buildType: 'release' } },
        page: { replaced: {} },
        link: async () => {},
        outputs: () => [],
        licenses: vi.fn(async () => list),
        licensesModule: vi.fn(({ base }) => `/project/.crossbind/build/licenses.mjs#${base}`),
    };
    return api;
}

// The files the plugin hands the api, as upath spells them: Rollup and Vite name a file as the system does.
const filesOf = (api) => api.licenses.mock.calls[0][0].map((file) => upath.normalize(file));
const chunk = (modules) => ({ type: 'chunk', modules: Object.fromEntries(Object.entries(modules).map(([id, renderedLength]) => [id, { renderedLength }])) });

// What the plugin's generateBundle emits, under plain Rollup or, after Vite's configResolved, under Vite.
async function emitted(api, bundle, { vite = null } = {}) {
    const plugin = rollupPlugin(api);
    if (vite) plugin.configResolved({ base: '/', command: 'build', ...vite });
    const files = [];
    await plugin.generateBundle.call({ emitFile: (file) => files.push(file) }, {}, bundle);
    return files;
}

describe("the page's licenses under Rollup and Vite", () => {
    test("are of the modules whose code the bundle holds, a stylesheet whose code went into the page's CSS, and the files of its assets", async () => {
        const api = apiOf();
        const bundle = {
            'index.js': chunk({
                '/project/node_modules/crossbind/src/licenses/core.js': 210,
                '/project/node_modules/lib/used.js': 56,
                // Re-exported, and shaken out to nothing: the page holds no code of it.
                '/project/node_modules/@crossbind/extension-back/page.js': 0,
                '/project/node_modules/lib/proxy.cjs?commonjs-proxy': 0,
                '/project/node_modules/css-only/style.css': 0,
                '\0vite/modulepreload-polyfill.js': 1185,
            }),
            'assets/f.woff2': { type: 'asset', originalFileNames: ['node_modules/font-pkg/f.woff2'] },
            'assets/index.css': { type: 'asset', originalFileNames: ['index.html'] },
        };

        expect(await emitted(api, bundle, { vite: { root: '/project' } })).toEqual([{ type: 'asset', ...LIST }]);
        expect(filesOf(api)).toEqual([
            '/project/node_modules/crossbind/src/licenses/core.js',
            '/project/node_modules/lib/used.js',
            '/project/node_modules/css-only/style.css',
            '\0vite/modulepreload-polyfill.js',
            upath.resolve('/project', 'node_modules/font-pkg/f.woff2'),
            upath.resolve('/project', 'index.html'),
        ]);
    });

    test("take the files of plain Rollup's assets from its working directory", async () => {
        const api = apiOf();
        await emitted(api, { 'f.woff2': { type: 'asset', originalFileNames: ['node_modules/font-pkg/f.woff2'] } });
        expect(filesOf(api)).toEqual([upath.resolve('node_modules/font-pkg/f.woff2')]);
    });

    test('are emitted for a page that reads them alone', async () => {
        expect(await emitted(apiOf({ list: null }), { 'index.js': chunk({ '/project/src/main.js': 12 }) })).toEqual([]);
    });

    test.each([
        ['plain Rollup, which serves the page at the root', null, '/'],
        ["Vite, at the base it serves the page from", { root: '/project', base: '/geosmith/' }, '/geosmith/'],
    ])('are read by crossbind/licenses at the base the glue is served from, under %s', async (_, vite, base) => {
        const api = apiOf();
        const plugin = rollupPlugin(api);
        if (vite) plugin.configResolved({ command: 'build', ...vite });

        expect(await plugin.resolveId('crossbind/licenses')).toBe(`/project/.crossbind/build/licenses.mjs#${base}`);
        expect(api.licensesModule).toHaveBeenCalledWith({ base });
    });
});
