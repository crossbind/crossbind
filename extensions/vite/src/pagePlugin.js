import fs from 'node:fs';
import path from 'node:path';
import rollupPlugin from '@crossbind/extension-rollup/page-plugin';

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// crossbind's Vite plugin, on the api crossbind() hands it: Rollup's, and the dev server, which serves the glue.
export default function vitePlugin(api) {
    const rollup = rollupPlugin(api);
    let isServe = false;
    let base = '/';
    const isolate = (req, res, next) => {
        Object.entries(api.isolationHeaders).forEach(([name, value]) => res.setHeader(name, value));
        next();
    };

    return {
        ...rollup,
        name: 'vite-plugin-crossbind',
        // A public header lives in the platform archive, outside the base package's JavaScript exports.
        resolveId: { order: 'pre', handler: rollup.resolveId },
        // The call that chose this plugin: it runs as Vite serves and as it builds.
        apply: () => true,
        // An alias comes before Vite's own resolving, and its dependency optimizer would bundle the package that is
        // replaced. What crossbind writes itself, as a report of a build tool's, reloads no page.
        async config({ root = '.', build = {} }) {
            await api.ready();
            const { page, dirs } = api;
            const own = path.resolve(root, build.outDir ?? 'dist');
            const outDir = page.into(own);
            return {
                define: { 'process.env.CROSSBIND_PLATFORM': page.platform },
                resolve: { alias: Object.entries(page.replaced).map(([name, replacement]) => ({ find: new RegExp(`^${escaped(name)}$`), replacement })) },
                optimizeDeps: { exclude: Object.keys(page.replaced) },
                server: { watch: { ignored: [dirs.cache, dirs.build, dirs.artifacts].filter(dir => dir && dir !== dirs.project).map(dir => `${dir}/**`) } },
                build: outDir === own ? {} : { outDir, emptyOutDir: true },
            };
        },
        configResolved(config) {
            rollup.configResolved(config);
            isServe = config.command === 'serve';
            base = config.base;
            if (isServe) config.server.fs.allow.push(api.dirs.build);
        },
        async load(source) {
            if (!isServe || source !== '/crossbind.js') return null;
            // Each request for the glue loads it again (see the middleware), and parallel pages share the link in
            // flight instead of each linking over the same outputs.
            const { debug } = api.targets;
            await api.link(debug, { prepare: true });
            return fs.readFileSync(api.outputs(debug).find(({ name }) => name === 'crossbind.js').path, 'utf8');
        },
        configureServer(server) {
            api.page.served(base);
            server.middlewares.use(isolate);
            server.middlewares.use((req, res, next) => {
                // The app asks under its base, which vite strips only after this middleware.
                const url = req.url.startsWith(base) ? `/${req.url.slice(base.length)}` : req.url;
                if (url === '/crossbind.js') {
                    // The glue depends on the bridge set, which grows as .h imports are transformed; vite would
                    // otherwise serve the cached load() result forever. Invalidate so the load hook re-runs - cheap
                    // when nothing changed, and it heals a request that raced ahead of the transforms.
                    const mod = server.moduleGraph.getModuleById('/crossbind.js');
                    if (mod) server.moduleGraph.invalidateModule(mod);
                } else {
                    const output = api.outputs(api.targets.debug).find(({ name }) => url === `/${name}`);
                    if (output) req.url = `${base}@fs/${output.path}`;
                }
                next();
            });
        },
        configurePreviewServer: (server) => { server.middlewares.use(isolate); },
        async handleHotUpdate({ file, server }) {
            const change = await api.changed(file);
            if (!change) return undefined;
            if (change.isOutside) return [];
            change.headers?.flatMap((header) => [...(server.moduleGraph.getModulesByFile(header) ?? [])])
                .forEach((mod) => server.moduleGraph.invalidateModule(mod));
            server.ws.send({ type: 'full-reload' });
            return change.headers ? [] : undefined;
        },
    };
}
