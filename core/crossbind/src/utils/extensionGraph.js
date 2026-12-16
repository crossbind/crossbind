import { checkLibrary, named, overrideLibrary } from '../config/library.js';
import { current, defaultsOf, extensionEntry, marked, packagesOf } from '../config/extension.js';
import { buildPlatform } from '../config/targets.js';
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
import semver from 'semver';
import upath from 'upath';
import logger from './logger.js';
import { PLATFORMS } from './targets.js';
import { checkedContract, isJsonValue } from './appExtensions.js';
import { linksOf, packageDir, readManifest } from './packageLinks.js';

// The extension graph: from the extensions crossbind.config.js lists, what each brings through its descriptor's
// extensions, and for a library what its platform packages link, as their package.json files say.

export {
    configFileOf, linksOf, packageDir, readManifest,
} from './packageLinks.js';

const loaded = new Map();
async function loadDescriptor(file) {
    if (!loaded.has(file)) loaded.set(file, (await import(pathToFileURL(file).href)).default);
    return loaded.get(file)();
}

const descriptorFileOf = (dir) => {
    const manifest = readManifest(dir);
    const entry = extensionEntry(manifest) ?? manifest.crossbind?.extension;
    return typeof entry === 'string' ? upath.join(dir, entry) : null;
};

// The platform packages a library's descriptor names: one per platform, or one serving every platform.
export function libraryPackages(descriptor) {
    const given = current(descriptor) ? packagesOf(descriptor) : descriptor.library?.package ?? descriptor.library?.platforms;
    if (typeof given === 'string') return Object.fromEntries(PLATFORMS.map(platform => [platform, given]));
    return given ?? {};
}

const isPackageOf = (descriptor, name) => Object.values(libraryPackages(descriptor)).includes(name);

// The library a platform package belongs to, as its descriptor gives it: the package's own, when it serves every
// platform itself, else that of the dependency whose descriptor names it.
export async function familyOf(dir) {
    const { name } = readManifest(dir);
    const candidates = [dir, ...Object.keys(readManifest(dir).dependencies ?? {}).map((dependency) => packageDir(dependency, dir)).filter(Boolean)];
    for (const candidate of candidates) {
        const file = descriptorFileOf(candidate);
        if (!file) continue;
        const descriptor = await loadDescriptor(file);
        if (isPackageOf(descriptor, name)) return { descriptor, dir: candidate };
    }
    return null;
}

// The package a descriptor's folder is in.
function packageOf(descriptor) {
    if (typeof descriptor.root !== 'string') return { name: null, version: null, dir: null };
    for (let dir = upath.normalize(descriptor.root); ; dir = upath.dirname(dir)) {
        if (fs.existsSync(upath.join(dir, 'package.json'))) {
            const { name = null, version = null } = readManifest(dir);
            return { name, version, dir };
        }
        if (upath.dirname(dir) === dir) return { name: null, version: null, dir: null };
    }
}

// A library's platform package for a platform, as the first of fromDirs that installed it has it.
export function platformPackage(descriptor, platform, fromDirs) {
    const name = libraryPackages(descriptor)[platform];
    if (!name) return null;
    for (const dir of fromDirs) {
        const found = dir ? packageDir(name, dir) : null;
        if (found) return found;
    }
    return null;
}

// What a descriptor brings, through a function, so that extensions needing each other can be named before either
// is called again.
function broughtBy(descriptor, platform, switches) {
    if (descriptor.extensions === undefined) return [];
    if (current(descriptor)) {
        const features = { ...defaultsOf(descriptor, platform), ...switches };
        const children = typeof descriptor.extensions === 'function' ? descriptor.extensions({ platform, features: named(features, descriptor.name + " features") }) ?? [] : descriptor.extensions;
        if (!Array.isArray(children)) throw new Error(`crossbind: ${descriptor.name}'s extensions must give a list.`);
        return children;
    }
    if (typeof descriptor.extensions !== 'function') {
        throw new Error(`crossbind: ${descriptor.name}'s extensions is no function returning the extensions it brings, as extensions: () => [zlib()] is.`);
    }
    const brought = descriptor.extensions();
    if (!Array.isArray(brought)) throw new Error(`crossbind: ${descriptor.name}'s extensions returns no list of extensions.`);
    return brought;
}

const noPlatform = (platform) => `${platform}, which is none of the platforms crossbind builds: ${inWords(PLATFORMS)}`;

// The platforms a descriptor builds and the packages its library names, each a platform crossbind builds.
function checkedPlatforms({ library, platforms }, where, known = PLATFORMS) {
    if (platforms !== undefined) {
        if (!Array.isArray(platforms)) throw new Error(`crossbind: ${where}'s platforms is no list of the platforms it builds, as platforms: ['wasm', 'android'] is.`);
        const unknown = platforms.find((platform) => !known.includes(platform));
        if (unknown !== undefined) throw new Error(`crossbind: ${where}'s platforms names ${noPlatform(unknown)}.`);
    }
    if (library === undefined || typeof library?.package === 'string') return;
    const named = library?.platforms;
    const isNamed = named && typeof named === 'object' && Object.keys(named).length > 0 && Object.values(named).every((name) => typeof name === 'string');
    if (!isNamed) {
        throw new Error(`crossbind: ${where}'s library names no package, as library: { package: '@acme/x' } or library: { platforms: { wasm: '@acme/x-wasm' } } does.`);
    }
    const unknown = Object.keys(named).find((platform) => !known.includes(platform));
    if (unknown !== undefined) throw new Error(`crossbind: ${where}'s library names a package for ${noPlatform(unknown)}.`);
}

// What a descriptor declares to its extension, as conan({ zlib: '1.3.2' }) does, and how the extension combines it.
function checkedDeclarations({ packages, combine }, where) {
    const isMap = packages !== null && typeof packages === 'object' && !Array.isArray(packages) && isJsonValue(packages);
    if (packages !== undefined && !isMap) {
        throw new Error(`crossbind: ${where}'s packages is no object of the packages it declares, each with what it asks for, as { zlib: '1.3.2' } is.`);
    }
    if (combine !== undefined && typeof combine !== 'function') {
        throw new Error(`crossbind: ${where}'s combine is no function, which takes a package and its declarations and gives the one to build.`);
    }
}

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const FEATURE_KEYS = ['extensions', 'getBuildParams', 'getOffBuildParams'];

// The features `label` defines, each what it brings and the params it builds with, and the defaults its prebuilt is
// built with, when it may name them.
export function checkedFeatureDefinitions(features, label, { hasDefaults = true } = {}) {
    if (!isObject(features)) throw new Error(`crossbind: ${label} is no object of the features it defines, as { jpeg2000: { getBuildParams } } is.`);
    const { default: defaults, ...defined } = features;
    Object.entries(defined).forEach(([name, feature]) => {
        const isFeature = isObject(feature) && Object.entries(feature).every(([key, value]) => FEATURE_KEYS.includes(key) && typeof value === 'function');
        if (!isFeature) throw new Error(`crossbind: ${label}.${name} is no feature: it takes ${inWords(FEATURE_KEYS)}, each a function.`);
    });
    if (defaults === undefined) return;
    if (!hasDefaults) throw new Error(`crossbind: ${label}.default is the library's own: which features its prebuilt is built with is its to say.`);
    if (!Array.isArray(defaults)) throw new Error(`crossbind: ${label}.default is no list of the features its prebuilt is built with.`);
    const unknown = defaults.find((name) => !Object.hasOwn(defined, name));
    if (unknown !== undefined) throw new Error(`crossbind: ${label}.default names ${unknown}, which it defines no feature of.`);
}

// What a library's call asks of it: the features to turn on, as a list, or on and off, as an object. Another
// extension's options are its own.
function checkedOptions({ options }, where) {
    if (options === undefined) return;
    if (!isObject(options)) throw new Error(`crossbind: ${where} takes an object, as { features: ['jpeg2000'] } is.`);
    const unknown = Object.keys(options).find((key) => key !== 'features');
    if (unknown !== undefined) throw new Error(`crossbind: ${where} takes features, not '${unknown}'.`);
    if (options.features === undefined) return;
    const { features } = options;
    const isList = Array.isArray(features) && features.every((name) => typeof name === 'string');
    const isSwitches = isObject(features) && Object.values(features).every((value) => typeof value === 'boolean');
    if (!isList && !isSwitches) {
        throw new Error(`crossbind: ${where}'s features is no list of the features to turn on, as ['jpeg2000'] is, nor an object of on and off, as { curl: false } is.`);
    }
}

function checkedNode({ descriptor, via, where: listedAs }, known) {
    const where = listedAs ?? `${descriptor?.name ?? 'an extension'}, which ${via} brings`;
    if (descriptor === null || typeof descriptor !== 'object' || typeof descriptor.name !== 'string') {
        throw new Error(`crossbind: ${where} is no extension, as an extension package's crossbind.extension.js gives one.`);
    }
    checkedContract(descriptor, where, 'update it to a version written for this crossbind');
    if (current(descriptor)) {
        if (descriptor.library !== undefined) checkLibrary(descriptor);
        const platforms = Array.isArray(descriptor.platforms) ? descriptor.platforms.map(buildPlatform) : descriptor.platforms;
        checkedPlatforms({ platforms, library: descriptor.library && { platforms: libraryPackages(descriptor) } }, where, known);
    } else checkedPlatforms(descriptor, where);
    checkedDeclarations(descriptor, where);
    if (descriptor.features !== undefined && !descriptor.library) throw new Error(`crossbind: ${where} is no library: it has no features to define.`);
    if (descriptor.features !== undefined && !current(descriptor)) checkedFeatureDefinitions(descriptor.features, `${where}'s features`);
    if (descriptor.library) checkedOptions(descriptor, where);
}

// The graph breadth first from the root's list, one node for each time an extension is reached. A library also
// brings the libraries its platform packages link, as links: linked where the one that links them links them.
export async function walkGraph(listed, projectDir, extra = [], { platform, switches, without = [], omitted, overrides } = {}) {
    const nodes = [];
    const known = [...PLATFORMS, ...listed.filter(item => item?.platform).map(item => buildPlatform(item.name))];
    const walked = new Set();
    const queue = [
        ...listed.map((descriptor, i) => ({
            descriptor, isRoot: true, via: 'crossbind.config.js', where: `extensions[${i}]`, trail: [], fromDir: projectDir,
        })),
        ...extra,
    ];
    while (queue.length > 0) {
        const node = queue.shift();
        if (node.descriptor?.library && current(node.descriptor)) {
            node.descriptor = overrideLibrary(node.descriptor, overrides, projectDir);
        }
        const { descriptor, trail } = node;
        if (platform && without.includes(descriptor?.name)) {
            omitted?.add(descriptor.name);
            continue;
        }
        checkedNode(node, known);
        if (trail.includes(descriptor.name)) {
            throw new Error(`crossbind: the extensions need each other: ${[...trail.slice(trail.indexOf(descriptor.name)), descriptor.name].join(' → ')}.`);
        }
        const pkg = packageOf(descriptor);
        if (current(descriptor) && pkg.dir && pkg.dir !== projectDir && !marked(readManifest(pkg.dir))) {
            throw new Error(`crossbind: ${pkg.name} must list crossbind-extension in the keywords of package.json.`);
        }
        nodes.push({ ...node, pkg });
        const key = `${descriptor.name}|${pkg.name}|${pkg.version}`;
        if (walked.has(key)) continue;
        walked.add(key);
        const next = {
            isRoot: false, via: descriptor.name, where: undefined, trail: [...trail, descriptor.name], fromDir: pkg.dir ?? node.fromDir,
        };
        queue.push(...broughtBy(descriptor, platform, switches?.get(descriptor.name)).map((child) => ({ ...next, descriptor: child })));
        if (descriptor.library && !current(descriptor)) queue.push(...(await linkedNodes(descriptor, [node.fromDir, pkg.dir, projectDir], next)));
    }
    return nodes;
}

async function linkedNodes(descriptor, fromDirs, next) {
    const linked = new Map();
    for (const platform of PLATFORMS) {
        const dir = platformPackage(descriptor, platform, fromDirs);
        for (const link of dir ? linksOf(dir) : []) {
            const family = await familyOf(link);
            if (family && !linked.has(family.dir)) linked.set(family.dir, { ...next, descriptor: family.descriptor, fromDir: dir, isLink: true });
        }
    }
    return [...linked.values()];
}

export const isHigher = (a, b) => Boolean(semver.valid(a) && semver.valid(b) && semver.gt(a, b));

// Items as a sentence names them: a, b and c.
export const inWords = (items) => (items.length < 3 ? items.join(' and ') : `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`);

function chooseOne(name, nodes) {
    const packages = [...new Set(nodes.map(({ pkg }) => pkg.name))];
    if (packages.length > 1) {
        const who = inWords([...new Map(nodes.map((node) => [node.pkg.name, `${node.pkg.name ?? 'a folder'} (from ${node.via})`])).values()]);
        throw new Error(`crossbind: two packages give the extension ${name}: ${who}. List the one to use in crossbind.config.js.`);
    }
    const highest = nodes.reduce((best, node) => (isHigher(node.pkg.version, best.pkg.version) ? node : best));
    const versions = [...new Map(nodes.map((node) => [node.pkg.version, `${node.pkg.version} (from ${node.via})`])).values()];
    if (versions.length > 1) logger.info(`crossbind: ${name}: ${inWords(versions)} asked for; ${highest.pkg.version} used.`);
    return highest;
}

// One extension per name: the root's own listing wins, and listing one name twice stops the build; else the highest
// version of one package, said in a line; two packages under one name that the root chooses between in neither stop it.
export function resolveGraph(nodes) {
    const byName = new Map();
    nodes.forEach((node) => byName.set(node.descriptor.name, [...(byName.get(node.descriptor.name) ?? []), node]));
    return [...byName.entries()].map(([name, named]) => {
        const listed = named.filter(({ isRoot }) => isRoot);
        if (listed.length > 1) throw new Error(`crossbind: "extensions" lists two extensions named ${name}.`);
        return (listed[0] ?? chooseOne(name, named)).descriptor;
    });
}
