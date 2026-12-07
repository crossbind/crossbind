import { describe, expect, test, vi } from 'vitest';

// The Rollup plugin's header transform, on crossbind's integration api with the steps under it stood in for: which files
// it asks the bundler to watch with the header. Vite takes those for imports of the header.
const pageApi = vi.hoisted(() => ({ file: null, isListed: true }));
vi.mock('../src/state/index.js', async () => {
    // The app host at the repository's own folder, whose role gives its page API as the test names it, and no preview.
    const { fileURLToPath } = await import('node:url');
    const role = { pageApi: () => pageApi.file, previewApi: () => null };
    const host = { name: 'app', root: fileURLToPath(new URL('../../../extensions/app', import.meta.url)), host: async () => role };
    return {
        default: {
            config: {
                target: {},
                get extensions() {
                    return pageApi.isListed ? [host] : [];
                },
                ext: { header: ['h'], module: ['i'], source: ['cpp'] },
                paths: { project: '/project', native: [], build: '/project/.crossbind/build', cache: '/project/.crossbind/cache' },
            },
            targets: [],
        },
    };
});
vi.mock('../src/utils/appBuild.js', () => ({ default: () => false }));
vi.mock('../src/utils/appSources.js', () => ({ default: () => ['/project/src/main.js'], isAppSource: () => false }));
vi.mock('../src/actions/target.js', () => ({ getTargetParams: () => ({}), getFilteredBuildTargets: () => [{ buildType: 'release' }] }));
vi.mock('../../../extensions/cpp/src/createInterface.js', () => ({ default: () => '/project/.crossbind/build/bridge/native.i.cpp' }));
vi.mock('../src/integration/getCrossbindScript.js', () => ({ default: () => 'export {};', getLanguageScript: vi.fn() }));
vi.mock('../src/integration/getDependFilePath.js', () => ({ default: vi.fn() }));

const { default: rollupPlugin } = await import('../../../extensions/rollup/src/plugin.js');
const { default: apiHandle } = await import('../src/integration/apiHandle.js');
const rollupCrossbindPlugin = () => rollupPlugin(apiHandle('rollup'));

async function watchedWithHeader(command) {
    const plugin = rollupCrossbindPlugin();
    if (command) plugin.configResolved({ base: '/', command });
    const watched = [];
    await plugin.transform.call({ addWatchFile: (file) => watched.push(file) }, '', '/project/src/native/native.h');
    return watched;
}

describe('the Rollup plugin', () => {
    test('has a watching build transform a header again after an edit to any source, whose imports decide what it binds', async () => {
        expect(await watchedWithHeader(null)).toEqual(['/project/src/main.js']);
        expect(await watchedWithHeader('build')).toEqual(['/project/src/main.js']);
    });

    test("leaves the sources out of a header's imports on Vite's dev server, so an edit to the page still reaches it", async () => {
        expect(await watchedWithHeader('serve')).toEqual([]);
    });

    test("takes a web build's crossbind/app from the app host, where the project lists one", async () => {
        pageApi.file = '/project/node_modules/@crossbind/extension-app/js/app.js';
        expect(await rollupCrossbindPlugin().resolveId('crossbind/app')).toBe(pageApi.file);

        pageApi.isListed = false;
        expect(await rollupCrossbindPlugin().resolveId('crossbind/app')).toBeNull();
        pageApi.isListed = true;
    });
});
