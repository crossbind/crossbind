import path from 'node:path';

const NAME = 'crossbind';
const PLATFORM = 'process.env.CROSSBIND_APP_PLATFORM';
// What a preview's page reads of its platform, as esbuild's define takes it: a dotted name, which the crossbind app sets
// before a page runs.
const PREVIEW_PLATFORM = 'globalThis.__crossbind_device.platform';
// What the plugin turns into a module, beside a language's files.
const LOADED = ['header', 'module'];

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const endingIn = (extensions) => `\\.(${extensions.map(escaped).join('|')})$`;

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
            const { header, module } = api.ext;
            const languages = api.languages();
            // A dependency's header (`@crossbind/port-zlib/zlib.h`) names the package, not a file, as an import of a
            // language's scheme names its store's package; a language's package ships no JS entry, so its name becomes the
            // entry its language gives.
            const schemes = languages.flatMap((language) => language.schemes).map((scheme) => `^${escaped(scheme)}:`);
            const named = new RegExp([...schemes, endingIn(header), ...[...entries.keys()].map((name) => `^${escaped(name)}$`)].join('|'));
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
            if (preview) {
                const previewModule = await preview.moduleFile();
                build.onResolve({ filter: /^crossbind\/app(\/core)?$/ }, () => ({ path: previewModule }));
            } else if (pageApi) build.onResolve({ filter: /^crossbind\/app$/ }, () => ({ path: pageApi }));
            // crossbind.config.js may name where the page's files go; else they go beside the build's.
            const dir = api.dirs.output ?? outdir;
            if (app && !dir) throw new Error('crossbind: an app build puts the page into the app from the folder the build writes it to: give the build an outdir or an outfile.');
            // An app build puts each app beside what installs it, whose names, signing keys and installers stop the build
            // here if they cannot be, before the dependencies compile. A dev run of crossbind's own session builds the page
            // alone, and leaves the host, its runtime and the app to the session.
            if (app && !app.isDev) await app.check();
            // Before any build: Bun starts its first build before an async setup settles.
            await api.prepare(release);

            build.onStart(() => api.prepare(release));
            build.onResolve({ filter: named }, ({ path: request }) => {
                const file = entries.get(request) ?? api.resolve(request, release);
                return file ? { path: file } : undefined;
            });
            build.onLoad({ filter: new RegExp(endingIn([...header, ...module, ...languages.flatMap((language) => language.files)])) }, ({ path: file }) => {
                const language = api.languageOf(file);
                if (!language && !LOADED.includes(api.kindOf(file))) return undefined;
                const contents = api.transform(file, release, { base });
                if (contents === null) return undefined;
                // The names the app imports decide what a header binds, so watch mode loads it again after any source
                // edit, and a native source's edit relinks the wasm.
                const watchFiles = [...(language ? [] : api.appSources()), ...api.nativeFiles()];
                return { contents, loader: 'js', resolveDir: path.dirname(file), watchFiles };
            });
            build.onEnd(async (result) => {
                if (result.errors?.length || result.success === false) return;
                if (app?.isDev) {
                    app.served(dir);
                    return;
                }
                // An app build makes the app's host and puts the page, once written, into the app beside it.
                if (app) {
                    await app.build();
                    api.writeOutputs(release, dir);
                    await app.publish(dir);
                    return;
                }
                await api.link(release);
                if (dir) api.writeOutputs(release, dir);
                // crossbind app preview serves the page, or uploads it, from where the build wrote it.
                if (preview && dir) preview.served(dir);
            });
        },
    };
}
