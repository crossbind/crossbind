import { outputsOf } from '../config/outputs.js';
import { libraryConfig, programTools } from '../config/library.js';
import { targetSpecs } from '../config/settings.js';
import { defaultsOf } from '../config/extension.js';
import { buildPlatform, publicPlatform } from '../config/targets.js';
import fs from 'node:fs';
import semver from 'semver';
import upath from 'upath';
import logger from './logger.js';
import combineDeclarations, { declaredOptions } from './sourceDeclarations.js';
import { featuredGraph } from './libraryFeatures.js';
import { PLATFORMS } from './targets.js';
import {
    familyOf, inWords, isHigher, libraryPackages, linksOf, platformPackage, readManifest,
} from './extensionGraph.js';

// Each library contributes one dependency per platform. Only the project's descriptors declare the graph.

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
function chosenPackages(starts, packages) {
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
        const links = linksOf(dir, packages);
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

// The extension a library brings to build a package in its language, as rust({ crate: '.' }) does.
const isLanguagePackage = (extension) => Boolean(extension?.language?.isPackage?.(extension.options));

// A descriptor declares the edges. Installed package versions select the files for each edge.
function libraryDependencies(libraries, nodes, projectDir, selected, switches) {
    const dependencies = [];
    const placed = new Set();
    for (const platform of selected ? [buildPlatform(selected)] : PLATFORMS) {
        const installed = new Map();
        const entries = libraries.flatMap((library) => {
            const fromDirs = nodes.filter(({ descriptor }) => descriptor.name === library.name)
                .flatMap(({ fromDir, via }) => [installed.get(via), fromDir]);
            const dir = platformPackage(library, platform, [...fromDirs, projectDir])
                ?? (library.library.prebuilt === false && (selected || libraryPackages(library)[platform]) ? library.root : null);
            if (dir) installed.set(library.name, dir);
            return dir ? [{ library, dir }] : [];
        });
        if (entries.length === 0) continue;
        const packages = new Set(libraries.map(library => libraryPackages(library)[platform]));
        const chosen = chosenPackages(entries.map(({ dir }) => dir), packages);
        const tops = entries.map(({ library, dir }) => ({ library, top: chosen.get(readManifest(dir).name) }));
        for (const { library, top } of tops) {
            if (placed.has(top)) continue;
            placed.add(top);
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
        }
    }
    return dependencies;
}

// Match this package to its library descriptor, including a family with platform packages.
export async function ownLibrary(projectDir) {
    if (!fs.existsSync(upath.join(projectDir, 'package.json'))) return null;
    const { name } = readManifest(projectDir);
    const family = await familyOf(projectDir);
    if (family) {
        const platform = !family.descriptor.library?.packages ? undefined : Object.entries(libraryPackages(family.descriptor)).find(([, packageName]) => packageName === name)?.[0];
        return { descriptor: family.descriptor, name, platform };
    }
    return null;
}

const NAMES = {
    wasm: 'WebAssembly', wasi: 'WASI', darwin: 'macOS', linuxmusl: 'Linux (musl)', win32: 'Windows',
};
const named = (platform) => NAMES[platform] ?? platform;

// The platforms each extension of the graph builds: those it names, a library's those its packages are installed for,
// else every one.
function platformSupport(resolved, nodes, projectDir) {
    const available = [...PLATFORMS, ...resolved.filter(item => item.platform).map(item => buildPlatform(item.name))];
    return resolved.flatMap((descriptor) => {
        const reached = nodes.filter((node) => node.descriptor.name === descriptor.name);
        const isInstalled = (platform) => descriptor.library?.prebuilt === false || platformPackage(descriptor, platform, [...reached.map(({ fromDir }) => fromDir), projectDir]);
        const supported = descriptor.platforms?.map(buildPlatform) ?? available;
        const isLibrary = Boolean(descriptor.library);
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
        const excluded = descriptor.library && descriptor.platforms && !descriptor.platforms.includes(publicPlatform(platform));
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
    const self = library?.descriptor;
    const { nodes, resolved, omitted, switches } = await projectExtensions(config, projectDir, platform, self);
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
    const libraries = resolved.filter(descriptor => descriptor.name !== own?.name && descriptor.library);
    const support = platformSupport(resolved.filter(item => item.name !== own?.name), nodes, projectDir);
    if (own?.platforms) support.unshift({ descriptor: own, via: 'this package', platforms: own.platforms.map(buildPlatform) });
    const defaults = own && defaultsOf(own, platform);
    const dependencies = libraryDependencies(libraries, nodes, projectDir, platform, switches);
    for (const item of support) {
        if (!item.isLibrary || !platform) continue;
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
        isLibrary: Boolean(library),
        platforms: support,
    };
}
