import fs from 'node:fs';
import p from 'node:path';

const PLATFORM_READ = /\bprocess\.env\.CROSSBIND_PLATFORM\b/g;
// The kinds of file whose module the names the app imports decide: C++'s headers and modules.
const BOUND_BY_IMPORTS = ['header', 'module'];
// A script the bundle shook out to nothing puts no code of its package in the page; a stylesheet's code goes into the
// page's CSS, which no chunk renders.
const SCRIPT = /\.[mc]?[jt]sx?(?:[?#]|$)/;

// What the page's output holds: the modules whose code its chunks render, the stylesheets they import, and the files its
// assets came from, as the font a stylesheet's url() takes.
function bundledFiles(bundle, root) {
    return Object.values(bundle).flatMap((output) => (output.type === 'chunk'
        ? Object.entries(output.modules).filter(([id, { renderedLength }]) => renderedLength > 0 || !SCRIPT.test(id)).map(([id]) => id)
        : (output.originalFileNames ?? []).map((name) => p.resolve(root, name))));
}

// crossbind's Rollup plugin, which Vite runs too, on the api crossbind() hands it.
export default function rollupPlugin(api) {
    let release = null;
    const ready = async () => {
        if (!release) {
            await api.ready();
            release = api.targets.release;
        }
        return release;
    };
    // Vite gives the base it serves the page from; plain Rollup has none.
    let base = '/';
    // What the names of the files Vite's assets came from are relative to.
    let root = process.cwd();
    let isServe = false;
    // Vite defines what a page reads of its platform, and plain Rollup, which calls no configResolved, nothing.
    let isVite = false;
    const folderOf = ({ dir, file }) => p.resolve(root, dir ?? p.dirname(file));
    const tellFolders = (outputs) => [outputs ?? []].flat().filter(({ dir, file }) => dir ?? file).forEach((output) => api.page.into(folderOf(output)));

    return {
        name: 'rollup-plugin-crossbind',
        // A config names them before a plugin of the project's empties one, and a script's call before Rollup writes there.
        options({ output }) {
            tellFolders(output);
        },
        outputOptions(output) {
            tellFolders(output);
        },
        configResolved(config) {
            isVite = true;
            base = config.base;
            root = config.root;
            isServe = config.command === 'serve';
        },
        async resolveId(source) {
            if (source === '/crossbind.js') return { id: source, external: true };
            await ready();
            if (source === 'crossbind/licenses') return api.licensesModule({ base });
            return api.page.replaced[source] ?? api.resolve(source, release);
        },
        async transform(code, path) {
            await ready();
            const module = api.transform(path, release, { base });
            if (module === null) return isVite || !code.includes('process.env.CROSSBIND_PLATFORM') ? null : { code: code.replace(PLATFORM_READ, api.page.platform), map: null };
            // The names the app imports decide what a header binds, so watch mode transforms it again after any source edit.
            // Vite's dev server rebinds them itself: there, Vite would take the sources for imports of the header and, the
            // page importing the header, update nothing after an edit to the page.
            if (!isServe && BOUND_BY_IMPORTS.includes(api.kindOf(path))) api.appSources().forEach((file) => this.addWatchFile(file));
            return module;
        },
        async buildStart() {
            await ready();
            await api.prepare(release);
            api.nativeFiles().forEach((file) => this.addWatchFile(file));
        },
        // The glue goes beside the page, with the list a page that reads its licenses with crossbind/licenses finds there.
        async generateBundle(_, bundle) {
            await ready();
            await api.link(release);
            api.outputs(release).forEach(({ name, path, optional }) => {
                if (optional && !fs.existsSync(path)) return;
                this.emitFile({ type: 'asset', source: fs.readFileSync(path), fileName: name });
            });
            const licenses = await api.licenses(bundledFiles(bundle, root));
            if (licenses) this.emitFile({ type: 'asset', ...licenses });
        },
        async writeBundle(output) {
            await ready();
            api.page.written(folderOf(output));
        },
    };
}
