import { platformFor } from './platforms.js';
import fs from 'node:fs';
import upath from 'upath';
import { targetPathOf } from '../utils/targets.js';
import { readManifest } from '../utils/packageLinks.js';
import { list } from './jobs.js';
import { buildPlatform, publicPlatform, targetOf } from './targets.js';
import { isBuiltByLanguage } from '../utils/packageType.js';

const fields = ['packages', 'prebuilt', 'outDir', 'nativeDir', 'libName', 'programs', 'data', 'libType', 'compileFlags',
    'linkFlags', 'env', 'passEnv', 'threading', 'bundled', 'recipe'];
export const recipeFields = ['source', 'sha256', 'patches', 'edits', 'copyToSource', 'copyToPackage', 'args', 'buildEnv', 'build'];
const changesBuild = [...recipeFields, 'nativeDir', 'version', 'extensions', 'libType'];
export const ask = (field, context) => typeof field === 'function' ? field(context) : field;

function keys(value, allowed, label) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(`crossbind: ${label} needs an object.`);
    for (const key of Object.keys(value)) {
        if (!allowed.includes(key)) throw new Error(`crossbind: unknown ${label} field '${key}'. Choose from ${allowed.join(', ')}.`);
    }
}

export function checkLibrary({ name, library }) {
    keys(library, fields, name + '.library');
    if (library.recipe !== undefined) {
        keys(library.recipe, recipeFields, name + '.library.recipe');
        if (library.nativeDir !== undefined) throw new Error(`crossbind: ${name} has both nativeDir and a recipe. Choose one source.`);
        if (typeof library.recipe.build !== 'function') throw new Error(`crossbind: ${name}'s recipe needs a build function.`);
    }
    if (library.prebuilt !== undefined && typeof library.prebuilt !== 'boolean') throw new Error(`crossbind: ${name}.prebuilt must be a boolean.`);
    if (library.passEnv?.includes?.('*')) throw new Error(`crossbind: ${name}.passEnv cannot pass every variable.`);
}

function absolute(root, key, value) {
    if (value == null) return value;
    const file = item => upath.resolve(root, item);
    switch (key) {
    case 'source': return typeof value === 'string' && !/^https?:\/\//.test(value) ? file(value) : value;
    case 'nativeDir': return Array.isArray(value) ? value.map(file) : file(value);
    case 'patches': return value.map(patch => ({ ...patch, file: file(patch.file) }));
    case 'copyToSource':
    case 'copyToPackage': return Object.fromEntries(Object.entries(value).map(([from, to]) => [file(from), to]));
    default: return value;
    }
}

// A path belongs to the package that wrote it, even when an override extends the original list.
export function overrideLibrary(extension, overrides, project) {
    const { name, root } = extension;
    if (!overrides || !Object.hasOwn(overrides, name)) return extension;
    const changes = overrides[name];
    keys(changes, [...fields.filter(key => key !== 'recipe'), ...recipeFields, 'extensions', 'version'], 'overrides.' + name);
    const library = { ...extension.library };
    if (library.recipe) library.recipe = { ...library.recipe };
    const result = { ...extension, library };
    for (const [key, change] of Object.entries(changes)) {
        const target = recipeFields.includes(key) ? (library.recipe ??= {}) : ['extensions', 'version'].includes(key) ? result : library;
        const own = key === 'version' ? readManifest(root).nativeVersion : target[key];
        if (typeof change !== 'function') target[key] = absolute(project, key, change);
        else if (key === 'build') target[key] = context => change({ ...context, own });
        else target[key] = context => absolute(project, key, change({ ...context, own: absolute(root, key, ask(own, context)) }));
    }
    if (Object.keys(changes).some(key => changesBuild.includes(key))) library.prebuilt = false;
    return result;
}

export function named(values, label) {
    return new Proxy(values, {
        get(object, key) {
            if (typeof key === 'symbol' || Object.hasOwn(object, key)) return object[key];
            throw new Error(`crossbind: ${label} has no ${key}. It has ${Object.keys(object).join(', ') || 'none'}.`);
        },
    });
}

export function libraryConfig(extension, features, platform, dir, defaults) {
    const { name, library, root } = extension;
    const manifest = readManifest(root);
    const version = ask(extension.version, { platform, features }) ?? manifest.nativeVersion;
    const context = { platform, features: named(features, name + ' features'), version };
    const native = ask(library.nativeDir, context);
    // A target callback may need its machine. Resolve it when the target is known.
    const libName = list(typeof library.libName === 'function' ? name : library.libName ?? name);
    const rebuild = library.prebuilt === false || Object.keys(features).some(key => defaults[key] !== features[key]);
    return {
        general: { name, extension: name, alias: { package: manifest.name } },
        paths: { project: dir, output: library.outDir ?? 'dist', ...(native != null && { native: list(native).map(p => upath.resolve(root, p)) }) },
        export: { libName },
        library: { ...library, root, ...context, rebuild },
        build: library.recipe ? {
            getURL: version => [ask(library.recipe.source, { ...context, version })].flat()[0],
            get sha256() {
                const source = ask(library.recipe.source, context);
                return Array.isArray(source) || /^https?:\/\//.test(source) ? ask(library.recipe.sha256, context) : undefined;
            },
            bundled: { [buildPlatform(platform)]: ask(library.bundled, context) },
        } : {},
    };
}

export function programTools(library, context) {
    const programs = ask(library.programs, context) ?? [];
    const groups = Array.isArray(programs) ? programs.map(name => [name, [name]]) : Object.entries(programs);
    for (const [host, names] of groups) {
        if (!Array.isArray(names) || !names.includes(host) || names.some(name => typeof name !== 'string' || !/^[\w+-][\w.+-]*$/.test(name))) {
            throw new Error(`crossbind: invalid programs for ${host}. Include the binary name among its commands.`);
        }
    }
    return Object.fromEntries(groups.flatMap(([host, names]) => names.map(name => [
        name, { kind: name === host ? 'binary' : 'multicall-entry', publish: true },
    ])));
}

// A library publishes its own archive in its outDir. Any other project only links it into its outputs and keeps it in its cache.
export const ownPrebuilt = config => `${config.library ? config.paths.output : config.paths.cache}/prebuilt`;

// Debug builds can consume a release-only library. Use the same tree for its archive, imports and SWIG.
export function prebuiltDir(config, target) {
    const root = config.paths.output + '/prebuilt/';
    const dir = root + (target.path ?? targetPathOf(target));
    if (target.buildType !== 'debug' || !(config.library?.links || config.general?.packageSource)) return dir;
    const release = root + (target.releasePath ?? targetPathOf({ ...target, buildType: 'release' }));
    if (!config.general?.packageSource && fs.existsSync(dir)) return dir;
    return fs.existsSync(release) ? release : dir;
}

export function archiveOf(config, target) {
    const { general: { name }, library } = config;
    const context = { ...targetOf(target, config), features: library.features, version: library.version };
    // A language's own build stages a static archive alone.
    const types = isBuiltByLanguage(config) ? ['static'] : platformFor(config, target).spec.libTypes ?? ['static'];
    const libType = ask(library.libType, context) ?? types[0];
    if (!types.includes(libType)) {
        throw new Error(`crossbind: ${name} cannot link ${libType} on ${context.platform}.`);
    }
    const names = list(ask(library.libName, context) ?? name);
    if (names.some(item => typeof item !== 'string' || !/^[\w.+-]+$/.test(item))) throw new Error(`crossbind: invalid libName for ${name}.`);
    const dir = prebuiltDir(config, target);
    const suffix = libType === 'shared' ? 'so' : 'a';
    const libs = Object.fromEntries(names.map(key => [key, `${dir}/lib/lib${key}.${suffix}`]));
    return { ...context, dir, libType, libs };
}

// A library's own Source build is named after its first archive; any other project's after the project.
export const sourceArchiveName = (config, target) => (config.library && Object.keys(archiveOf(config, target).libs)[0]) || config.general.name;

// The processors a library's package holds files for on the target's platform.
function builtArchs(config, { platform }) {
    const dir = `${config.paths.output}/prebuilt`;
    if (!fs.existsSync(dir)) return [];
    const found = fs.readdirSync(dir).map((name) => name.match(/^(.+)-(?:st|mt)-(?:release|debug)$/)?.[1]).filter((name) => name?.startsWith(`${platform}-`));
    return [...new Set(found.map((name) => name.slice(platform.length + 1)))];
}

export function checkArchive(config, target) {
    const { libs } = archiveOf(config, target);
    for (const file of Object.values(libs)) {
        if (!fs.statSync(file, { throwIfNoEntry: false })?.isFile()) {
            const others = builtArchs(config, target);
            const what = others.length && !others.includes(target.arch)
                ? `has no build for ${target.arch}, only for ${others.join(' and ')}: it is missing ${file}`
                : `is missing ${file}`;
            throw new Error(`crossbind: ${config.general.name} ${what}. Build ${config.package.name} for ${targetPathOf(target)} first.`);
        }
    }
}

export function checkLibraries(config, target, rebuilding = []) {
    for (const dep of [config, ...config.allDependencies]) {
        if (!dep.library || dep.library.platform !== publicPlatform(target.platform)) continue;
        const context = archiveOf(dep, target);
        const threading = ask(dep.library.threading, context);
        if (threading != null && !['st', 'mt'].includes(threading)) throw new Error(`crossbind: invalid threading for ${dep.general.name}.`);
        if (threading === 'mt' && target.runtime === 'st') {
            throw new Error(`crossbind: ${dep.general.name} needs threads. Choose -t mt or a platform with threads.`);
        }
        if (dep !== config && !dep.rebuild && !rebuilding.includes(dep)) checkArchive(dep, target);
    }
}
