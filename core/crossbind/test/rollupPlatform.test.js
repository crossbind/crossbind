import upath from 'upath';
import { describe, expect, test } from 'vitest';
import rollupPlugin from '../../../extensions/rollup/src/pagePlugin.js';

const PAGE = "if (process.env.CROSSBIND_PLATFORM === 'ios') swipeBack(); console.log(process.env.CROSSBIND_PLATFORM);";

// The api crossbind() hands the Rollup plugin, of an app build or a web build, with or without the app host.
function apiOf({ platform } = {}) {
    const api = {
        ready: async () => api,
        targets: { release: { buildType: 'release' } },
        page: { platform: JSON.stringify(platform) ?? 'undefined' },
        transform: () => null,
        kindOf: () => null,
    };
    return api;
}

// The page as the plugin's transform leaves it, under plain Rollup or, after Vite's configResolved, under Vite.
async function transformed(api, { isVite = false } = {}) {
    const plugin = rollupPlugin(api);
    if (isVite) plugin.configResolved({ base: '/', root: '/project', command: 'build' });
    const result = await plugin.transform.call({ addWatchFile: () => {} }, PAGE, '/project/src/main.js');
    return result?.code ?? result;
}

describe("the platform a page reads under plain Rollup, which has no define", () => {
    test("is an app build's platform", async () => {
        expect(await transformed(apiOf({ platform: 'linux' }))).toBe('if ("linux" === \'ios\') swipeBack(); console.log("linux");');
    });

    test('is undefined in the web build of a page an app shares', async () => {
        expect(await transformed(apiOf())).toBe("if (undefined === 'ios') swipeBack(); console.log(undefined);");
    });

    test("is Vite's own to define, under Vite", async () => {
        expect(await transformed(apiOf({ platform: 'linux' }), { isVite: true })).toBeNull();
    });

    test("is the device's as the page runs, in a preview", async () => {
        const api = { ...apiOf(), page: { platform: 'globalThis.__crossbind_device?.platform' } };
        api.ready = async () => api;
        expect(await transformed(api)).toBe("if (globalThis.__crossbind_device?.platform === 'ios') swipeBack(); console.log(globalThis.__crossbind_device?.platform);");
    });
});

test('uses the replacements and output folder the page supplies', async () => {
    const written = [];
    const plugin = rollupPlugin({ ...apiOf(), page: {
        replaced: { 'host/page': '/host/page.js' }, written: dir => written.push(dir),
    } });
    expect(await plugin.resolveId('host/page')).toBe('/host/page.js');
    await plugin.writeBundle({ dir: '/project/site' });
    expect(written.map((dir) => upath.normalize(dir))).toEqual([upath.resolve('/project/site')]);
});
