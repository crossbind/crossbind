import path from 'node:path';

const NAME = 'crossbind';
const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';
// What a preview's page reads of its platform, as esbuild's define takes it: a dotted name, which the crossbind app sets
// before a page runs.
const PREVIEW_PLATFORM = 'globalThis.__crossbind_device.platform';
// The kinds of file whose module the names the app imports decide: C++'s headers and modules.
const BOUND_BY_IMPORTS = ['header', 'module'];

// An input of a plugin's own namespace, which no file holds; a drive is no namespace.
const NAMESPACED = /^(?![a-z]:[\\/])[\w-]+:/i;

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// What no path matches, in the syntax both esbuild's Go and Bun's JavaScript take: the ending of no language.
const NO_PATH = '[^\\s\\S]';
const endingIn = (extensions) => (extensions.length > 0 ? `\\.(${extensions.map(escaped).join('|')})$` : NO_PATH);

// What the page's output holds: the inputs whose code went into an output, which the metafile names from the working
// directory.
const bundledFiles = (metafile, workingDir) => Object.values(metafile?.outputs ?? {})
    .flatMap((output) => Object.entries(output.inputs))
    .filter(([input, { bytesInOutput }]) => bytesInOutput > 0 && !NAMESPACED.test(input))
    .map(([input]) => path.resolve(workingDir, input));

// crossbind's plugin for esbuild and Bun, on the api crossbind() hands it: Bun's builds take the same setup(build).
export default function esbuildPlugin(api) {
    return {
        name: NAME,
        async setup(build) {
            await api.ready();
            // The web build, which a project without one stops at here.
            const { release } = api.targets;
            const options = build.initialOptions;
            // Where the page loads the glue from: the URL the build's outputs are served at.
            const base = options.publicPath ? options.publicPath.replace(/\/?$/, '/') : '/';
            const outdir = options.outdir ?? (options.outfile ? path.dirname(options.outfile) : null);
            const entries = new Map(api.packageEntries().map(({ name, entry }) => [name, entry]));
            const languages = api.languages();
            const files = languages.flatMap((language) => language.files);
            // A dependency's header (`@crossbind/extension-zlib/zlib.h`) names the package, not a file, as an import of a
            // language's scheme names its store's package; a language's package ships no JS entry, so its name becomes the
            // entry its language gives.
            const schemes = languages.flatMap((language) => language.schemes).map((scheme) => `^${escaped(scheme)}:`);
            const named = new RegExp([...schemes, endingIn(files), ...[...entries.keys()].map((name) => `^${escaped(name)}$`)].join('|'));
            const { app, preview } = api;
            const pageApi = api.pageApi();
            // An app's page reads the platform it is built for, and a page an app shares with its web build that it is
            // built for none, which leaves the code of the others out of the build; a preview's, the device's as it runs.
            // Bun reads its own config's define, not the initial options'. A page's crossbind/app is the app host's, and a
            // preview's the crossbind app's on the device.
            const platform = (preview && PREVIEW_PLATFORM) || (app ? JSON.stringify(app.platform) : pageApi && 'undefined');
            if (platform) {
                options.define = { ...options.define, [PLATFORM]: platform };
                if (build.config) build.config.define = { ...build.config.define, [PLATFORM]: platform };
            }
            // The metafile says what the page's output holds, whose licenses a page that reads them finds beside the glue.
            options.metafile ||= true;
            if (build.config) build.config.metafile ||= true;
            build.onResolve({ filter: /^crossbind\/licenses$/ }, () => ({ path: api.licensesModule({ base }) }));
            if (preview) {
                const previewModule = await preview.moduleFile();
                build.onResolve({ filter: /^crossbind\/app(\/core)?$/ }, () => ({ path: previewModule }));
            } else if (pageApi) build.onResolve({ filter: /^crossbind\/app$/ }, () => ({ path: pageApi }));
            // crossbind.config.js may name where the page's files go; else they go beside the build's.
            const dir = api.dirs.output ?? outdir;
            if (app && !dir) throw new Error('crossbind: an app build puts the page into the app from the folder the build writes it to: give the build an outdir or an outfile.');
            // Bun has no working directory of its own.
            const workingDir = options.absWorkingDir ?? process.cwd();
            async function listLicenses(metafile) {
                const asset = await api.licenses(bundledFiles(metafile, workingDir), { dir });
                if (asset && !dir) throw new Error("crossbind: the page reads its licenses with crossbind/licenses, which the build lists beside crossbind's glue: give the build an outdir or an outfile.");
            }
            // An app build puts each app beside what installs it, whose names, signing keys and installers stop the build
            // here if they cannot be, before the dependencies compile. A dev run of crossbind's own session builds the page
            // alone, and leaves the host, its runtime and the app to the session.
            if (app && !app.isDev) await app.check();
            // Before any build: Bun starts its first build before an async setup settles.
            await api.prepare(release);

            build.onStart(() => api.prepare(release));
            build.onResolve({ filter: named }, ({ path: request }) => {
                // Of a language's files, a header alone names a package.
                const kind = api.kindOf(request);
                if (kind && kind !== 'header') return undefined;
                const file = entries.get(request) ?? api.resolve(request, release);
                return file ? { path: file } : undefined;
            });
            build.onLoad({ filter: new RegExp(endingIn(files)) }, ({ path: file }) => {
                const contents = api.transform(file, release, { base });
                if (contents === null) return undefined;
                // The names the app imports decide what a header binds, so watch mode loads it again after any source
                // edit, and a native source's edit relinks the wasm.
                const watchFiles = [...(BOUND_BY_IMPORTS.includes(api.kindOf(file)) ? api.appSources() : []), ...api.nativeFiles()];
                return { contents, loader: 'js', resolveDir: path.dirname(file), watchFiles };
            });
            build.onEnd(async (result) => {
                if (result.errors?.length || result.success === false) return;
                if (app?.isDev) {
                    await listLicenses(result.metafile);
                    app.served(dir);
                    return;
                }
                // An app build makes the app's host and puts the page, once written, into the app beside it.
                if (app) {
                    await app.build();
                    api.writeOutputs(release, dir);
                    await listLicenses(result.metafile);
                    await app.publish(dir);
                    return;
                }
                await api.link(release);
                if (dir) api.writeOutputs(release, dir);
                await listLicenses(result.metafile);
                // crossbind app preview serves the page, or uploads it, from where the build wrote it.
                if (preview && dir) preview.served(dir);
            });
        },
    };
}
