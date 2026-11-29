import path from 'node:path';
import webpackPlugin from '@crossbind/extension-webpack/plugin';

const NAME = 'crossbind';

// Whether a folder is inside the project's root, which alone Rsbuild empties.
const isInside = (root, dir) => {
    const relative = path.relative(root, dir);
    return Boolean(relative) && !relative.startsWith('..') && !path.isAbsolute(relative);
};

// crossbind's Rsbuild plugin, on the api crossbind() hands it. Rsbuild builds with Rspack, on which crossbind's webpack
// plugin builds the page; Rsbuild's own server takes what webpack-dev-server would: in front, the middleware that links
// and serves the glue the boot code asks for, the headers of an isolated page, and a reload after a native source
// changes, which is no module. In an app's session the app opens anew after a native edit instead, which the session
// takes itself.
export default function rsbuildPlugin(api) {
    return {
        name: NAME,
        // Rsbuild asks first whether the plugin is for the build, the dev server or the preview: it is for each.
        apply: () => true,
        setup(rsbuild) {
            // A web environment's: crossbind's module of a header is the page's.
            rsbuild.modifyRspackConfig((config, { appendPlugins, target }) => {
                if (target === 'web') appendPlugins(webpackPlugin(api));
            });
            // A build for one of an app's platforms keeps what builds for the others wrote in the dist folder, so crossbind
            // empties the folder in Rsbuild's place, on the first build as Rsbuild does, unless the project says how
            // Rsbuild does.
            let isEmptiedHere = false;
            rsbuild.onBeforeBuild(({ isFirstCompile, environments }) => {
                if (!isEmptiedHere || !isFirstCompile) return;
                const dirs = new Set(Object.values(environments).map(({ distPath }) => distPath));
                dirs.forEach((dir) => {
                    if (isInside(rsbuild.context.rootPath, dir)) api.app.emptyOutDir(dir);
                });
            });
            rsbuild.modifyRsbuildConfig(async (config, { mergeRsbuildConfig }) => {
                await api.ready();
                // The config here holds Rsbuild's defaults already: the project's own is the original one.
                isEmptiedHere = Boolean(api.app) && rsbuild.getRsbuildConfig('original').output?.cleanDistPath === undefined;
                let serve = null;
                const glue = (req, res, next) => {
                    serve ??= api.serve(api.targets.debug, { isolate: true });
                    serve(req, res, next);
                };
                return mergeRsbuildConfig(config, {
                    ...(isEmptiedHere ? { output: { cleanDistPath: false } } : {}),
                    server: {
                        headers: api.isolationHeaders,
                        setup: ({ action, server }) => {
                            if (action === 'dev') server.middlewares.use(glue);
                        },
                    },
                    ...(api.app ? {} : { dev: { watchFiles: { paths: api.nativeDirs(), type: 'reload-page' } } }),
                });
            });
        },
    };
}
