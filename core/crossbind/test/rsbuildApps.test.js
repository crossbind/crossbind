import { expect, test } from 'vitest';
import pagePlugin from '../../../extensions/rsbuild/src/pagePlugin.js';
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
function apiOf() {
    return { api: { ready: async () => {}, isolationHeaders: {}, nativeDirs: () => ['/src'] } };
}

test('Rsbuild reports its own server base to the page', async () => {
    const { rsbuild, hooks } = rsbuildOf();
    const { api } = apiOf();
    const paths = [];
    api.page = { into: dir => dir, served: at => paths.push(at) };
    pagePlugin(api).setup(rsbuild);
    await hooks.config({ server: { base: '/app' } }, { mergeRsbuildConfig: (config, part) => part });
    expect(paths).toEqual(['/app']);
});
