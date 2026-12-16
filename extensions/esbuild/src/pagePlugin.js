import path from 'node:path';

const NAME = 'crossbind';
// The kinds of file whose module the names the app imports decide: C++'s headers and modules.
const BOUND_BY_IMPORTS = ['header', 'module'];

// An input of a plugin's own namespace, which no file holds; a drive is no namespace.
const NAMESPACED = /^(?![a-z]:[\\/])[\w-]+:/i;

const escaped = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const exactly = (names) => new RegExp(`^(${names.map(escaped).join('|')})$`);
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
            const options = build.initialOptions;
            // Bun has no working directory of its own.
            const workingDir = options.absWorkingDir ?? process.cwd();
            const dir = options.outdir ?? (options.outfile ? path.dirname(options.outfile) : null);
            // Before any wait: Bun starts its first build before an async setup settles.
            if (dir) api.page.into(path.resolve(workingDir, dir));
            await api.ready();
            // The web build, which a project without one stops at here.
            const { release } = api.targets;
            const { replaced } = api.page;
            // Where the page loads the glue from: the URL the build's outputs are served at.
            const base = options.publicPath ? options.publicPath.replace(/\/?$/, '/') : '/';
            const entries = new Map(api.packageEntries().map(({ name, entry }) => [name, entry]));
            const languages = api.languages();
            const files = languages.flatMap((language) => language.files);
            // A dependency's header (`@crossbind/extension-zlib/zlib.h`) names the package, not a file, as an import of a
            // language's scheme names its store's package; a language's package ships no JS entry, so its name becomes the
            // entry its language gives.
            const schemes = languages.flatMap((language) => language.schemes).map((scheme) => `^${escaped(scheme)}:`);
            const named = new RegExp([...schemes, endingIn(files), ...[...entries.keys()].map((name) => `^${escaped(name)}$`)].join('|'));
            // Bun reads its own config's define, not the initial options'. The metafile says what the page's output holds.
            for (const own of [options, build.config].filter(Boolean)) {
                own.define = { ...own.define, 'process.env.CROSSBIND_PLATFORM': api.page.platform };
                own.metafile ||= true;
            }
            build.onResolve({ filter: /^crossbind\/licenses$/ }, () => ({ path: api.licensesModule({ base }) }));
            if (Object.keys(replaced).length > 0) build.onResolve({ filter: exactly(Object.keys(replaced)) }, ({ path: request }) => ({ path: replaced[request] }));
            // Before any build, as Bun's first.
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
                await api.link(release);
                if (dir) api.writeOutputs(release, dir);
                const licenses = await api.licenses(bundledFiles(result.metafile, workingDir), { dir });
                if (licenses && !dir) throw new Error("crossbind: the page reads its licenses with crossbind/licenses, which the build lists beside crossbind's glue: give the build an outdir or an outfile.");
                if (dir) api.page.written(path.resolve(workingDir, dir));
            });
        },
    };
}
