import fs from 'node:fs';
import p from 'node:path';

const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';
const PLATFORM_READ = /\bprocess\.env\.CROSSBIND_APP_PLATFORM\b/g;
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
    // The page's build: wasm for a browser, or in an app build the app's host. A project without one stops at it.
    let release = null;
    const ready = async () => {
        if (!release) {
            await api.ready();
            release = api.targets.release;
        }
        return release;
    };
    // Vite gives the base it serves the app from; plain Rollup has none.
    let base = '/';
    // What the names of the files Vite's assets came from are relative to.
    let root = process.cwd();
    let isServe = false;
    // Vite defines what a page reads of its platform, and plain Rollup, which calls no configResolved, nothing.
    let isVite = false;
    let platform;

    function emitOutputs(context) {
        api.outputs(release).forEach(({ name, path, optional }) => {
            if (optional && !fs.existsSync(path)) return;
            context.emitFile({ type: 'asset', source: fs.readFileSync(path), fileName: name });
        });
    }

    // An app's page reads the platform it is built for, and a page an app shares with its web build that it is built for
    // none, which leaves the code of the others out of the build: under plain Rollup the expression becomes its value.
    function platformRead(code) {
        if (isVite || !code.includes(PLATFORM)) return null;
        // A preview's page reads the device's as it runs.
        platform ??= api.preview?.platform ?? (api.app ? JSON.stringify(api.app.platform) : (api.pageApi() && 'undefined') || null);
        return platform ? { code: code.replace(PLATFORM_READ, platform), map: null } : null;
    }

    // A page that reads its licenses with crossbind/licenses finds them beside the glue, which goes where the page does.
    async function emitLicenses(context, bundle) {
        const asset = await api.licenses(bundledFiles(bundle, root));
        if (asset) context.emitFile({ type: 'asset', ...asset });
    }

    return {
        name: 'rollup-plugin-crossbind',
        configResolved(config) {
            isVite = true;
            base = config.base;
            root = config.root;
            isServe = config.command === 'serve';
        },
        async resolveId(source) {
            if (source === '/crossbind.js') {
                return { id: source, external: true };
            }
            await ready();
            // A preview's page takes crossbind/app from the crossbind app on the device; Vite's takes it first itself.
            if (api.preview && (source === 'crossbind/app' || source === 'crossbind/app/core')) return api.preview.moduleFile();
            if (source === 'crossbind/app') {
                const pageApi = api.pageApi();
                if (pageApi) return pageApi;
            }
            if (source === 'crossbind/licenses') return api.licensesModule({ base });
            return api.resolve(source, release);
        },
        async transform(code, path) {
            await ready();
            const module = api.transform(path, release, { base });
            if (module === null) return platformRead(code);
            // The names the app imports decide what a header binds, so watch mode transforms it again after any source edit.
            // Vite's dev server rebinds them itself: there, Vite would take the sources for imports of the header and, the
            // page importing the header, update nothing after an edit to the page.
            if (!isServe && BOUND_BY_IMPORTS.includes(api.kindOf(path))) api.appSources().forEach((file) => this.addWatchFile(file));
            return module;
        },
        async buildStart() {
            await ready();
            // writeBundle puts each app beside what installs it, whose names, signing keys and installers stop the build
            // here if they cannot be, before the dependencies compile. A dev run of crossbind's own session builds the page
            // alone, and leaves the host, its runtime and the app to the session.
            if (api.app && !isServe && !api.app.isDev) await api.app.check();
            await api.prepare(release);
            api.nativeFiles().forEach((file) => this.addWatchFile(file));
        },
        async generateBundle(_, bundle) {
            await ready();
            if (api.app?.isDev) {
                await emitLicenses(this, bundle);
                return;
            }
            if (api.app) await api.app.build();
            else await api.link(release);
            emitOutputs(this);
            await emitLicenses(this, bundle);
        },
        async writeBundle(outputOptions) {
            await ready();
            const outDir = () => outputOptions.dir ?? p.dirname(outputOptions.file);
            // crossbind app preview serves the page, or uploads it, from where the build wrote it.
            if (api.preview && !isVite) api.preview.served(outDir());
            if (!api.app) return;
            const dir = outDir();
            if (api.app.isDev) api.app.served(dir);
            else await api.app.publish(dir);
        },
    };
}
