import { describe, expect, test } from 'vitest';
import pagePlugin from '../../../extensions/vite/src/pagePlugin.js';
import vitePlugin from '../../../extensions/vite/src/plugin.js';

// The api crossbind() hands Vite's plugin, of an app build, a web build or a preview's web build.
function apiOf({ app = null, preview = null } = {}) {
    const api = {
        ready: async () => api,
        app,
        preview,
        pageApi: () => '/host/page-api.js',
        dirs: { cache: '/project/.crossbind', build: '/project/.crossbind/build' },
        targets: { release: {}, debug: {} },
        isolationHeaders: {},
    };
    return api;
}

test('a package header resolves before Vite checks the package exports', async () => {
    const api = { ...apiOf(), page: { replaced: {} }, resolve: (name) => name === '@test/lib/lib.h' ? '/include/lib.h' : null };
    const { resolveId } = pagePlugin(api);
    expect(resolveId.order).toBe('pre');
    expect(await resolveId.handler('@test/lib/lib.h')).toBe('/include/lib.h');
    expect(await resolveId.handler('unrelated')).toBeNull();
});

const definesOf = async (api) => (await vitePlugin(api).config.call({}, {}, { command: 'build', mode: 'production' })).define;

describe("the platform a page reads, as process.env.CROSSBIND_APP_PLATFORM", () => {
    test("is an app build's platform", async () => {
        const app = { platform: 'macos', dev: () => ({ host: () => undefined }) };

        expect(await definesOf(apiOf({ app }))).toEqual({ 'process.env.CROSSBIND_APP_PLATFORM': '"macos"' });
    });

    test('is undefined in a web build', async () => {
        expect(await definesOf(apiOf())).toEqual({ 'process.env.CROSSBIND_APP_PLATFORM': 'undefined' });
    });

    test("is the device's in a preview, as each module starts", async () => {
        const preview = { moduleId: '/@crossbind/preview', pageApiPath: '/__crossbind/app.js' };

        expect(await definesOf(apiOf({ preview }))).toEqual({ 'process.env.CROSSBIND_APP_PLATFORM': 'globalThis.__crossbind_device?.platform' });
    });
});
