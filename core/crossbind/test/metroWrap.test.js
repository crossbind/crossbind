import fs from 'node:fs';
import Module from 'node:module';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import upath from 'upath';
import { makeRoot, writeFiles } from './libraryTree.js';

const { default: wrap } = await import('../../../extensions/metro/src/wrap.js');
const { WORKER_ENV } = await import('../../../extensions/metro/src/transformer.cjs');

const STOP = "crossbind: crossbind/licenses lists the licenses of a page that crossbind's web integrations build, which Metro is not one of: take the import out of the app.";

// The api crossbind() hands Metro's wrap, of a React Native app with no web build.
const api = {
    ready: async () => {},
    web: null,
    workerModule: 'file:///crossbind/src/integration/api.js',
    ext: { header: ['h'], module: ['i'] },
    languages: () => [],
    nativeTarget: () => ({ platform: 'ios' }),
    resolve: () => null,
};

// The config getDefaultConfig gives, whose own resolver records what it is asked.
const configOf = (resolveRequest) => ({
    projectRoot: upath.resolve('.'),
    resolver: { sourceExts: ['js'], resolveRequest },
    transformer: { babelTransformerPath: upath.resolve('../../extensions/metro/src/transformer.cjs') },
});

afterEach(() => {
    delete process.env[WORKER_ENV];
});

describe("crossbind(config) around Metro's config", () => {
    test.each(['ios', 'android', 'web'])("stops a bundle for %s that imports crossbind/licenses, which lists a page's licenses alone", async (platform) => {
        const resolveRequest = vi.fn(() => ({ type: 'sourceFile', filePath: '/app/node_modules/react/index.js' }));
        const config = await wrap(api, configOf(resolveRequest));

        expect(() => config.resolver.resolveRequest({}, 'crossbind/licenses', platform)).toThrow(STOP);
        expect(config.resolver.resolveRequest({}, 'react', platform)).toEqual({ type: 'sourceFile', filePath: '/app/node_modules/react/index.js' });
        expect(resolveRequest.mock.calls.map(([, name]) => name)).toEqual(['react']);
    });
});

describe("the web build's dependencies, staged before Metro starts", () => {
    let root;
    beforeEach(() => {
        root = makeRoot();
    });
    afterEach(() => {
        vi.unstubAllEnvs();
        Module._initPaths();
        fs.rmSync(root, { recursive: true, force: true });
    });

    test.each([
        ['its own', 'apps/notes', 1],
        ["its monorepo's", '.', 1],
        ["another app's, which NODE_PATH alone reaches", 'apps/site', 0],
    ])('follow the react-native-web that the app has: %s', async (_, owner, times) => {
        const modules = upath.join(root, owner, 'node_modules');
        writeFiles(modules, { 'react-native-web/package.json': { name: 'react-native-web', main: 'index.js' }, 'react-native-web/index.js': '' });
        writeFiles(root, { [upath.join(owner, 'package.json')]: { dependencies: { 'react-native-web': '*' } } });
        vi.stubEnv('NODE_PATH', modules);
        Module._initPaths();
        const prepare = vi.fn(async () => {});

        await wrap({ ...api, web: { release: 'release' }, prepare }, { ...configOf(), projectRoot: upath.join(root, 'apps/notes') });

        expect(prepare).toHaveBeenCalledTimes(times);
    });
});
