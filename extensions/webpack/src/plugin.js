import { createRequire } from 'node:module';

const NAME = 'crossbind';
const LOADER = createRequire(import.meta.url).resolve('./loader.cjs');
// What the loader turns into a module.
const LOADED = ['header'];
const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';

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
        serve ??= api.serve(api.targets.debug, { isolate: true });
        serve(req, res, next);
    }).catch(next);
    return {
        ...options,
        hot: options.hot ?? true,
        liveReload: options.liveReload ?? true,
        headers: { ...api.isolationHeaders, ...options.headers },
        setupMiddlewares: (middlewares, devServer) => {
            // In an app's session the app opens anew after a native edit, which the session takes itself.
            api.ready().then(() => {
                if (!api.app) devServer.watchFiles?.(api.nativeDirs(), {});
            }).catch((error) => devServer.logger?.error(error.message));
            return [{ name: NAME, middleware }, ...(previous ? previous(middlewares, devServer) : middlewares)];
        },
    };
}

// crossbind's plugin for webpack and Rspack, on the api crossbind() hands it: what needs crossbind's state waits for the
// compiler's first run, which the api is ready by.
export default function webpackPlugin(api) {
    return {
        name: NAME,
        apply(compiler) {
            let targets = null;
            let entries = new Map();
            let schemes = [];
            let pageApi = null;
            let previewModule = null;
            const ready = async () => {
                if (targets) return;
                await api.ready();
                // The web build, which a project without one stops at here.
                targets = api.targets;
                entries = new Map(api.packageEntries().map(({ name, entry }) => [name, entry]));
                schemes = api.languages().flatMap((language) => language.schemes);
                pageApi = api.pageApi();
                // A preview's page takes crossbind/app from the crossbind app on the device, and reads the device's platform.
                const { preview } = api;
                if (preview) previewModule = await preview.moduleFile();
                // An app's page reads the platform it is built for, and a page an app shares with its web build that it is
                // built for none, which leaves the code of the others out of the build. The first run defines it, before
                // its first compilation.
                const platform = (preview && preview.platform) || (api.app ? JSON.stringify(api.app.platform) : pageApi && 'undefined');
                if (platform) new compiler.webpack.DefinePlugin({ [PLATFORM]: platform }).apply(compiler);
            };
            const targetFor = (mode) => (mode === 'development' ? targets.debug : targets.release);

            compiler.options.module.rules.push({ test: (file) => Boolean(targets) && (LOADED.includes(api.kindOf(file)) || Boolean(api.languageOf(file))), loader: LOADER, options: { api } });
            // A dependency's header (`@crossbind/port-zlib/zlib.h`) names the package, not a file: it lives in the
            // package's prebuilt include directory for the target. An import of a language's scheme uses the node:/npm:
            // convention for a non-npm store, which webpack's resolver has no scheme for, so it becomes the file its
            // language generates. A language's package ships no JS entry, so its name becomes the entry its language
            // gives. The loader makes each a module. A page's crossbind/app is the app host's.
            new compiler.webpack.NormalModuleReplacementPlugin(/./, (resource) => {
                if (!targets) return;
                const { request } = resource;
                if (previewModule && (request === 'crossbind/app' || request === 'crossbind/app/core')) {
                    resource.request = previewModule;
                    return;
                }
                if (request === 'crossbind/app') {
                    if (pageApi) resource.request = pageApi;
                    return;
                }
                if (request === 'crossbind/licenses') {
                    resource.request = api.licensesModule();
                    return;
                }
                const file = schemes.some((scheme) => request.startsWith(`${scheme}:`)) || api.kindOf(request) === 'header' ? api.resolve(request, targets.release) : entries.get(request);
                if (file) resource.request = file;
            }).apply(compiler);

            // tapPromise, so webpack awaits the native C++/wasm build and a failure is the compilation's.
            const prepare = async () => {
                await ready();
                // An app build puts each app beside what installs it, whose names, signing keys and installers stop the
                // build here if they cannot be, before the dependencies compile.
                if (api.app && compiler.options.mode !== 'development') await api.app.check();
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
                const isDev = compilation.options.mode === 'development';
                // During development the app's session builds the app's host, whose glue the dev server serves.
                if (api.app && isDev) return;
                // An app build makes the app's host and puts the page, once written, into the app beside it, unless the page
                // failed to build.
                // crossbind.config.js may name where the page's files go; else they go beside webpack's.
                const dir = api.dirs.output ?? compilation.options.output.path;
                if (api.app) {
                    if (compilation.errors.length > 0) return;
                    await api.app.build();
                    api.writeOutputs(target, dir);
                    await api.licenses(pageFiles, { dir });
                    await api.app.publish(dir);
                    return;
                }
                await api.link(target);
                if (isDev) return;
                api.writeOutputs(target, dir);
                await api.licenses(pageFiles, { dir });
            });

            if (compiler.options.devServer !== false) compiler.options.devServer = served(api, compiler.options.devServer);
            compiler.options.plugins.filter(isDevServerPlugin).forEach((plugin) => {
                plugin.options = served(api, plugin.options);
            });
        },
    };
}
