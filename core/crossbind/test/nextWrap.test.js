import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

// crossbind(nextConfig) on an api whose builds are stood in for: the config Next is handed for `next build` and for
// `next dev`, as Next calls a config function with its phase.
const { default: wrap } = await import('../../../extensions/next/src/pagePlugin.js');
const { default: nextExtension } = await import('../../../extensions/next/index.js');
const { default: licensesLoader } = await import('../../../extensions/next/src/licenses.cjs');
const { appSourceImports } = await import('../src/utils/appSources.js');

const PLATFORM_FILES = ['*.js', '*.jsx', '*.mjs', '*.cjs', '*.ts', '*.tsx', '*.mts', '*.cts'];
const BUILD = 'phase-production-build';
const DEV = 'phase-development-server';
const ISOLATION = { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' };
const target = (buildType, runtime) => ({
    platform: 'wasm', arch: 'wasm32', runtime, buildType, runtimeEnv: 'browser', path: `wasm-wasm32-${runtime}-${buildType}`,
});
// webpack as Next hands it to the config's hook.
class NormalModuleReplacementPlugin {
    constructor(test, replace) {
        this.test = test;
        this.replace = replace;
    }
}
class DefinePlugin {
    constructor(definitions) {
        this.definitions = definitions;
    }
}
let project;
// What Next hands the config's webpack hook besides webpack: the project and the config.
const webpackContext = {
    webpack: { NormalModuleReplacementPlugin, DefinePlugin },
    get dir() { return project; },
    config: { distDir: '.next' },
};

const LANGUAGES = [{ name: 'cpp', files: ['h', 'i'], schemes: [] }, { name: 'rust', files: ['rs'], schemes: ['cargo'] }];

function fakeApi({
    runtime = 'st', languages = LANGUAGES,
} = {}) {
    const release = target('release', runtime);
    const debug = target('debug', runtime);
    const files = {
        'cargo:uuid': upath.join(project, '.crossbind', 'rust-crates', 'uuid.rs'),
        'dep/x.h': upath.join(project, 'node_modules', 'dep', 'include', 'x.h'),
    };
    const api = {
        page: { id: 'site', replaced: {}, platform: 'undefined', served() {}, into: dir => dir, written() {} },
        ready: vi.fn(async () => {}),
        dirs: { project },
        targets: { release, debug },
        prepare: vi.fn(async () => {}),
        workerModule: 'file:///crossbind/src/integration/api.js',
        ext: { header: ['h'], module: ['i'], source: ['cpp'] },
        packageEntries: () => [{ name: 'rusty', entry: upath.join(project, 'rusty', 'src', 'lib.rs') }],
        languages: () => languages,
        languageOf: (file) => (file.endsWith('.rs') ? 'rust' : (/\.[hi]$/.test(file) && 'cpp') || null),
        appImports: () => appSourceImports(project),
        kindOf: (file) => (file.endsWith('.h') ? 'header' : null),
        // As crossbind answers a `cargo:` import of a crate crossbind.config.js does not declare.
        resolve: (request) => {
            if (request === 'cargo:gone') throw new Error("crossbind: 'cargo:gone' is not declared - add 'gone' to packages.cargo in crossbind.config.");
            return files[request] ?? null;
        },
        isolationHeaders: ISOLATION,
        link: vi.fn(async () => {}),
        writeOutputs: vi.fn(),
        serve: vi.fn(() => (req, res, next) => (req.url === '/crossbind.js' ? res.end('glue') : next())),
        licenses: vi.fn(async () => null),
        licensesModule: vi.fn(() => upath.join(project, '.crossbind', 'build', 'licenses.mjs')),
    };
    return { api, release, debug };
}

// A compiler of Next's webpack, as far as a plugin that waits for its compilation's assets uses it.
function compilerOf() {
    const compiler = { outputPath: upath.join(project, '.next'), webpack: { Compilation: { PROCESS_ASSETS_STAGE_SUMMARIZE: 1000 } }, compile: null };
    compiler.hooks = {
        thisCompilation: {
            tap: (name, onCompilation) => {
                compiler.compile = async (compilation) => {
                    let processAssets;
                    onCompilation({ ...compilation, hooks: { processAssets: { tapPromise: (options, fn) => { processAssets = fn; } } } });
                    await processAssets();
                };
            },
        },
    };
    return compiler;
}

beforeEach(() => {
    project = upath.normalize(fs.realpathSync(fs.mkdtempSync(upath.join(os.tmpdir(), 'crossbind-next-wrap-'))));
    fs.mkdirSync(upath.join(project, 'app'));
    fs.writeFileSync(upath.join(project, 'app', 'page.jsx'), [
        "import { useEffect } from 'react';",
        "import { initNative, Native } from './native.h';",
        "import { Uuid } from 'cargo:uuid';",
        "import { x } from 'dep/x.h';",
        "import { tag } from 'rusty';",
    ].join('\n'));
});

afterEach(() => {
    fs.rmSync(project, { recursive: true, force: true });
    delete process.env.NEXT_RUNTIME;
});

describe('crossbind(nextConfig)', () => {
    test('is taken while Next loads its config, an object or a function, and by no tool else', () => {
        const { integration } = nextExtension();
        expect(integration.wraps({})).toBe(false);
        process.env.NEXT_RUNTIME = 'nodejs';
        expect(integration.wraps({})).toBe(true);
        expect(integration.wraps(() => ({}))).toBe(true);
        expect(integration.wraps(null)).toBe(false);
    });

    test("gives `next build` the loader under Turbopack and webpack, the named imports' files, and the release glue after the compile", async () => {
        const { api, release } = fakeApi();
        const config = await wrap(api, { reactStrictMode: true })(BUILD, {});

        expect(config.reactStrictMode).toBe(true);
        expect(api.prepare).toHaveBeenCalledWith(release);
        expect(Object.keys(config.turbopack.rules)).toEqual([...PLATFORM_FILES, '*.h', '*.i', '*.rs', 'core.js']);
        const [loader] = config.turbopack.rules['*.h'].loaders;
        expect(config.turbopack.rules['*.h'].as).toBe('*.js');
        expect(loader.options).toEqual({ workerModule: api.workerModule, page: 'site', base: '/_next/static/crossbind/' });
        // Turbopack takes a target relative to the project; a relative import names a file already.
        expect(config.turbopack.resolveAlias).toEqual({
            'cargo:uuid': './.crossbind/rust-crates/uuid.rs',
            'dep/x.h': './node_modules/dep/include/x.h',
            rusty: './rusty/src/lib.rs',
            'crossbind/licenses': './.crossbind/build/licenses.mjs',
        });
        expect(config.rewrites).toBeUndefined();
        expect(config.headers).toBeUndefined();

        const webpackConfig = config.webpack({ module: { rules: [] }, plugins: [] }, webpackContext);
        expect(webpackConfig.module.rules).toEqual([{ test: expect.any(RegExp), use: [{ ...loader, ident: 'crossbind-site' }] }]);
        expect(['a.h', 'a.i', 'a.rs', 'a.js'].map((file) => webpackConfig.module.rules[0].test.test(file))).toEqual([true, true, true, false]);
        const [replacement] = webpackConfig.plugins;
        const named = { request: 'cargo:uuid' };
        const other = { request: 'react' };
        replacement.replace(named);
        replacement.replace(other);
        expect(named.request).toBe(upath.join(project, '.crossbind', 'rust-crates', 'uuid.rs'));
        expect(other.request).toBe('react');

        const distDir = upath.join(project, '.next');
        await config.compiler.runAfterProductionCompile({ projectDir: project, distDir });
        expect(api.link).toHaveBeenCalledWith(release, { prepare: true, allBridges: true });
        expect(upath.normalize(api.writeOutputs.mock.calls[0][1])).toBe(upath.join(distDir, 'static', 'crossbind'));
    });

    // An app that binds nothing of its own lists no language: no rule of crossbind's loader takes a file by an ending.
    test('gives a project that lists no language no loader, under Turbopack or webpack', async () => {
        const { api } = fakeApi({ languages: [] });
        const config = await wrap(api, {})(BUILD, {});

        expect(Object.keys(config.turbopack.rules)).toEqual([...PLATFORM_FILES, 'core.js']);
        expect(config.webpack({ module: { rules: [] }, plugins: [] }, webpackContext).module.rules).toEqual([]);
    });

    test('names no file for an import in a comment, so one of a crate since taken out of the config stops nothing', async () => {
        fs.appendFileSync(upath.join(project, 'app', 'page.jsx'), [
            '',
            "// import { Gone } from 'cargo:gone';",
            "/* import { y } from 'dep/y.h'; */",
        ].join('\n'));
        const { api } = fakeApi();

        const config = await wrap(api, {})(BUILD, {});

        expect(config.turbopack.resolveAlias).toEqual({
            'cargo:uuid': './.crossbind/rust-crates/uuid.rs',
            'dep/x.h': './node_modules/dep/include/x.h',
            rusty: './rusty/src/lib.rs',
            'crossbind/licenses': './.crossbind/build/licenses.mjs',
        });
    });

    test("keeps the app's own rules, aliases, webpack hook, headers and after-compile step, and isolates a multithreaded page", async () => {
        const { api } = fakeApi({ runtime: 'mt' });
        const ran = [];
        const config = await wrap(api, () => ({
            turbopack: { rules: { '*.svg': { loaders: ['svgr'], as: '*.js' } }, resolveAlias: { 'dep/x.h': './own.h' } },
            webpack: (own) => ({ ...own, plugins: [...own.plugins, 'own'] }),
            headers: async () => [{ source: '/api', headers: [{ key: 'X-Own', value: 'yes' }] }],
            compiler: { runAfterProductionCompile: async () => { ran.push('own'); } },
        }))(BUILD, {});

        expect(config.turbopack.rules['*.svg']).toEqual({ loaders: ['svgr'], as: '*.js' });
        expect(config.turbopack.resolveAlias['dep/x.h']).toBe('./own.h');
        expect(config.webpack({ module: { rules: [] }, plugins: [] }, webpackContext).plugins[0]).toBe('own');
        expect(await config.headers()).toEqual([
            { source: '/api', headers: [{ key: 'X-Own', value: 'yes' }] },
            { source: '/:path*', headers: Object.entries(ISOLATION).map(([key, value]) => ({ key, value })) },
        ]);
        api.link.mockImplementation(async () => { ran.push('link'); });
        await config.compiler.runAfterProductionCompile({ projectDir: project, distDir: upath.join(project, '.next') });
        expect(ran).toEqual(['own', 'link']);
    });

    test("under `next dev`, a rewrite hands the glue's requests to crossbind's own server, which links the debug glue as the page asks", async () => {
        const { api, debug } = fakeApi();
        const config = await wrap(api, { basePath: '/docs', rewrites: async () => [{ source: '/old', destination: '/new' }] })(DEV, {});

        expect(config.turbopack.rules['*.h'].loaders[0].options.base).toBe('/docs/_crossbind/');
        expect(api.serve).toHaveBeenCalledWith(debug, { link: { prepare: true, allBridges: true }, isolate: true });
        const rewrites = await config.rewrites();
        expect(rewrites.afterFiles).toEqual([{ source: '/old', destination: '/new' }]);
        const [glue] = rewrites.beforeFiles;
        expect(glue.source).toBe('/_crossbind/:file');
        expect(await (await fetch(glue.destination.replace(':file', 'crossbind.js'))).text()).toBe('glue');
        expect((await fetch(glue.destination.replace(':file', 'other.js'))).status).toBe(404);
    });

    test.each([
        ['`next build`, at the base Next serves its static files from', BUILD, { basePath: '/docs' }, '/docs/_next/static/crossbind/'],
        ['`next build`, at the asset prefix', BUILD, { basePath: '/docs', assetPrefix: 'https://cdn.example.org/' }, 'https://cdn.example.org/_next/static/crossbind/'],
        ['`next dev`, at the dev glue, which has no list', DEV, { basePath: '/docs' }, '/docs/_crossbind/'],
    ])('takes crossbind/licenses from the module crossbind writes, which reads them where the glue is, under %s', async (_, phase, own, base) => {
        const { api } = fakeApi();

        const config = await wrap(api, own)(phase, {});

        expect(api.licensesModule).toHaveBeenCalledWith({ base, atBase: true });
        expect(config.turbopack.resolveAlias['crossbind/licenses']).toBe('./.crossbind/build/licenses.mjs');
        const request = { request: 'crossbind/licenses' };
        config.webpack({ module: { rules: [] }, plugins: [] }, webpackContext).plugins[0].replace(request);
        expect(request.request).toBe(upath.join(project, '.crossbind', 'build', 'licenses.mjs'));
    });

    // In the browser's compilation, which a build worker of Next's may run apart from the after-compile step.
    test("under webpack, lists the licenses of what the browser's chunks hold beside the glue, as the browser's compilation ends", async () => {
        const { api } = fakeApi();
        const config = await wrap(api, {})(BUILD, {});
        const core = upath.join(project, 'node_modules', 'crossbind', 'src', 'licenses', 'core.js');
        const chunks = (resources) => ({ chunks: new Set([{}]), chunkGraph: { getChunkModulesIterable: () => resources.map((resource) => ({ resource })) } });

        const client = config.webpack({ module: { rules: [] }, plugins: [] }, { ...webpackContext, isServer: false }).plugins;
        const server = config.webpack({ module: { rules: [] }, plugins: [] }, { ...webpackContext, isServer: true }).plugins;
        const collector = client.find(plugin => typeof plugin.apply === 'function');
        expect(server.filter(plugin => !(plugin instanceof NormalModuleReplacementPlugin))).toEqual([
            expect.objectContaining({ definitions: { 'process.env.CROSSBIND_PLATFORM': 'undefined' } }),
        ]);
        const compiler = compilerOf();
        collector.apply(compiler);
        await compiler.compile(chunks([core, upath.join(project, 'node_modules', 'react', 'index.js')]));

        const [[files, { dir }]] = api.licenses.mock.calls;
        expect(files).toEqual([core, upath.join(project, 'node_modules', 'react', 'index.js')]);
        expect(upath.normalize(dir)).toBe(upath.join(project, '.next', 'static', 'crossbind'));
    });

    test('stops a `next build` under Turbopack whose page reads its licenses, which Turbopack cannot say, naming --webpack, and leaves `next dev` to run', async () => {
        const { api } = fakeApi();

        const built = await wrap(api, {})(BUILD, {});
        const dev = await wrap(api, {})(DEV, {});

        const rule = built.turbopack.rules['core.js'];
        expect(['node_modules/crossbind/src/licenses/core.js', '../../core/crossbind/src/licenses/core.js', 'src/core.js'].map((file) => rule.condition.path.test(file)))
            .toEqual([true, true, false]);
        expect(upath.basename(rule.loaders[0])).toBe('licenses.cjs');
        expect(() => licensesLoader.call({}, '')).toThrow("crossbind: crossbind/licenses lists the licenses of what a build of the page holds, which Turbopack does not say: build the page with webpack, with next build --webpack or crossbind build -- --webpack.");
        expect(dev.turbopack.rules['core.js']).toBeUndefined();
    });

});

test.each([[false, '/app'], [true, '/app/']])('Next reports the page path without a redirect for trailingSlash %s', async (trailingSlash, expected) => {
    const { default: wrapPage } = await import('../../../extensions/next/src/pagePlugin.js');
    const { api } = fakeApi();
    api.page = { served: vi.fn(), into: dir => dir, replaced: {} };
    await wrapPage(api, { basePath: '/app', trailingSlash })(DEV, {});
    expect(api.page.served).toHaveBeenCalledWith(expected);
});
