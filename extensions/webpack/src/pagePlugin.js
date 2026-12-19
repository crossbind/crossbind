import { createRequire } from 'node:module';
import path from 'node:path';

const NAME = 'crossbind';
const LOADER = createRequire(import.meta.url).resolve('./loader.cjs');

// What the page's output holds: the modules of its chunks, each one of a module webpack or Rspack concatenated, and the
// files of its asset modules, as the font a stylesheet's url() takes.
const modulesOf = (module) => (module.modules ? [...module.modules].flatMap(modulesOf) : [module]);
const bundledFiles = (compilation) => [...compilation.chunks]
    .flatMap((chunk) => [...compilation.chunkGraph.getChunkModulesIterable(chunk)].flatMap(modulesOf))
    .map((module) => module.resource)
    .filter(Boolean);

// Hands `collect` the files the page's output holds once each compilation's chunks are final, in the process that
// compiles: their licenses are the ones a page that reads them with crossbind/licenses finds beside the glue.
export function collectPageFiles(compiler, collect) {
    compiler.hooks.thisCompilation.tap(NAME, (compilation) => {
        compilation.hooks.processAssets.tapPromise({ name: NAME, stage: compiler.webpack.Compilation.PROCESS_ASSETS_STAGE_SUMMARIZE }, async () => {
            await collect(bundledFiles(compilation));
        });
    });
}

// webpack-dev-server 6 is a plugin that webpack-cli 7 makes from the config's devServer before any plugin runs, and it
// reads its options only as it sets up; getFreePort is the static webpack-cli calls on it.
const isDevServerPlugin = (plugin) => typeof plugin?.constructor?.getFreePort === 'function' && typeof plugin.options === 'object';

// A dev server's options with crossbind's part: the headers of an isolated page, a reload after a native source changes,
// which is no module, and in front of the rest the middleware that links and serves the glue the boot code asks for,
// under webpack's public path, which need not be the root.
function served(api, options = {}) {
    const previous = options.setupMiddlewares;
    let serve = null;
    const middleware = (req, res, next) => api.ready().then(() => {
        // The page reloads as soon as a native source is saved, so what it asks for is compiled first.
        serve ??= api.serve(api.targets.debug, { link: { prepare: true }, isolate: true });
        serve(req, res, next);
    }).catch(next);
    return {
        ...options,
        hot: options.hot ?? true,
        liveReload: options.liveReload ?? true,
        headers: { ...api.isolationHeaders, ...options.headers },
        setupMiddlewares: (middlewares, devServer) => {
            api.ready().then(() => devServer.watchFiles?.(api.nativeDirs(), {})).catch((error) => devServer.logger?.error(error.message));
            return [{ name: NAME, middleware }, ...(previous ? previous(middlewares, devServer) : middlewares)];
        },
    };
}

// crossbind's plugin for webpack and Rspack, on the api crossbind() hands it: what needs crossbind's state waits for the
// compiler's first run, which the api is ready by.
export default function webpackPlugin(api, { reportPath = true } = {}) {
    return {
        name: NAME,
        apply(compiler) {
            if (reportPath) {
                const at = compiler.options.devServer?.devMiddleware?.publicPath ?? compiler.options.output.publicPath;
                api.page.served(typeof at === 'string' && at !== 'auto' ? at : '/');
            }
            let targets = null;
            let entries = new Map();
            let schemes = [];
            const ready = async () => {
                if (targets) return;
                await api.ready();
                // The web build, which a project without one stops at here.
                targets = api.targets;
                entries = new Map(api.packageEntries().map(({ name, entry }) => [name, entry]));
                schemes = api.languages().flatMap((language) => language.schemes);
                // The first run defines it, before its first compilation.
                new compiler.webpack.DefinePlugin({ 'process.env.CROSSBIND_PLATFORM': api.page.platform }).apply(compiler);
            };
            const targetFor = (mode) => (mode === 'development' ? targets.debug : targets.release);
            // webpack gives a config that names no folder its own only after the plugins.
            compiler.options.output.path = api.page.into(compiler.options.output.path ?? path.resolve('dist'));

            // A cache of webpack's own outlives the run, and knows what a loader made by its ident.
            compiler.options.module.rules.push({ test: (file) => Boolean(targets) && Boolean(api.languageOf(file)), use: [{ loader: LOADER, ident: `crossbind-${api.page.id}`, options: { api } }] });
            // A dependency's header (`@crossbind/extension-zlib/zlib.h`) names the package, not a file: it lives in the
            // package's prebuilt include directory for the target. An import of a language's scheme uses the node:/npm:
            // convention for a non-npm store, which webpack's resolver has no scheme for, so it becomes the file its
            // language generates. A language's package ships no JS entry, so its name becomes the entry its language
            // gives. The loader makes each a module.
            new compiler.webpack.NormalModuleReplacementPlugin(/./, (resource) => {
                if (!targets) return;
                const { request } = resource;
                if (request === 'crossbind/licenses') {
                    resource.request = api.licensesModule();
                    return;
                }
                const isNative = schemes.some((scheme) => request.startsWith(`${scheme}:`)) || api.kindOf(request) === 'header';
                const file = api.page.replaced[request] ?? (isNative ? api.resolve(request, targets.release) : entries.get(request));
                if (file) resource.request = file;
            }).apply(compiler);

            // tapPromise, so webpack awaits the native C++/wasm build and a failure is the compilation's.
            const prepare = async () => {
                await ready();
                await api.prepare(targetFor(compiler.options.mode));
            };
            compiler.hooks.beforeRun.tapPromise(NAME, prepare);
            compiler.hooks.watchRun.tapPromise(NAME, prepare);
            let pageFiles = [];
            collectPageFiles(compiler, (files) => { pageFiles = files; });
            compiler.hooks.afterCompile.tapPromise(NAME, async (compilation) => {
                await ready();
                api.nativeDirs().forEach((dir) => compilation.contextDependencies.add(dir));
            });
            compiler.hooks.done.tapPromise(NAME, async ({ compilation }) => {
                await ready();
                const target = targetFor(compilation.options.mode);
                await api.link(target);
                if (compilation.options.mode === 'development') return;
                const dir = compilation.options.output.path;
                api.writeOutputs(target, dir);
                await api.licenses(pageFiles, { dir });
                api.page.written(dir);
            });

            if (compiler.options.devServer !== false) compiler.options.devServer = served(api, compiler.options.devServer);
            compiler.options.plugins.filter(isDevServerPlugin).forEach((plugin) => {
                plugin.options = served(api, plugin.options);
            });
        },
    };
}
