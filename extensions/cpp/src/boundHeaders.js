import { librarySettings, projectSettings } from './settings.js';

// Headers of dependencies that a build binds whole (cpp({ bindings: { headers } })), the way an app's
// `import * as x from '<pkg>/<header>'` would: a package that ships prebuilt bindings has no app
// importing them. An entry is a header path, or a package name standing for every header the package's
// cpp({ publicHeaders }) lists.

const isName = (entry) => typeof entry === 'string' && entry.length > 0;

function publicHeadersOf(packageName, config) {
    const publicHeaders = (d) => librarySettings(d, config).publicHeaders ?? [];
    const owner = config.allDependencies.find((d) => [d.package?.name, d.general?.alias?.package].includes(packageName) && publicHeaders(d).length);
    if (!owner) {
        throw new Error(`crossbind: cpp's bindings.headers names ${packageName}, but no dependency of that name gives cpp publicHeaders.`);
    }
    return publicHeaders(owner).map((header) => `${packageName}/${header}`);
}

export function boundHeaderSpecifiers(config) {
    const { bindings, ext } = projectSettings(config);
    const entries = bindings.headers ?? [];
    if (!Array.isArray(entries) || !entries.every(isName)) {
        throw new Error("crossbind: cpp's bindings.headers must list header paths or package names.");
    }
    const isHeader = new RegExp(`\\.(${ext.header.join('|')})$`);
    return [...new Set(entries.flatMap((entry) => (isHeader.test(entry) ? [entry] : publicHeadersOf(entry, config))))];
}

function resolveOrNull(resolve, specifier, target) {
    try {
        return resolve(specifier, target);
    } catch {
        return null;
    }
}

// A desktop build has no target that every platform package covers, so each header resolves under
// the first target whose dependency ships it.
export function resolveBoundHeaders(specifiers, targets, resolve) {
    return specifiers.map((specifier) => {
        const target = targets.find((t) => resolveOrNull(resolve, specifier, t));
        if (!target) {
            throw new Error(`crossbind: cpp's bindings.headers: no dependency ships ${specifier} for ${targets.map((t) => t.path).join(', ')}.`);
        }
        return { specifier, file: resolve(specifier, target), target };
    });
}

const OBJECT_LIKE_RENAME = /^\s*#\s*define\s+([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*$/gm;
const localOf = (name) => (typeof name === 'string' ? name : name.local);

// A header that renames a bound function with an object-like macro (GNU libiconv binds libiconv_open as iconv_open)
// is called by the macro's name, so the entry exports that name too.
export function headerAliases(headerText, names) {
    const bound = new Set(names.map(localOf));
    return [...headerText.matchAll(OBJECT_LIKE_RENAME)]
        .filter(([, local, wire]) => bound.has(wire) && !bound.has(local))
        .map(([, local, wire]) => ({ local, wire }));
}
