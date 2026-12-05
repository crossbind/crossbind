import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import upath from 'upath';

// crossbind(nextConfig) on an api whose builds are stood in for: the config Next is handed for `next build` and for
// `next dev`, as Next calls a config function with its phase.
const { default: wrap } = await import('../../../extensions/next/src/wrap.js');
const { default: nextExtension } = await import('../../../extensions/next/crossbind.extension.js');
const { default: platformLoader } = await import('../../../extensions/next/src/platform.cjs');
const { appSourceImports } = await import('../src/utils/appSources.js');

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
const webpackContext = { webpack: { NormalModuleReplacementPlugin, DefinePlugin } };
let project;

function fakeApi({ runtime = 'st', app = null, pageApi = null } = {}) {
    const release = target('release', runtime);
    const debug = target('debug', runtime);
    const files = {
        'cargo:uuid': upath.join(project, '.crossbind', 'rust-crates', 'uuid.rs'),
        'dep/x.h': upath.join(project, 'node_modules', 'dep', 'include', 'x.h'),
    };
    const api = {
        ready: vi.fn(async () => {}),
        dirs: { project },
        targets: { release, debug },
        prepare: vi.fn(async () => {}),
        workerModule: 'file:///crossbind/src/integration/api.js',
        ext: { header: ['h'], module: ['i'], source: ['cpp'] },
        packageEntries: () => [{ name: 'rusty', entry: upath.join(project, 'rusty', 'src', 'lib.rs') }],
        languages: () => [{ name: 'rust', files: ['rs'], schemes: ['cargo'] }],
        languageOf: (file) => (file.endsWith('.rs') ? 'rust' : null),
        appImports: () => appSourceImports(project),
        kindOf: (file) => (file.endsWith('.h') ? 'header' : null),
        // As crossbind answers a `cargo:` import of a crate crossbind.config.js does not declare.
        resolve: (request) => {
            if (request === 'cargo:gone') throw new Error("crossbind: 'cargo:gone' is not declared - add 'gone' to packages.cargo in crossbind.config.");
            return files[request] ?? null;
        },
        isolationHeaders: ISOLATION,
        app,
        pageApi: () => pageApi,
        link: vi.fn(async () => {}),
        writeOutputs: vi.fn(),
        serve: vi.fn(() => (req, res, next) => (req.url === '/crossbind.js' ? res.end('glue') : next())),
    };
    return { api, release, debug };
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
        expect(Object.keys(config.turbopack.rules)).toEqual(['*.h', '*.i', '*.rs']);
        const [loader] = config.turbopack.rules['*.h'].loaders;
        expect(config.turbopack.rules['*.h'].as).toBe('*.js');
        expect(loader.options).toEqual({ workerModule: api.workerModule, base: '/_next/static/crossbind/' });
        // Turbopack takes a target relative to the project; a relative import names a file already.
        expect(config.turbopack.resolveAlias).toEqual({
            'cargo:uuid': './.crossbind/rust-crates/uuid.rs', 'dep/x.h': './node_modules/dep/include/x.h', rusty: './rusty/src/lib.rs',
        });
        expect(config.rewrites).toBeUndefined();
        expect(config.headers).toBeUndefined();

        const webpackConfig = config.webpack({ module: { rules: [] }, plugins: [] }, webpackContext);
        expect(webpackConfig.module.rules).toEqual([{ test: expect.any(RegExp), use: [loader] }]);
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

    test('names no file for an import in a comment, so one of a crate since taken out of the config stops nothing', async () => {
        fs.appendFileSync(upath.join(project, 'app', 'page.jsx'), [
            '',
            "// import { Gone } from 'cargo:gone';",
            "/* import { y } from 'dep/y.h'; */",
        ].join('\n'));
        const { api } = fakeApi();

        const config = await wrap(api, {})(BUILD, {});

        expect(config.turbopack.resolveAlias).toEqual({
            'cargo:uuid': './.crossbind/rust-crates/uuid.rs', 'dep/x.h': './node_modules/dep/include/x.h', rusty: './rusty/src/lib.rs',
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

    // The app of a run crossbind app makes, as the api gives it: its platform, and its steps recorded in turn.
    const appOf = (platform, order) => ({
        platform,
        check: vi.fn(async () => { order.push('check'); }),
        build: vi.fn(async () => { order.push('build'); }),
    });

    test("in an app build, exports the page, defines the app's platform, takes crossbind/app from the app host, checks the app before the dependencies compile and builds its host after", async () => {
        const order = [];
        const pageApi = upath.join(project, 'node_modules', '@crossbind', 'core-app-host', 'js', 'page-api.js');
        const { api, release } = fakeApi({ runtime: 'mt', app: appOf('ios', order), pageApi });
        api.prepare.mockImplementation(async () => { order.push('prepare'); });

        const config = await wrap(api, { compiler: { define: { OWN: 'yes' } } })(BUILD, {});

        expect(config.output).toBe('export');
        expect(config.compiler.define).toEqual({ OWN: 'yes', 'process.env.CROSSBIND_APP_PLATFORM': 'ios' });
        expect(config.turbopack.resolveAlias['crossbind/app']).toBe('./node_modules/@crossbind/core-app-host/js/page-api.js');
        const [replacement] = config.webpack({ module: { rules: [] }, plugins: [] }, webpackContext).plugins;
        const request = { request: 'crossbind/app' };
        replacement.replace(request);
        expect(request.request).toBe(pageApi);
        // The app's page is the app host's to serve, with no isolation headers of Next's, which an export would drop.
        expect(config.headers).toBeUndefined();
        expect(order).toEqual(['check', 'prepare']);

        const distDir = upath.join(project, '.next');
        await config.compiler.runAfterProductionCompile({ projectDir: project, distDir });
        expect(order).toEqual(['check', 'prepare', 'build']);
        expect(api.link).not.toHaveBeenCalled();
        expect(api.writeOutputs.mock.calls[0][0]).toBe(release);
        expect(upath.normalize(api.writeOutputs.mock.calls[0][1])).toBe(upath.join(distDir, 'static', 'crossbind'));
    });

    test('stops an app build whose config sets another output, or a distDir, which would move the export crossbind takes the page from', async () => {
        const { api } = fakeApi({ app: appOf('macos', []) });

        await expect(wrap(api, { output: 'standalone' })(BUILD, {})).rejects.toThrow("crossbind: an app's page is Next's static export, and the Next config sets output to \"standalone\": leave output out, or set it to 'export'.");
        await expect(wrap(api, { distDir: 'build' })(BUILD, {})).rejects.toThrow("crossbind: crossbind app takes the app's page from out/, where next build exports it, and the Next config's distDir \"build\" moves the export there: leave distDir out for the app's build.");
        expect((await wrap(api, { output: 'export', distDir: '.next' })(BUILD, {})).output).toBe('export');
    });

    test("under next dev in an app's session, serves the app's glue as the session builds it, unlinked, and leaves the export and the app to the build", async () => {
        const order = [];
        const { api, debug } = fakeApi({ runtime: 'mt', app: appOf('macos', order), pageApi: upath.join(project, 'host.js') });

        const config = await wrap(api, { output: 'standalone', distDir: 'dev-build' })(DEV, {});

        expect(api.serve).toHaveBeenCalledWith(debug, { link: null, isolate: true });
        // Next warns that an export takes no rewrites, which the dev glue's is.
        expect(config.output).toBe('standalone');
        expect(config.compiler.define).toEqual({ 'process.env.CROSSBIND_APP_PLATFORM': 'macos' });
        expect(config.headers).toBeUndefined();
        expect(order).toEqual([]);
    });

    test('in a web build of a page an app shares, takes crossbind/app from the app host, defines the platform as none, and leaves the output to Next', async () => {
        const { api } = fakeApi({ pageApi: upath.join(project, 'host.js') });

        const config = await wrap(api, { compiler: { define: { OWN: 'yes' } } })(BUILD, {});

        expect(config.turbopack.resolveAlias['crossbind/app']).toBe('./host.js');
        // Next writes undefined as undefined, which leaves the apps' code out of the bundle, Turbopack's and webpack's.
        expect(config.compiler.define).toStrictEqual({ OWN: 'yes', 'process.env.CROSSBIND_APP_PLATFORM': undefined });
        expect(config.output).toBeUndefined();
    });

    test("in a preview, takes crossbind/app and crossbind/app/core from the crossbind app on the device, and reads the device's platform as the page runs", async () => {
        const { api } = fakeApi({ pageApi: upath.join(project, 'host.js') });
        const PREVIEW_PLATFORM = 'globalThis.__crossbind_device?.platform';
        api.preview = { platform: PREVIEW_PLATFORM, moduleFile: async () => upath.join(project, '.crossbind', 'build', 'preview', 'app.mjs') };

        const config = await wrap(api, { compiler: { define: { OWN: 'yes' } } })(DEV, {});

        expect(config.turbopack.resolveAlias).toMatchObject({ 'crossbind/app': './.crossbind/build/preview/app.mjs', 'crossbind/app/core': './.crossbind/build/preview/app.mjs' });
        // Next writes a define's value as JSON, which would make the code that reads the platform a string.
        expect(config.compiler.define).toEqual({ OWN: 'yes' });
        expect(config.turbopack.rules['*.tsx'].condition.content.test('if (process.env.CROSSBIND_APP_PLATFORM) {}')).toBe(true);
        const [{ loader, options }] = config.turbopack.rules['*.tsx'].loaders;
        const read = platformLoader.call({ getOptions: () => options }, "const p = process.env.CROSSBIND_APP_PLATFORM; const q = process.env.CROSSBIND_APP_PLATFORMS;");
        expect(upath.basename(loader)).toBe('platform.cjs');
        expect(read).toBe(`const p = ${PREVIEW_PLATFORM}; const q = process.env.CROSSBIND_APP_PLATFORMS;`);
        const client = config.webpack({ module: { rules: [] }, plugins: [] }, { ...webpackContext, isServer: false }).plugins;
        const server = config.webpack({ module: { rules: [] }, plugins: [] }, { ...webpackContext, isServer: true }).plugins;
        expect(client.filter((plugin) => plugin instanceof DefinePlugin).map(({ definitions }) => definitions)).toEqual([{ 'process.env.CROSSBIND_APP_PLATFORM': PREVIEW_PLATFORM }]);
        expect(server.some((plugin) => plugin instanceof DefinePlugin)).toBe(false);
        const request = { request: 'crossbind/app/core' };
        client.find((plugin) => plugin instanceof NormalModuleReplacementPlugin).replace(request);
        expect(request.request).toBe(upath.join(project, '.crossbind', 'build', 'preview', 'app.mjs'));
        expect(config.output).toBeUndefined();
    });

    test('exports the page of a preview\'s build, which --cloud uploads, and stops a config whose output would move it', async () => {
        const { api } = fakeApi();
        api.preview = { platform: 'globalThis.__crossbind_device?.platform', moduleFile: async () => upath.join(project, 'app.mjs') };

        expect((await wrap(api, {})(BUILD, {})).output).toBe('export');
        await expect(wrap(api, { output: 'standalone' })(BUILD, {})).rejects.toThrow("crossbind: an app's page is Next's static export, and the Next config sets output to \"standalone\"");
    });

    test('defines nothing in a web build of a project without the app host', async () => {
        const { api } = fakeApi();

        const config = await wrap(api, {})(BUILD, {});

        expect(config.compiler.define).toBeUndefined();
    });
});
