import fs from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { afterEach, beforeEach, expect, test } from 'vitest';
import upath from 'upath';
import { matrix, resolvePlatform } from '../src/config/targets.js';
import apiHandle from '../src/integration/apiHandle.js';
import { targetPathOf } from '../src/utils/targets.js';
import { makeRoot, writeFiles, writePort } from './libraryTree.js';

// A bundler in a process of its own, over a project whose library has a package for each platform.
const urlOf = (file) => pathToFileURL(upath.resolve(import.meta.dirname, file)).href;
const HEADER = '@t/port-paper/paper.h';
const HOST = resolvePlatform('host');
const PLATFORMS = [...new Set(['wasm', 'macos', 'ios', 'android', HOST])];
let root;

beforeEach(() => {
    root = makeRoot();
    writeFiles(root, { 'package.json': { name: 'notes', type: 'module' } });
    writePort(root, 'paper', { platforms: PLATFORMS });
    for (const { platform, target } of matrix.filter((job) => PLATFORMS.includes(job.platform))) {
        writeFiles(upath.join(root, `node_modules/@t/port-paper-${platform}`), { [`dist/prebuilt/${targetPathOf(target)}/include/paper/paper.h`]: '' });
    }
});
afterEach(() => fs.rmSync(root, { recursive: true, force: true }));

// What a module that runs in the project says. pnpm's shim of the test runner names the workspace's own packages in NODE_PATH.
function said(fields, code, env = {}) {
    writeFiles(root, { 'crossbind.config.js': `import cpp from '${urlOf('../../../extensions/cpp/index.js')}';
        import reactNative from '${urlOf('../../../extensions/react-native/index.js')}';
        import paper from '@t/port-paper';
        export default { ${fields} };` });
    const result = spawnSync(process.execPath, ['--input-type=module', '-e', `${code}
        console.log(JSON.stringify(said));`], { cwd: root, encoding: 'utf8', env: { ...process.env, NODE_PATH: '', ...env } });
    expect(result.status, result.stderr).toBe(0);
    return JSON.parse(result.stdout.trim().split('\n').at(-1));
}

// What a script says of the api that a worker makes, of a tool that bundles for these platforms beside its page.
const inWorker = (fields, script, { env, platforms } = {}) => said(fields, `import integrationApi from '${apiHandle('tool', platforms).workerModule}';
    const said = (${script})(integrationApi());`, env);

// The package of the library that the page and each device take a header from.
const PACKAGE = '?.match(/port-paper-(\\w+)/)[1] ?? null';
const packagesOf = (devices) => `(api) => [api.targets.release, ${devices.map((device) => `api.nativeTarget('${device}')`)}]
    .map((target) => api.resolve('${HEADER}', target)${PACKAGE})`;
const DEVICES = ['ios', 'android'];

// The package of the library that one Metro takes a header from for the web, iOS and Android, or what stops the bundle.
const TRANSFORMER = upath.resolve(import.meta.dirname, '../../../extensions/metro/src/transformer.cjs');
const inMetro = (fields) => said(fields, `import crossbind from '${urlOf('../src/integration/crossbind.js')}';
    const config = { transformer: { babelTransformerPath: '${TRANSFORMER}' }, resolver: { sourceExts: [], resolveRequest: (context, file) => file } };
    const { resolver } = await crossbind(config);
    const said = ['web', 'ios', 'android'].map((platform) => {
        try {
            return resolver.resolveRequest({}, '${HEADER}', platform)${PACKAGE};
        } catch (error) {
            return error.message;
        }
    });`);

test("an app's tool run alone makes a browser's page, and the app's own page where the core runs it", () => {
    const app = "platforms: ['macos'], output: 'node-addon', extensions: [cpp(), paper()]";
    const CROSSBIND_PAGE = JSON.stringify({ glue: 'crossbind.js', target: { platform: 'darwin', arch: 'arm64', runtime: 'mt' }, output: 'node-addon' });
    expect(inWorker(app, packagesOf([]))).toEqual(['wasm']);
    expect(inWorker(app, packagesOf([]), { env: { CROSSBIND_PLATFORM: 'macos' } })).toEqual(['wasm']);
    expect(inWorker(app, packagesOf([]), { env: { CROSSBIND_PLATFORM: 'macos', CROSSBIND_PAGE } })).toEqual(['macos']);
});

test.each([
    ['names its platforms', "platforms: ['ios', 'android'],"], ['leaves them out', ''],
])('one Metro bundles for the web and for each device with the libraries of each, where the project %s', (_, platforms) => {
    const project = `output: 'react-native', ${platforms} extensions: [cpp(), reactNative(), paper()]`;
    expect(inMetro(project)).toEqual(['wasm', 'ios', 'android']);
    expect(inWorker(project, packagesOf(DEVICES), { platforms: DEVICES })).toEqual(['wasm', 'ios', 'android']);
});

test('a library that is not built for the web stops the web bundle alone', () => {
    writeFiles(root, { 'node_modules/react-native-web/package.json': { name: 'react-native-web' } });
    expect(inMetro("output: 'react-native', platforms: ['ios', 'android'], extensions: [cpp(), reactNative(), paper()]"))
        .toEqual([expect.stringMatching(/paper is missing .*\/wasm-wasm32-st-release\/lib\/libpaper\.a/), 'ios', 'android']);
});

test.each([['macos', 'macos'], ['host', HOST]])('a tool that bundles for a desktop has its libraries, where the project names it %s', (name, platform) => {
    const project = `output: 'node-addon', platforms: ['${name}'], extensions: [cpp(), paper()]`;
    expect(inWorker(project, packagesOf([platform]), { platforms: [platform] })).toEqual(['wasm', platform]);
});

test('a device the project is not for is not asked for', () => {
    const project = `output: 'react-native', platforms: ['android'], extensions: ({ platform }) => {
        if (platform === 'ios') throw new Error('The project is not for iOS.');
        return [cpp(), reactNative(), paper()];
    }`;
    expect(inWorker(project, packagesOf(['android']), { platforms: DEVICES })).toEqual(['wasm', 'android']);
});

test('extensions given for the devices alone still name the files a tool takes', () => {
    const project = `output: 'react-native', platforms: ['ios', 'android'],
        extensions: ({ platform }) => (platform === 'wasm' ? [] : [cpp(), reactNative(), paper()])`;
    expect(inWorker(project, packagesOf(DEVICES), { platforms: DEVICES })).toEqual([null, 'ios', 'android']);
    expect(inWorker(project, '(api) => api.languages().map(({ name }) => name)', { platforms: DEVICES })).toEqual(['cpp']);
});

test('the page and a device keep what each bound in the one cache of the project', () => {
    const toy = `(() => {
        let crossbind;
        return { name: 'toy', contract: 13, root: import.meta.dirname, language: {
            name: 'toy', files: ['toy'], schemes: [], surface() {}, link() {}, bind() {},
            connect(given) { crossbind = given; },
            bindImports(code, file, { platform }) { crossbind.cache.hashes[platform] = code; crossbind.saveCache(); return []; },
        } };
    })()`;
    fs.mkdirSync(upath.join(root, '.crossbind'));
    inWorker(`output: 'react-native', platforms: ['ios'], extensions: [reactNative(), ${toy}]`, `(api) => [
        ['first', api.targets.release], ['first', api.nativeTarget('ios')], ['second', api.targets.release],
    ].map(([code, target]) => api.bindImports(code, 'main.js', target))`, { platforms: ['ios'] });
    expect(JSON.parse(fs.readFileSync(upath.join(root, '.crossbind/cache.json'), 'utf8')).hashes).toEqual({ wasm: 'second', ios: 'first' });
});
