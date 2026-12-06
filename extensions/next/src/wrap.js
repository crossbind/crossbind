import http from 'node:http';
import { createRequire } from 'node:module';
import path from 'node:path';
import { collectPageFiles } from '@crossbind/extension-webpack/plugin';

const LOADER = createRequire(import.meta.url).resolve('./loader.cjs');
const PLATFORM_LOADER = createRequire(import.meta.url).resolve('./platform.cjs');
// `next build` under Turbopack stops at a page that reads its licenses, which crossbind lists from what webpack's build
// holds: the loader of the module that reads them, wherever the page takes crossbind from.
const LICENSES_RULE = { 'core.js': { condition: { path: /crossbind\/src\/licenses\/core\.js$/ }, loaders: [createRequire(import.meta.url).resolve('./licenses.cjs')] } };
// The sources a preview's page reads its platform in, which Turbopack hands the platform's loader.
const SCRIPTS = ['js', 'jsx', 'mjs', 'cjs', 'ts', 'tsx', 'mts', 'cts'];
// Next's phase for `next dev`.
const DEV_SERVER = 'phase-development-server';
// Where `next build` puts the page's files in its output, which Next serves at /_next/static.
const GLUE_DIR = ['static', 'crossbind'];
// Where `next dev` asks for them, which a rewrite hands to crossbind's own server.
const DEV_GLUE = '/_crossbind';
const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';

const relativeTo = (root, file) => `./${path.relative(root, file).split(path.sep).join('/')}`;

// The file of an import crossbind resolves that names no file a bundler finds, or null: a dependency's header, an import
// of a language's scheme, a language's package, which ships no JS entry.
function namedFiles(api, target) {
    const entries = new Map(api.packageEntries().map(({ name, entry }) => [name, entry]));
    const schemes = api.languages().flatMap((language) => language.schemes);
    return (request) => entries.get(request)
        ?? (schemes.some((scheme) => request.startsWith(`${scheme}:`)) || api.kindOf(request) === 'header' ? api.resolve(request, target) : null);
}

// Turbopack has no resolver crossbind can hook, so each such import the app's sources make becomes an alias as Next
// loads the config.
function aliasesOf(api, fileOf) {
    return api.appImports().flatMap((request) => {
        if (request.startsWith('.') || request.startsWith('/')) return [];
        const file = fileOf(request);
        return file ? [[request, file]] : [];
    });
}

// An app's page is Next's static export, which crossbind app takes from out/ once next build has ended: in that mode a
// distDir of the config's own is the export's destination.
function assertExportable({ output, distDir }) {
    if (output !== undefined && output !== 'export') {
        throw new Error(`crossbind: an app's page is Next's static export, and the Next config sets output to ${JSON.stringify(output)}: leave output out, or set it to 'export'.`);
    }
    if (distDir !== undefined && distDir !== '.next') {
        throw new Error(`crossbind: crossbind app takes the app's page from out/, where next build exports it, and the Next config's distDir ${JSON.stringify(distDir)} moves the export there: leave distDir out for the app's build.`);
    }
}

// A preview's page reads the device's platform as it runs, which Next's define cannot write: Turbopack's sources that read
// it go through the platform's loader, and webpack's DefinePlugin takes the code itself.
const platformRules = (platform) => Object.fromEntries(SCRIPTS.map((ext) => [`*.${ext}`, {
    condition: { content: /process\.env\.CROSSBIND_APP_PLATFORM/ }, loaders: [{ loader: PLATFORM_LOADER, options: { platform } }],
}]));

// The isolation headers on every route, which a multithreaded page needs and Next sends in dev and on `next start`.
const isolation = (api) => ({ source: '/:path*', headers: Object.entries(api.isolationHeaders).map(([key, value]) => ({ key, value })) });

// `next dev` gets the debug glue from crossbind's own server, which links it as the page asks for it, once the page's
// modules have bound their headers, as Vite's and Metro's dev servers do: a Next config adds no middleware, so a rewrite
// hands the requests on. Turbopack binds the headers in processes of its own, so the link reads every bridge. A
// multithreaded page's workers load the glue too, which their isolation needs on its own answer. An app's glue is its
// host's, which the app's session builds, so nothing links it here.
async function serveDevGlue(api) {
    const serve = api.serve(api.targets.debug, { link: api.app ? null : { prepare: true, allBridges: true }, isolate: true });
    const server = http.createServer((req, res) => serve(req, res, () => {
        res.statusCode = 404;
        res.end();
    }));
    await new Promise((resolve, reject) => {
        server.once('error', reject);
        server.listen(0, '127.0.0.1', resolve);
    });
    // Next may load its config in more than one process; a server no request reaches keeps none of them running.
    server.unref();
    return `http://127.0.0.1:${server.address().port}`;
}

// A config's rewrites, in either form Next takes, with the dev glue's first.
function withDevGlue(rewrites, origin) {
    const glue = { source: `${DEV_GLUE}/:file`, destination: `${origin}/:file` };
    if (rewrites === undefined || Array.isArray(rewrites)) return { beforeFiles: [glue], afterFiles: rewrites ?? [] };
    return { ...rewrites, beforeFiles: [glue, ...(rewrites.beforeFiles ?? [])] };
}

// The config crossbind(config) gives Next, which calls it with the phase: crossbind's loader on native files under
// Turbopack and webpack alike, the release glue linked after `next build` compiles, and under `next dev` the debug glue
// served as the page asks. A dependency's header is in its release build, which a debug link reads too, so the imports
// resolve and the headers bind for the release target in either phase, as in crossbind's webpack plugin. A page's
// crossbind/app is the app host's. An app's page reads the platform it is built for; its build is the static export,
// whose app's host builds after the compile, in place of the link, and which checks the app first, whose names, signing
// keys and installers stop the build there if they cannot be, before the dependencies compile. `next dev` keeps the
// config's output, as an export takes no rewrites, which the dev glue's is.
export default function wrap(api, config) {
    return async (phase, context) => {
        const userConfig = (typeof config === 'function' ? await config(phase, context) : config) ?? {};
        await api.ready();
        const { project } = api.dirs;
        const { release } = api.targets;
        const { app } = api;
        const isDev = phase === DEV_SERVER;
        const isAppBuild = Boolean(app) && !isDev;
        // crossbind app preview --cloud uploads the static export too.
        const isExport = isAppBuild || (Boolean(api.preview) && !isDev);
        if (isExport) assertExportable(userConfig);
        if (isAppBuild) await app.check();
        await api.prepare(release);
        const basePath = (userConfig.basePath ?? '').replace(/\/$/, '');
        const assetPrefix = (userConfig.assetPrefix || basePath).replace(/\/$/, '');
        const devGlue = isDev ? await serveDevGlue(api) : null;
        const base = isDev ? `${basePath}${DEV_GLUE}/` : `${assetPrefix}/_next/static/crossbind/`;
        const loader = { loader: LOADER, options: { workerModule: api.workerModule, base } };
        const { header, module } = api.ext;
        const extensions = [...header, ...module, ...api.languages().flatMap((language) => language.files)];
        const pageApi = api.pageApi();
        // A preview's page takes crossbind/app from the crossbind app on the device.
        const previewModule = api.preview ? await api.preview.moduleFile() : null;
        const appModules = [
            ...(previewModule ? [['crossbind/app', previewModule], ['crossbind/app/core', previewModule]] : [['crossbind/app', pageApi]].filter(([, file]) => file)),
            // crossbind/licenses reads the list where the glue is, which no route of the page moves.
            ['crossbind/licenses', api.licensesModule({ base, atBase: true })],
        ];
        const named = namedFiles(api, release);
        const fileOf = (request) => new Map(appModules).get(request) ?? named(request);
        const aliases = [...aliasesOf(api, named), ...appModules];
        const { turbopack = {}, compiler = {} } = userConfig;
        // An app's page reads the platform it is built for, and a page an app shares with its web build that it is built
        // for none, which leaves the code of the others out of the build. Next writes a define's value as JSON, and
        // undefined as undefined, under Turbopack and webpack alike.
        const define = !previewModule && (app || pageApi) ? { ...compiler.define, [PLATFORM]: app ? app.platform : undefined } : compiler.define;
        const previewRules = previewModule ? platformRules(api.preview.platform) : {};

        return {
            ...userConfig,
            ...(isExport ? { output: 'export' } : {}),
            turbopack: {
                ...turbopack,
                rules: {
                    ...previewRules, ...Object.fromEntries(extensions.map((ext) => [`*.${ext}`, { loaders: [loader], as: '*.js' }])), ...(isDev ? {} : LICENSES_RULE), ...turbopack.rules,
                },
                // Turbopack takes an alias's target relative to the project.
                resolveAlias: { ...Object.fromEntries(aliases.map(([request, file]) => [request, relativeTo(project, file)])), ...turbopack.resolveAlias },
            },
            webpack(webpackConfig, webpackContext) {
                const configured = userConfig.webpack ? userConfig.webpack(webpackConfig, webpackContext) : webpackConfig;
                configured.module.rules.push({ test: new RegExp(`\\.(${extensions.join('|')})$`), use: [loader] });
                // webpack reads an import scheme, a language's or a package source's, as a URL scheme before any alias,
                // so a named import is replaced before it resolves, as crossbind's webpack plugin does.
                configured.plugins.push(new webpackContext.webpack.NormalModuleReplacementPlugin(/./, (resource) => {
                    const file = fileOf(resource.request);
                    if (file) resource.request = file;
                }));
                if (previewModule && !webpackContext.isServer) configured.plugins.push(new webpackContext.webpack.DefinePlugin({ [PLATFORM]: api.preview.platform }));
                // The licenses of what the browser's chunks hold, listed beside the glue as the browser's compilation ends:
                // a build worker of Next's runs it apart from the after-compile step.
                const glueDir = path.join(webpackContext.dir, webpackContext.config.distDir, ...GLUE_DIR);
                if (!isDev && !webpackContext.isServer) configured.plugins.push({ apply: (compiler) => collectPageFiles(compiler, (files) => api.licenses(files, { dir: glueDir })) });
                return configured;
            },
            ...(isDev ? { rewrites: async () => withDevGlue(await userConfig.rewrites?.(), devGlue) } : {}),
            ...(release.runtime === 'mt' && !app ? { headers: async () => [...((await userConfig.headers?.()) ?? []), isolation(api)] } : {}),
            compiler: {
                ...compiler,
                ...(define ? { define } : {}),
                async runAfterProductionCompile(metadata) {
                    await compiler.runAfterProductionCompile?.(metadata);
                    // Turbopack's loaders bound the headers in their workers, so the link reads every bridge.
                    if (app) await app.build();
                    else await api.link(release, { prepare: true, allBridges: true });
                    api.writeOutputs(release, path.join(metadata.distDir, ...GLUE_DIR));
                },
            },
        };
    };
}
