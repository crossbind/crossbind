import fs from 'node:fs';
import upath from 'upath';
import { buildPlatform } from '../config/platformNames.js';
import { platformSpec } from '../config/platforms.js';
import { getContentHash } from '../utils/hash.js';
import { findNativeImportsIn, nativeSpecifierTest } from '../utils/nativeImports.js';
import { readManifest } from '../utils/packageLinks.js';
import { importSchemesOf } from '../utils/packageSources.js';
import { nativeSourceDirs } from '../utils/nativeSourceStamp.js';

// What systems, installs and builds leave in a folder. Cargo and other tools mark a folder of their own with this file.
const LEFT_BEHIND = ['.DS_Store', 'Thumbs.db', 'node_modules', '.git', '.crossbind'];
const CACHE_MARK = 'CACHEDIR.TAG';
// What a page is made of, which a native folder may hold beside its sources.
const PAGE_SOURCE = /\.(?:[cm]?[jt]sx?|vue|svelte|html|astro|mdx?|css|scss|sass|less)$/;
const NATIVE_SOURCE = /\.(?:c|cc|cpp|cxx|h|hh|hpp|hxx|inc|inl|ipp|tpp|def|m|mm|swift|modulemap|java|kt|rs)$/;

const real = (file) => upath.normalize(fs.realpathSync(file));
const isInside = (file, dir) => file === dir || file.startsWith(`${dir}/`);

// A text file counts alike with either line end, as a checkout on Windows may change them.
function digestOf(file) {
    const bytes = fs.readFileSync(file);
    return getContentHash(bytes.includes(0) ? bytes : bytes.toString('latin1').replaceAll('\r\n', '\n'));
}

// The files under a folder by their paths in it, or a file by its name, each with its content's hash.
export function contentOf(root, { skipped = [], counts = () => true } = {}) {
    if (!fs.existsSync(root)) return [[upath.basename(root), null]];
    if (fs.statSync(root).isFile()) return [[upath.basename(root), digestOf(root)]];
    const left = skipped.filter((dir) => dir && fs.existsSync(dir)).map(real);
    const read = (dir, folder, above) => {
        const here = real(dir);
        const names = fs.readdirSync(dir);
        // A link may lead to a folder that holds it.
        if (above.includes(here) || (folder && left.includes(here)) || names.includes(CACHE_MARK)) return [];
        return names.filter((name) => !LEFT_BEHIND.includes(name)).sort().flatMap((name) => {
            const file = upath.join(dir, name);
            const stat = fs.statSync(file, { throwIfNoEntry: false });
            if (stat?.isDirectory()) return read(file, `${folder}${name}/`, [...above, here]);
            return stat?.isFile() && counts(name) ? [[folder + name, digestOf(file)]] : [];
        });
    };
    return read(root, '', []);
}

// A package from a registry is what its version says. One that is a folder of the project's own is what it holds.
export function packageCode(root, options) {
    const { name, version, nativeVersion } = readManifest(root);
    const said = [name, version, nativeVersion ?? null];
    return real(root).includes('/node_modules/') ? said : [...said, contentOf(root, options)];
}

// The code of an extension, whose folder may be the project's own: of that one its native files alone.
export function extensionCode(root, { project, skipped = [] }) {
    const holdsProject = isInside(real(project), real(root));
    if (!holdsProject && fs.existsSync(upath.join(root, 'package.json'))) return packageCode(root, { skipped });
    return contentOf(root, { skipped, counts: (name) => NATIVE_SOURCE.test(name) });
}

// JSON of a value, the same whatever the order of its keys and wherever the project lies.
export function canonical(value, folders = []) {
    const known = folders.flatMap((dir) => (dir && fs.existsSync(dir) ? [upath.normalize(dir), real(dir)] : [])).sort((a, b) => b.length - a.length);
    const place = (text) => known.reduce((said, dir) => said.replaceAll(dir, '.'), text);
    return JSON.stringify(value, (key, item) => {
        if (typeof item === 'string') return place(item);
        if (typeof item === 'function') return String(item);
        if (item === null || typeof item !== 'object' || Array.isArray(item)) return item;
        return Object.fromEntries(Object.entries(item).sort(([a], [b]) => (a < b ? -1 : 1)).map(([name, inner]) => [place(name), inner]));
    });
}

// The native files the page's sources import from outside the project's native folders. The host binds those of the folders
// anyway, and one of a package only where a source names it.
function importsOf(config, nativeDirs) {
    const { project, output } = config.paths;
    const found = findNativeImportsIn(project, nativeSpecifierTest(importSchemesOf(config)), output).flatMap(({ importer, specifier }) => {
        if (!specifier.startsWith('.')) return [specifier];
        const file = upath.join(upath.dirname(upath.normalize(importer)), specifier);
        return nativeDirs.some((dir) => isInside(file, dir)) ? [] : [upath.relative(project, file)];
    });
    return [...new Set(found)].sort();
}

// What the project compiles and links into its app on one platform, for every machine and build of it: by names, versions
// and content, so that two checkouts of one commit give the same.
export function nativeInputs(config, platform) {
    const { project, base, cache, build, output, cli } = config.paths;
    const skipped = [cache, build, output];
    const name = buildPlatform(platform);
    const { spec, extension } = platformSpec(config, { platform: name });
    const nativeDirs = nativeSourceDirs(config).map((dir) => upath.resolve(project, dir));
    const targets = config.targets.filter((target) => target.platform === name && target.buildType === 'release')
        .map((target) => ({ path: target.path, output: target.output, target })).sort((a, b) => (`${a.path}/${a.output}` < `${b.path}/${b.output}` ? -1 : 1));
    const settingsOf = (owner) => targets.map(({ path, output: made, target }) => [path, made ?? null, owner.forTarget?.(target) ?? {}]);
    const own = settingsOf(config);
    const data = [...new Set(own.flatMap(([, , { data: files = {} }]) => Object.keys(files)))].sort();
    const cmake = config.paths.cmake && !isInside(upath.normalize(config.paths.cmake), upath.normalize(cli)) ? [config.paths.cmake] : [];
    const locks = Object.keys(config.packages ?? {}).sort().map((source) => upath.join(project, `${source}.lock`)).filter((file) => fs.existsSync(file));
    const folders = [project, base];
    const facts = {
        crossbind: [readManifest(upath.dirname(cli)).version, real(cli).includes('/node_modules/') ? null : contentOf(cli)],
        platform: [name, spec.machines, spec.image ?? null, extension.options ?? null],
        sources: nativeDirs.map((dir) => [dir, fs.existsSync(dir) ? contentOf(dir, { skipped, counts: (file) => !PAGE_SOURCE.test(file) }) : []]),
        cmake: cmake.map((file) => contentOf(file)),
        settings: own,
        data: data.map((file) => [file, contentOf(upath.resolve(project, file), { skipped })]),
        packages: config.packages ?? {},
        locks: locks.map((file) => contentOf(file)),
        imports: importsOf(config, nativeDirs),
        libraries: config.allDependencies.filter(({ general }) => !general.packageSource).map((library) => [
            packageCode(library.paths.project, { skipped: [...skipped, project, library.paths.output, library.paths.build, library.paths.cache] }),
            settingsOf(library),
        ]),
        languages: config.extensions.filter(({ language }) => language).map((one) => [one.name, one.options ?? null, extensionCode(one.root, { project, skipped })]),
    };
    return canonical(facts, [...config.allDependencies.map(({ paths }) => paths.project), ...folders]);
}
