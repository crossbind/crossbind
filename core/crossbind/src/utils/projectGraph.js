import { outputsOf } from '../config/outputs.js';
import { libraryConfig, programTools } from '../config/library.js';
import { targetSpecs } from '../config/settings.js';
import { current, defaultsOf } from '../config/extension.js';
import { buildPlatform, publicPlatform } from '../config/targets.js';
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
export const withoutGraphKeys = (descriptor) => Object.fromEntries(Object.entries(descriptor).filter(([key]) => !GRAPH_KEYS.includes(key)));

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
async function libraryDependencies(libraries, nodes, listedNames, projectDir, selected, switches) {
    const dependencies = [];
    const placed = new Set();
    for (const platform of PLATFORMS) {
        const installed = new Map();
        const entries = libraries.flatMap((library) => {
            // A legacy preview looks across installed packages for a missing web build.
            if (selected && current(library) && platform !== buildPlatform(selected)) return [];
            const fromDirs = nodes.filter(({ descriptor }) => descriptor.name === library.name)
                .flatMap(({ fromDir, via }) => [installed.get(via), fromDir]);
            const dir = platformPackage(library, platform, [...fromDirs, projectDir])
                ?? (current(library) && library.library.prebuilt === false ? library.root : null);
            if (dir) installed.set(library.name, dir);
            return dir ? [{ library, dir }] : [];
        });
        if (entries.length === 0) continue;
        const chosen = chosenPackages(entries.map(({ dir }) => dir));
        const tops = entries.map(({ library, dir }) => ({ library, top: chosen.get(readManifest(dir).name) }));
        const linked = closureOf([...new Set(tops.map(({ top }) => top))], chosen);
        const memo = new Map();
        for (const { library, top } of tops) {
            if (placed.has(top) || (!current(library) && linked.has(top) && !listedNames.has(library.name))) continue;
            placed.add(top);
            if (current(library)) {
                const key = publicPlatform(platform);
                const defaults = defaultsOf(library, key);
                const config = libraryConfig(library, switches.get(library.name) ?? defaults, key, top, defaults);
                const brought = nodes.filter(node => node.via === library.name).map(node => node.descriptor);
                // A language can build several libraries, each with its own package options.
                config.extensions = brought.filter(isLanguagePackage);
                config.library.links = brought.filter(d => d.library).map(d => d.name);
                config.library.packageLinks = brought.flatMap(d => Object.keys(d.packages ?? {}).map(pkg => `${d.name}:${pkg}`));
                config.targetSpecs = targetSpecs(config.library, { library: true, platform });
                dependencies.push(config);
            } else dependencies.push(await configOf(top, chosen, memo));
        }
    }
    return dependencies;
}

const RECIPES = ['crossbind.build.js', 'crossbind.build.mjs', 'crossbind.build.cjs'];
export const hasRecipe = (dir) => RECIPES.some((file) => fs.existsSync(upath.join(dir, file)));

// The library build the project is: a package of a library, and for which platform, as its descriptor names the
// project's package, or a project that builds one from its own recipe.
export async function ownLibrary(projectDir) {
    if (!fs.existsSync(upath.join(projectDir, 'package.json'))) return null;
    const { name } = readManifest(projectDir);
    const family = await familyOf(projectDir);
    if (family) {
        const platform = current(family.descriptor) && !family.descriptor.library?.packages ? undefined : Object.entries(libraryPackages(family.descriptor)).find(([, packageName]) => packageName === name)?.[0];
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
    const available = [...PLATFORMS, ...resolved.filter(item => item.platform).map(item => buildPlatform(item.name))];
    return resolved.flatMap((descriptor) => {
        const reached = nodes.filter((node) => node.descriptor.name === descriptor.name);
        if (descriptor.library && reached.every(({ isLink }) => isLink)) return [];
        const isInstalled = (platform) => descriptor.library?.prebuilt === false || platformPackage(descriptor, platform, [...reached.map(({ fromDir }) => fromDir), projectDir]);
        const supported = (current(descriptor) ? descriptor.platforms?.map(buildPlatform) : descriptor.platforms) ?? available;
        const isLibrary = Boolean(descriptor.library) && (current(descriptor) || !descriptor.platforms);
        const platforms = isLibrary ? supported.filter(isInstalled) : supported;
        return [{ descriptor, direct: reached.some(node => node.isRoot), via: reached[0]?.via ?? 'crossbind.config.js', platforms, isLibrary }];
    });
}

// A platform -p names that an extension of the graph builds none of stops the build, naming it, who brought it and the
// way out; a plain build asks for none of them.
export function assertPlatforms(asked, support = [], source) {
    for (const platform of asked) {
        const missing = support.find(({ platforms }) => !platforms.includes(platform));
        if (!missing) continue;
        const { descriptor, via, isLibrary } = missing;
        const excluded = descriptor.library && current(descriptor) && descriptor.platforms && !descriptor.platforms.includes(publicPlatform(platform));
        const missingPackage = isLibrary && !excluded && descriptor.library.prebuilt !== false;
        const pkg = missingPackage && libraryPackages(descriptor)[platform];
        const name = source ? publicPlatform(platform) : platform;
        const request = `${source ?? '-p'} ${name}`;
        const setting = source && source !== '-p';
        const omit = setting ? `remove ${name} from ${source}` : `leave out ${request}`;
        const alternative = setting ? `leave out ${descriptor.name}` : descriptor.name;
        const reason = excluded ? `its platforms list includes only ${inWords(descriptor.platforms)}; ` : missingPackage ? 'no package for it installed; ' : '';
        const way = pkg
            ? `Install ${pkg} (crossbind add installs a library's packages for the project's platforms), or ${omit}`
            : `${omit[0].toUpperCase()}${omit.slice(1)}${via === 'this package' ? '' : `, or ${alternative}`}`;
        throw new Error(`crossbind: ${request}: ${descriptor.name} builds no ${named(platform)} (${reason}from ${via}). ${way}.`);
    }
}

export function projectExtensions(config, projectDir, platform, own) {
    const listed = config.extensions ?? [];
    const roots = own ? [...listed, own] : listed;
    return featuredGraph(roots, projectDir, config.overrides, { platform, without: config.without });
}

export default async function projectGraph(config, projectDir, platform, family, output) {
    const library = family === undefined ? await ownLibrary(projectDir) : family;
    const self = current(library?.descriptor) ? library.descriptor : null;
    const { nodes, resolved, changed, omitted, switches } = await projectExtensions(config, projectDir, platform, self);
    // The command packages build their library with its tools enabled, from the very same recipe.
    const producer = !self && config.extensions?.length === 1 && [output].flat().some(name => outputsOf(resolved).get(name)?.some(spec => spec.programs))
        && resolved.find(item => item.name === config.extensions[0].name && item.library?.programs);
    const tools = producer && programTools(producer.library, { platform, features: switches.get(producer.name) });
    const own = tools && Object.keys(tools).length ? producer : self;
    const extensions = resolved.filter((descriptor) => !descriptor.library).map(descriptor => {
        const extension = withoutGraphKeys(descriptor);
        // A library brings its language to the consumer, but only its own crate is a language package.
        if (isLanguagePackage(extension) && !nodes.some(node => node.descriptor.name === extension.name && (node.isRoot || node.via === own?.name))) {
            delete extension.options;
        }
        return extension;
    });
    const declared = combineDeclarations(nodes, resolved);
    if (library && !own && !platform) {
        const direct = nodes.find(({ isRoot, descriptor }) => isRoot && descriptor.library);
        if (direct) {
            const packages = libraryPackages(direct.descriptor);
            const named = packages[library.platform] ?? inWords(Object.values(packages)).replace(/ and ([^ ]+)$/, ' or $1');
            throw new Error(`crossbind: crossbind.config.js lists the library ${direct.descriptor.name}, which ${library.name}, a library's build, links by its package.json: name ${named} in its dependencies instead.`);
        }
        const support = library.descriptor
            ? [{ descriptor: library.descriptor, via: 'this package', platforms: library.descriptor.platforms ?? PLATFORMS, isLibrary: false }]
            : [];
        return {
            extensions,
            declared,
            options: declaredOptions(nodes),
            dependencies: await ownLinks(projectDir),
            featureBuilds: {},
            isLibrary: true,
            platforms: [...support, ...platformSupport(resolved, nodes, projectDir)],
        };
    }
    const rootable = new Set(nodes.filter(({ descriptor, isLink }) => descriptor.library && !isLink).map(({ descriptor }) => descriptor.name));
    const libraries = resolved.filter((descriptor) => descriptor.name !== own?.name && descriptor.library && rootable.has(descriptor.name));
    const listedNames = new Set((config.extensions ?? []).map(({ name }) => name));
    const support = platformSupport(resolved.filter(item => item.name !== own?.name), nodes, projectDir);
    if (own?.platforms) support.unshift({ descriptor: own, via: 'this package', platforms: own.platforms.map(buildPlatform) });
    const defaults = own && defaultsOf(own, platform);
    const dependencies = await libraryDependencies(libraries, nodes, listedNames, projectDir, platform, switches);
    for (const item of support) {
        if (!current(item.descriptor) || !item.isLibrary || !platform) continue;
        const found = dependencies.find(dep => dep.general.extension === item.descriptor.name);
        if (found && (!item.descriptor.platforms || item.descriptor.platforms.includes(platform))) item.platforms = [...new Set([...item.platforms, buildPlatform(platform)])];
    }
    const root = own && libraryConfig(own, switches.get(own.name) ?? defaults, platform, projectDir, defaults);
    return {
        own: root,
        extensions,
        omitted,
        declared,
        options: declaredOptions(nodes),
        dependencies,
        featureBuilds: featureBuilds(changed, nodes, declared),
        isLibrary: Boolean(library),
        platforms: support,
    };
}
