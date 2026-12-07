import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import semver from 'semver';
import upath from 'upath';
import logger from './logger.js';
import combineDeclarations, { declaredOptions } from './sourceDeclarations.js';
import { featureBuilds, featuredGraph } from './libraryFeatures.js';
import { PLATFORMS } from './targets.js';
import {
    configFileOf, familyOf, inWords, isHigher, libraryPackages, linksOf, platformPackage, readManifest,
} from './extensionGraph.js';

// The project's extension graph as the rest of crossbind reads a config: each library a dependency config, from its
// platform packages, linking what their package.json files name; every other extension as it is listed.

const GRAPH_KEYS = ['extensions', 'library', 'platforms', 'packages', 'combine', 'features'];
const withoutGraphKeys = (descriptor) => Object.fromEntries(Object.entries(descriptor).filter(([key]) => !GRAPH_KEYS.includes(key)));

// The range a package.json gives a dependency, a workspace: one read as publishing writes it.
function rangeOf(spec, version) {
    const value = String(spec);
    if (!value.startsWith('workspace:')) return value;
    const rest = value.slice('workspace:'.length);
    return ['^', '~'].includes(rest) ? `${rest}${version}` : rest;
}

const builtAgainstLine = ({ by, range }, name, version) => `crossbind: ${by} was built against ${name} ${range}; ${version} is linked, which that range does not take: rebuild ${by}, or install a ${name} it takes.`;

// Every platform package reached from starts, one per package name: the highest version installed, said in a line,
// and where it leaves the range a package linking it was built against, said too.
function chosenPackages(starts) {
    const installed = new Map();
    const builtAgainst = new Map();
    const seen = new Set();
    const queue = [...starts];
    while (queue.length > 0) {
        const dir = queue.shift();
        if (seen.has(dir)) continue;
        seen.add(dir);
        const manifest = readManifest(dir);
        installed.set(manifest.name, [...(installed.get(manifest.name) ?? []), { dir, version: manifest.version }]);
        const links = linksOf(dir);
        links.forEach((link) => {
            const linked = readManifest(link);
            const range = rangeOf(manifest.dependencies[linked.name], linked.version);
            builtAgainst.set(linked.name, [...(builtAgainst.get(linked.name) ?? []), { by: manifest.name, range }]);
        });
        queue.push(...links);
    }
    return new Map([...installed.entries()].map(([name, found]) => {
        const highest = found.reduce((best, next) => (isHigher(next.version, best.version) ? next : best));
        const versions = [...new Set(found.map(({ version }) => version))];
        if (versions.length > 1) logger.info(`crossbind: ${name}: ${inWords(versions)} installed; ${highest.version} linked.`);
        const outside = (builtAgainst.get(name) ?? [])
            .filter(({ range }) => semver.validRange(range) && !semver.satisfies(highest.version, range, { includePrerelease: true }));
        new Set(outside.map((entry) => builtAgainstLine(entry, name, highest.version))).forEach((line) => logger.info(line));
        return [name, highest.dir];
    }));
}

// The extension a package's config lists that makes it its language's, as rust({ crate: '.' }) does.
const isLanguagePackage = (extension) => Boolean(extension?.language?.isPackage?.(extension.options));

// A platform package's config as a dependency: what it links from its package.json; what its own config lists, for its
// own build, left out, but for the language that builds it.
async function configOf(dir, chosen, memo) {
    const own = chosen.get(readManifest(dir).name) ?? dir;
    if (memo.has(own)) return memo.get(own);
    const { dependencies, extensions, ...config } = (await import(pathToFileURL(configFileOf(own)).href)).default;
    const links = [];
    for (const link of linksOf(own)) links.push(await configOf(link, chosen, memo));
    const family = await familyOf(own);
    const general = family ? { ...config.general, extension: family.descriptor.name } : config.general;
    const builtBy = Array.isArray(extensions) ? extensions.filter(isLanguagePackage) : [];
    const filled = { ...config, general, dependencies: links, ...(builtBy.length > 0 ? { extensions: builtBy } : {}) };
    memo.set(own, filled);
    return filled;
}

function closureOf(dirs, chosen) {
    const all = new Set();
    const queue = dirs.flatMap((dir) => linksOf(dir));
    while (queue.length > 0) {
        const next = chosen.get(readManifest(queue.shift()).name);
        if (next && !all.has(next)) {
            all.add(next);
            queue.push(...linksOf(next));
        }
    }
    return all;
}

// The libraries' platform packages, platform by platform, as dependency configs. One crossbind.config.js lists stays a
// dependency of the project's own, in its order; one another extension brought is one unless another library links it.
async function libraryDependencies(libraries, nodes, listedNames, projectDir) {
    const dependencies = [];
    const placed = new Set();
    for (const platform of PLATFORMS) {
        const entries = libraries.flatMap((library) => {
            const fromDirs = nodes.filter(({ descriptor }) => descriptor.name === library.name).map(({ fromDir }) => fromDir);
            const dir = platformPackage(library, platform, [...fromDirs, projectDir]);
            return dir ? [{ library, dir }] : [];
        });
        if (entries.length === 0) continue;
        const chosen = chosenPackages(entries.map(({ dir }) => dir));
        const tops = entries.map(({ library, dir }) => ({ library, top: chosen.get(readManifest(dir).name) }));
        const linked = closureOf([...new Set(tops.map(({ top }) => top))], chosen);
        const memo = new Map();
        for (const { library, top } of tops) {
            if (placed.has(top) || (linked.has(top) && !listedNames.has(library.name))) continue;
            placed.add(top);
            dependencies.push(await configOf(top, chosen, memo));
        }
    }
    return dependencies;
}

const RECIPES = ['crossbind.build.js', 'crossbind.build.mjs', 'crossbind.build.cjs'];
export const hasRecipe = (dir) => RECIPES.some((file) => fs.existsSync(upath.join(dir, file)));

// The library build the project is: a package of a library, and for which platform, as its descriptor names the
// project's package, or a project that builds one from its own recipe.
async function ownLibrary(projectDir) {
    if (!fs.existsSync(upath.join(projectDir, 'package.json'))) return null;
    const { name } = readManifest(projectDir);
    const family = await familyOf(projectDir);
    if (family) {
        const platform = Object.entries(libraryPackages(family.descriptor)).find(([, packageName]) => packageName === name)?.[0];
        return { descriptor: family.descriptor, name, platform };
    }
    return hasRecipe(projectDir) ? { descriptor: null, name, platform: null } : null;
}

async function ownLinks(projectDir) {
    const chosen = chosenPackages(linksOf(projectDir));
    const memo = new Map();
    const links = [];
    for (const link of linksOf(projectDir)) links.push(await configOf(link, chosen, memo));
    return links;
}

const NAMES = {
    wasm: 'WebAssembly', wasi: 'WASI', darwin: 'macOS', linuxmusl: 'Linux (musl)', win32: 'Windows',
};
const named = (platform) => NAMES[platform] ?? platform;

// The platforms each extension of the graph builds: those it names, a library's those its packages are installed for,
// else every one. A library reached through links alone is left to the package linking it, whose manifest names it.
function platformSupport(resolved, nodes, projectDir) {
    return resolved.flatMap((descriptor) => {
        const reached = nodes.filter((node) => node.descriptor.name === descriptor.name);
        if (descriptor.library && reached.every(({ isLink }) => isLink)) return [];
        const isInstalled = (platform) => platformPackage(descriptor, platform, [...reached.map(({ fromDir }) => fromDir), projectDir]);
        const isLibrary = Boolean(descriptor.library) && !descriptor.platforms;
        const platforms = descriptor.platforms ?? (isLibrary ? PLATFORMS.filter(isInstalled) : PLATFORMS);
        return [{ descriptor, via: reached[0]?.via ?? 'crossbind.config.js', platforms, isLibrary }];
    });
}

// A platform -p names that an extension of the graph builds none of stops the build, naming it, who brought it and the
// way out; a plain build asks for none of them.
export function assertPlatforms(asked, support = []) {
    for (const platform of asked) {
        const missing = support.find(({ platforms }) => !platforms.includes(platform));
        if (!missing) continue;
        const { descriptor, via, isLibrary } = missing;
        const way = isLibrary
            ? `Install ${libraryPackages(descriptor)[platform]} (crossbind add installs a library's packages for the project's platforms), or leave out -p ${platform}`
            : `Leave out -p ${platform}${via === 'this package' ? '' : `, or ${descriptor.name}`}`;
        throw new Error(`crossbind: -p ${platform}: ${descriptor.name} builds no ${named(platform)} (${isLibrary ? 'no package for it installed; ' : ''}from ${via}). ${way}.`);
    }
}

export default async function projectGraph(config, projectDir) {
    const { nodes, resolved, changed } = await featuredGraph(config.extensions ?? [], projectDir, config.overrides);
    const extensions = resolved.filter((descriptor) => !descriptor.library).map(withoutGraphKeys);
    const declared = combineDeclarations(nodes, resolved);
    const library = await ownLibrary(projectDir);
    if (library) {
        const listed = nodes.find(({ isRoot, descriptor }) => isRoot && descriptor.library);
        if (listed) {
            const packages = libraryPackages(listed.descriptor);
            const named = packages[library.platform] ?? inWords(Object.values(packages)).replace(/ and ([^ ]+)$/, ' or $1');
            throw new Error(`crossbind: crossbind.config.js lists the library ${listed.descriptor.name}, which ${library.name}, a library's build, links by its package.json: name ${named} in its dependencies instead.`);
        }
        const own = library.descriptor
            ? [{ descriptor: library.descriptor, via: 'this package', platforms: library.descriptor.platforms ?? PLATFORMS, isLibrary: false }]
            : [];
        return {
            extensions,
            declared,
            options: declaredOptions(nodes),
            dependencies: await ownLinks(projectDir),
            featureBuilds: {},
            isLibrary: true,
            platforms: [...own, ...platformSupport(resolved, nodes, projectDir)],
        };
    }
    const rootable = new Set(nodes.filter(({ descriptor, isLink }) => descriptor.library && !isLink).map(({ descriptor }) => descriptor.name));
    const libraries = resolved.filter((descriptor) => descriptor.library && rootable.has(descriptor.name));
    const listedNames = new Set((config.extensions ?? []).map(({ name }) => name));
    return {
        extensions,
        declared,
        options: declaredOptions(nodes),
        dependencies: await libraryDependencies(libraries, nodes, listedNames, projectDir),
        featureBuilds: featureBuilds(changed, nodes, declared),
        isLibrary: false,
        platforms: platformSupport(resolved, nodes, projectDir),
    };
}
