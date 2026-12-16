import { describe, expect, test } from 'vitest';
import pagePlugin from '../../../extensions/rsbuild/src/pagePlugin.js';
import rsbuildPlugin from '../../../extensions/rsbuild/src/plugin.js';

// Rsbuild's plugin api, as far as crossbind's plugin uses it, with the config the project gives, and the hooks tapped.
function rsbuildOf(original = {}) {
    const hooks = {};
    const rsbuild = {
        context: { rootPath: '/project' },
        modifyRspackConfig: (fn) => { hooks.rspack = fn; },
        onBeforeBuild: (fn) => { hooks.beforeBuild = fn; },
        modifyRsbuildConfig: (fn) => { hooks.config = fn; },
        getRsbuildConfig: (which) => (which === 'original' ? original : { output: { cleanDistPath: 'auto' } }),
    };
    return { rsbuild, hooks };
}

// The api crossbind() hands the plugin, of an app build or a web build; the folders it empties, recorded.
function apiOf({ isApp }) {
    const emptied = [];
    const api = {
        ready: async () => api,
        app: isApp ? { emptyOutDir: (dir) => emptied.push(dir) } : null,
        isolationHeaders: {},
        nativeDirs: () => ['/project/src/native'],
    };
    return { api, emptied };
}

// Rsbuild's config once crossbind's plugin merged its part in.
async function configOf(api, rsbuild, hooks) {
    rsbuildPlugin(api).setup(rsbuild);
    return hooks.config({ output: { cleanDistPath: 'auto' } }, { mergeRsbuildConfig: (config, part) => ({ ...config, ...part }) });
}

const environments = (distPath) => ({ web: { distPath } });

describe("crossbind's Rsbuild plugin", () => {
    test("in an app build, keeps what builds for the app's other platforms wrote, emptying the rest of the dist folder in Rsbuild's place on the first build", async () => {
        const { api, emptied } = apiOf({ isApp: true });
        const { rsbuild, hooks } = rsbuildOf();

        const config = await configOf(api, rsbuild, hooks);
        await hooks.beforeBuild({ isFirstCompile: true, environments: environments('/project/dist') });
        await hooks.beforeBuild({ isFirstCompile: false, environments: environments('/project/dist') });

        expect(config.output).toEqual({ cleanDistPath: false });
        expect(emptied).toEqual(['/project/dist']);
    });

    test('leaves the dist folder to Rsbuild where the project says how Rsbuild empties it', async () => {
        const { api, emptied } = apiOf({ isApp: true });
        const { rsbuild, hooks } = rsbuildOf({ output: { cleanDistPath: true } });

        const config = await configOf(api, rsbuild, hooks);
        await hooks.beforeBuild({ isFirstCompile: true, environments: environments('/project/dist') });

        expect(config.output).toEqual({ cleanDistPath: 'auto' });
        expect(emptied).toEqual([]);
    });

    test("empties no folder outside the project's root, as Rsbuild does not", async () => {
        const { api, emptied } = apiOf({ isApp: true });
        const { rsbuild, hooks } = rsbuildOf();

        await configOf(api, rsbuild, hooks);
        await hooks.beforeBuild({ isFirstCompile: true, environments: environments('/elsewhere/dist') });

        expect(emptied).toEqual([]);
    });

    test("leaves the native code's edits to an app's session, and reloads a web page on them", async () => {
        const app = apiOf({ isApp: true });
        const web = apiOf({ isApp: false });
        const appRsbuild = rsbuildOf();
        const webRsbuild = rsbuildOf();

        const appConfig = await configOf(app.api, appRsbuild.rsbuild, appRsbuild.hooks);
        const webConfig = await configOf(web.api, webRsbuild.rsbuild, webRsbuild.hooks);

        expect(appConfig.dev).toBeUndefined();
        expect(webConfig.dev).toEqual({ watchFiles: { paths: ['/project/src/native'], type: 'reload-page' } });
        expect(webConfig.output).toEqual({ cleanDistPath: 'auto' });
    });
});

test('Rsbuild reports its own server base to the page', async () => {
    const { rsbuild, hooks } = rsbuildOf();
    const { api } = apiOf({ isApp: false });
    const paths = [];
    api.page = { into: dir => dir, served: at => paths.push(at) };
    pagePlugin(api).setup(rsbuild);
    await hooks.config({ server: { base: '/app' } }, { mergeRsbuildConfig: (config, part) => part });
    expect(paths).toEqual(['/app']);
});
