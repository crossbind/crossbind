import { describe, expect, test } from 'vitest';
import rollupPlugin from '../../../extensions/rollup/src/plugin.js';

const PAGE = "if (process.env.CROSSBIND_APP_PLATFORM === 'ios') swipeBack(); console.log(process.env.CROSSBIND_APP_PLATFORM);";

// The api crossbind() hands the Rollup plugin, of an app build or a web build, with or without the app host.
function apiOf({ platform = null, pageApi = '/host/page-api.js' } = {}) {
    const api = {
        ready: async () => api,
        targets: { release: { buildType: 'release' } },
        app: platform && { platform },
        pageApi: () => pageApi,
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

    test('is none of a project without the app host', async () => {
        expect(await transformed(apiOf({ pageApi: null }))).toBeNull();
    });
});

describe("the Rollup plugin in a dev run of crossbind's own session", () => {
    test('builds the page alone and says where it went, leaving the host, its runtime and the app to the session', async () => {
        const calls = [];
        const record = (name) => async (...args) => { calls.push([name, ...args]); };
        const api = {
            ...apiOf({ platform: 'macos' }),
            prepare: record('prepare'),
            link: record('link'),
            outputs: () => [],
            nativeFiles: () => [],
            licenses: async () => null,
        };
        api.ready = async () => api;
        api.app = { platform: 'macos', isDev: true, check: record('check'), build: record('build'), publish: record('publish'), served: (dir) => calls.push(['served', dir]) };
        const plugin = rollupPlugin(api);
        const context = { addWatchFile: () => {}, emitFile: () => calls.push(['emit']) };

        await plugin.buildStart.call(context);
        await plugin.generateBundle.call(context, {}, {});
        await plugin.writeBundle.call(context, { dir: '/project/dist' });

        expect(calls).toEqual([['prepare', { buildType: 'release' }], ['served', '/project/dist']]);
    });
});
