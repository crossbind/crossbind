import { describe, expect, test } from 'vitest';
import pagePlugin from '../../../extensions/vite/src/pagePlugin.js';

// The api crossbind() hands Vite's plugin, of an app build, a web build or a preview's web build.
function apiOf() {
    const api = {
        ready: async () => api,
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

describe('what Vite defines for the page', () => {
    test.each(['"macos"', 'undefined', 'globalThis.__crossbind_device?.platform'])('%s', async platform => {
        const page = { platform, replaced: { 'sample/page': '/host/page.js' }, into: dir => dir };
        const config = await pagePlugin({ ...apiOf(), page }).config({});
        expect(config.define).toEqual({ 'process.env.CROSSBIND_PLATFORM': platform });
        expect(config.optimizeDeps.exclude).toEqual(['sample/page']);
        expect(config.resolve.alias[0].find.test('sample/page')).toBe(true);
        expect(config.resolve.alias[0].find.test('sample/page2')).toBe(false);
    });
});
