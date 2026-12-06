import fs from 'node:fs';
import state from '../state/index.js';
import { languageOfFile, languageOfPackage, languageOfScheme } from '../utils/languages.js';
import { schemeOf, unlistedScheme } from '../utils/nativeImports.js';
import { roleOf } from '../utils/languageRoles.js';
import { sourceOfImport, resolveSourceHeader } from '../utils/packageSourceImport.js';
import refreshPackageSources from '../state/refreshPackageSources.js';
import isSourceCmakePackage from '../utils/isSourceCmakePackage.js';

const LAYOUT = { header: 'include', module: 'swig', source: '' };

let extRegexCache = { key: null, header: null, module: null };
function getExtRegex() {
    const { header, module } = state.config.ext;
    const key = `${header.join(',')}|${module.join(',')}`;
    if (extRegexCache.key !== key) {
        extRegexCache = {
            key,
            header: new RegExp(`\\.(${header.join('|')})$`),
            module: new RegExp(`\\.(${module.join('|')})$`),
        };
    }
    return extRegexCache;
}

const existsCache = new Map();
function existsCached(p) {
    if (existsCache.has(p)) return existsCache.get(p);
    const result = fs.existsSync(p);
    existsCache.set(p, result);
    return result;
}

function getAlias(pkg) {
    const a = pkg.general.alias;
    if (!a) return null;
    if (typeof a !== 'object' || !a.package) {
        throw new Error(
            `Invalid alias for package "${pkg.package.name}": expected { package, lib? }.`,
        );
    }
    return {
        package: a.package,
        lib: a.lib ?? a.package.replace(/[^a-zA-Z0-9]/g, ''),
    };
}

function getMatchingPackages(source) {
    const matches = [];
    for (const pkg of state.config.allDependencies) {
        const alias = getAlias(pkg);
        const prefixes = [pkg.package.name];
        if (alias) prefixes.push(alias.package);

        for (const prefix of prefixes) {
            if (source === prefix || source.startsWith(`${prefix}/`)) {
                matches.push({
                    pkg,
                    alias,
                    relativePath: source.slice(prefix.length + 1),
                });
                break;
            }
        }
    }
    return matches;
}

function isNativeFile(source) {
    const ext = getExtRegex();
    return ext.header.test(source) || ext.module.test(source) || Boolean(languageOfFile(source));
}

function getLayoutSubdir(source) {
    const ext = getExtRegex();
    if (ext.header.test(source)) return LAYOUT.header;
    if (ext.module.test(source)) return LAYOUT.module;
    return LAYOUT.source;
}

function getFolderCandidates(pkg, alias) {
    const candidates = [];
    if (alias) candidates.push(alias.lib);
    candidates.push(pkg.general.name, pkg.package.name, '');
    return [...new Set(candidates)];
}

export default function getDependFilePath(source, target) {
    // A language's scheme, as cargo:<crate>[/<module>...] (the node:/npm: convention for a non-npm store), resolves to
    // what the language makes of it, a file the transformer turns into the JS proxy module, and never falls through to
    // npm.
    const language = languageOfScheme(source);
    if (language) {
        const file = roleOf(language).resolve(source, { config: state.config });
        existsCache.set(file, true);
        return file;
    }

    // `<source>:<package>/<header>`, as conan:zlib/zlib.h, names a header of a declared package of a package
    // source, staged per target like a port's prebuilt; from there the header takes the same path as any other.
    const packageSource = sourceOfImport(state.config, source);
    if (packageSource) {
        refreshPackageSources(state.config);
        return resolveSourceHeader(state.config, packageSource.name, source, target ?? state.targets.find((t) => t.platform === 'wasm'));
    }

    // A native file by a scheme no extension takes, as conan: where conan is not listed, stops; a JS module's, as
    // virtual:, is the tool's.
    const scheme = schemeOf(source);
    if (scheme && isNativeFile(source)) throw unlistedScheme(source, scheme);

    const matches = getMatchingPackages(source);
    if (matches.length === 0) return null;

    const subdir = getLayoutSubdir(source);
    const tried = [];

    for (const { pkg, alias, relativePath } of matches) {
        // A language's package's bare import resolves to its entry, as a Rust crate's root source; the bundler
        // transformer then turns it into the generated JS proxy module, a header's analog.
        if (languageOfPackage(pkg) && relativePath === '') {
            const entry = languageOfPackage(pkg).entry(pkg);
            if (existsCached(entry)) return entry;
        }
        const prebuiltRoot = `${pkg.paths.output}/prebuilt/${target.path}`;
        // Skip packages that don't produce artifacts for this target — multiple
        // packages may share the same alias (one per platform), so this filters
        // out the wrong-platform matches without needing explicit metadata.
        if (!existsCached(prebuiltRoot)) {
            tried.push(prebuiltRoot);
            continue;
        }

        const baseDir = subdir ? `${prebuiltRoot}/${subdir}` : prebuiltRoot;
        for (const candidate of getFolderCandidates(pkg, alias)) {
            const fullPath = candidate
                ? `${baseDir}/${candidate}/${relativePath}`
                : `${baseDir}/${relativePath}`;
            tried.push(fullPath);
            if (existsCached(fullPath)) return fullPath;
        }
    }

    const matchNames = matches.map((m) => m.pkg.package.name).join(', ');
    if (matches.every(({ pkg }) => pkg.export?.type === 'source' || isSourceCmakePackage(pkg))) {
        throw new Error(`crossbind: ${matchNames} ships its sources, so "${source}" is for C++: include it in the app's native code and call that from JavaScript.`);
    }
    throw new Error(
        `Could not resolve "${source}" in package(s) [${matchNames}] for target "${target.path}". Tried:\n`
        + tried.map((t) => `  - ${t}`).join('\n'),
    );
}
