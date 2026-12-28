// Preload hooks for the native imports one crossbind build bound. A header, a
// cargo: import or a package's header resolves to a module that
// re-exports its names from the runtime entry, which initNative() fills. Copied into dist by the build.
import { realpathSync } from 'node:fs';
import * as nodeModule from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const isBare = (specifier) => !/^(\.{1,2}\/|\/|[A-Za-z]:[\\/]|file:)/.test(specifier);

function notBound(what, parentURL, cause) {
    const from = parentURL ? `, imported from ${parentURL},` : '';
    const dev = globalThis.Bun || globalThis.Deno ? '' : ', or start Node with --import crossbind/node/dev to build whenever one is added';
    return new Error(`crossbind: ${what}${from} is not bound by the last crossbind build. Build again after adding a native import${dev}. The build cannot discover a specifier computed at run time.`, { cause });
}

const exportOf = (name) => (typeof name === 'string' ? name : `${name.wire} as ${name.local}`);
const proxyOf = (entry, names) => `export { ${['initNative', 'AllSymbols', ...names.map(exportOf)].join(', ')} } from ${JSON.stringify(entry)};\n`;

// Bun preloads a plugin before resolving the app. Re-export the entry's live
// bindings as JS modules so imports see the values initNative assigns later.
function registerBun(entry, byFile, bySpecifier, isNative, schemes) {
    const load = (file) => {
        const names = byFile.get(file);
        if (!names) throw notBound(file);
        return { loader: 'js', contents: proxyOf(entry, names) };
    };
    const namespace = 'crossbind-native';
    globalThis.Bun.plugin({
        name: namespace,
        setup(build) {
            if (typeof build.module !== 'function') {
                throw new Error('crossbind: native imports need Bun.plugin with virtual module support. Import the generated runtime entry directly or upgrade Bun.');
            }
            for (const [specifier, url] of bySpecifier) {
                build.module(specifier, () => load(fileURLToPath(url)));
            }
            // Bun resolves exact virtual modules first. An unmatched scheme is
            // passed to the plugin without its prefix.
            for (const scheme of schemes) {
                build.onResolve({ namespace: scheme, filter: /.*/ }, (args) => {
                    throw notBound(`${scheme}:${args.path}`, args.importer);
                });
            }
            build.onResolve({ filter: isNative }, ({ path: specifier, importer }) => {
                if (isBare(specifier)) throw notBound(specifier, importer);
                // A moved app need not ship its native sources. Only look up
                // the real path for a possible symlink when the name differs.
                let file = path.resolve(path.dirname(importer), specifier);
                if (!byFile.has(file)) {
                    try { file = realpathSync(file); } catch (cause) { throw notBound(file, importer, cause); }
                    if (!byFile.has(file)) throw notBound(file, importer);
                }
                return { namespace, path: file };
            });
            build.onLoad({ namespace, filter: /.*/ }, ({ path: file }) => load(file));
        },
    });
}

// Another hook may still serve it; Node's own resolver hands an unknown scheme on unresolved.
function resolveUnbound(specifier, context, nextResolve, scheme) {
    let resolved;
    try {
        resolved = nextResolve(specifier, context);
    } catch (error) {
        throw notBound(specifier, context.parentURL, error);
    }
    if (scheme.test(resolved.url)) throw notBound(specifier, context.parentURL);
    return resolved;
}

// `natives` lists each bound file, relative to the entry, with the bare specifiers that name it and the names it
// exports, a name the entry exports under another as { local, wire }. `schemes` are those an import names a store
// by, none where the project lists no source or language of one.
export default function registerNativeImports(entry, { extensions, schemes = [], natives }) {
    const entryUrl = new URL(entry).href;
    const dir = path.dirname(fileURLToPath(entryUrl));
    const isNative = new RegExp(`\\.(${extensions.join('|')})$`);
    const scheme = schemes.length > 0 ? new RegExp(`^(${schemes.join('|')}):`) : /(?!)/;
    const byFile = new Map();
    const bySpecifier = new Map();
    natives.forEach(({ file, specifiers, names }) => {
        const absolute = path.resolve(dir, file);
        byFile.set(absolute, names);
        specifiers.forEach((specifier) => bySpecifier.set(specifier, pathToFileURL(absolute).href));
    });

    if (typeof nodeModule.registerHooks !== 'function') {
        if (typeof globalThis.Bun?.plugin === 'function') return registerBun(entryUrl, byFile, bySpecifier, isNative, schemes);
        throw new Error('crossbind: native imports require node:module.registerHooks or Bun.plugin. Import the generated runtime entry directly on this runtime.');
    }
    nodeModule.registerHooks({
        resolve(specifier, context, nextResolve) {
            const url = bySpecifier.get(specifier);
            if (url) return { url, format: 'module', shortCircuit: true };
            if (isBare(specifier) && (scheme.test(specifier) || isNative.test(specifier))) return resolveUnbound(specifier, context, nextResolve, scheme);
            return nextResolve(specifier, context);
        },
        load(url, context, nextLoad) {
            if (!url.startsWith('file:')) return nextLoad(url, context);
            const file = fileURLToPath(url);
            const names = byFile.get(file);
            if (names) return { format: 'module', source: proxyOf(entryUrl, names), shortCircuit: true };
            if (isNative.test(file)) throw notBound(file);
            return nextLoad(url, context);
        },
    });
}
