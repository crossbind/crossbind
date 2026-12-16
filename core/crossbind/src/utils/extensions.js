import { marked } from '../config/extension.js';
import fs from 'node:fs';
import path from 'node:path';
import { NAME, checkedIntegration, checkedPackageSource } from './extensionSteps.js';
import { isUnderBase } from './replaceBasePathForDocker.js';
import { printable } from './printableText.js';
import checkedLanguage from './checkedLanguage.js';

export { checkedPackageSource } from './extensionSteps.js';

const isObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
// The deepest the host reads a JSON value nested, MAX_DEPTH in its extension.cpp.
const MAX_JSON_DEPTH = 64;
// A value JSON writes as it is, which the extension's native code reads back the same: no deeper than the host reads,
// its strings and keys without a lone surrogate, which the host would read as U+FFFD.
export const isJsonValue = (value, depth = 0) => depth <= MAX_JSON_DEPTH && (value === null || typeof value === 'boolean'
    || (typeof value === 'string' && value.isWellFormed())
    || (typeof value === 'number' && Number.isFinite(value))
    || (Array.isArray(value) && value.every((item) => isJsonValue(item, depth + 1)))
    || (isObject(value) && [Object.prototype, null].includes(Object.getPrototypeOf(value))
        && Object.entries(value).every(([key, item]) => key.isWellFormed() && isJsonValue(item, depth + 1))));

// What an extension that hosts apps gives: a function that loads its role, which crossbind asks once its state has.
function checkedHost(extension, where) {
    if (typeof extension.host !== 'function') throw new Error(`crossbind: ${where}'s host is no function, which loads the role of the extension that hosts apps.`);
    return extension.host.bind(extension);
}

// What an extension says of the machine and the project, which crossbind doctor shows under its name.
function checkedDoctor(extension, where) {
    if (typeof extension.doctor !== 'function') throw new Error(`crossbind: ${where}'s doctor is no function, which takes an api and gives the lines crossbind doctor shows.`);
    return extension.doctor.bind(extension);
}

export function checkedExtension(extension, root, where) {
    if (!isObject(extension) || typeof extension.name !== 'string' || !NAME.test(extension.name)) {
        throw new Error(`crossbind: ${where} has no name of lowercase letters and digits, which dashes may join.`);
    }
    const roles = {
        ...(extension.packageSource === undefined ? {} : {
            packageSource: checkedPackageSource(extension.packageSource, `${where}'s packageSource`, extension.name),
        }),
        ...(extension.integration === undefined ? {} : { integration: checkedIntegration(extension.integration, `${where}'s integration`) }),
        ...(extension.doctor === undefined ? {} : { doctor: checkedDoctor(extension, where) }),
        ...(extension.host === undefined ? {} : { host: checkedHost(extension, where) }),
    };
    if (extension.options === undefined) return { name: extension.name, root, ...roles };
    if (!isJsonValue(extension.options)) {
        throw new Error(`crossbind: ${where}'s options are no JSON value the host reads as it is: plain objects, arrays, strings, finite numbers, booleans and null alone, 64 levels deep at most, without a lone surrogate.`);
    }
    return { name: extension.name, root, options: extension.options, ...roles };
}

export const EXTENSION_CONTRACT = 13;

// A package can support several contracts. This build requires the current one.
export function checkedContract(extension, where, update) {
    const { contract } = extension;
    if (contract === undefined) {
        throw new Error(`crossbind: ${where} names no contract, the version of crossbind's extension contract it is written for, as contract: ${EXTENSION_CONTRACT} is for this crossbind: ${update}.`);
    }
    const versions = Array.isArray(contract) ? contract : [contract];
    if (versions.length === 0 || versions.some((version) => !Number.isInteger(version) || version < 1) || new Set(versions).size !== versions.length) {
        throw new Error(`crossbind: ${where}'s contract ${JSON.stringify(contract)} is no version of crossbind's extension contract, as ${EXTENSION_CONTRACT} or [${EXTENSION_CONTRACT}, ${EXTENSION_CONTRACT + 1}] is.`);
    }
    const named = versions.join(' and ');
    if (versions.includes(EXTENSION_CONTRACT)) return;
    if (versions.every((version) => version > EXTENSION_CONTRACT)) {
        throw new Error(`crossbind: ${where} is written for crossbind's extension contract ${named}, newer than this crossbind's ${EXTENSION_CONTRACT}: update crossbind.`);
    }
    throw new Error(`crossbind: ${where} is written for crossbind's extension contract ${named}, older than this crossbind's ${EXTENSION_CONTRACT}: ${update}.`);
}

// Page functions and events are a different namespace from platforms and outputs.
const KEPT_NAMES = new Set(['app', 'events', 'windows', 'crossbind']);
const isKeptName = (name) => KEPT_NAMES.has(name) || name.startsWith('page-');

// The extension package a listed extension's folder is in, under the project's base, which its package.json names as
// one: its folder and its manifest.
export function extensionPackage(root, base) {
    for (let dir = root; isUnderBase(dir, base); dir = path.dirname(dir)) {
        const file = path.join(dir, 'package.json');
        if (fs.existsSync(file)) {
            try {
                const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
                return marked(manifest) ? { dir, manifest } : null;
            } catch {
                return null;
            }
        }
        if (path.dirname(dir) === dir) return null;
    }
    return null;
}

// What an extension of crossbind's build once hooked into, which no build runs.
const OLD_HOOKS = ['loadConfig', 'buildWasm', 'createLib'];
const LISTED_KEYS = ['name', 'contract', 'root', 'options', 'packageSource', 'integration', 'doctor', 'language', 'host'];

const CHANNEL_KEYS = ['platform', 'outputs', 'adapters', 'runner', 'packager', 'publisher', 'commands', 'keys', 'opens', 'gives', 'settings'];

// An installed extension can live outside the project, including in a workspace's shared node_modules.
export function listedExtension(extension, where, base) {
    if (!isObject(extension)) throw new Error(`crossbind: ${where} is no extension, as a package's main export gives one.`);
    const hooks = Object.keys(extension).filter((key) => OLD_HOOKS.includes(key));
    if (hooks.length > 0) {
        throw new Error(`crossbind: ${where} has the hooks ${hooks.join(', ')}, which crossbind no longer runs: set build flags with compileFlags in crossbind.config.js.`);
    }
    const { root } = extension;
    const isFolder = typeof root === 'string' && path.isAbsolute(root) && fs.existsSync(root) && fs.statSync(root).isDirectory();
    // An extension of another contract may hold what this crossbind knows nothing of, so the contract comes first.
    const owner = isFolder ? extensionPackage(root, base)?.manifest.name ?? extensionPackage(root, root)?.manifest.name : null;
    checkedContract(extension, where, `update ${owner ?? 'it'} to a version written for this crossbind`);
    const channels = CHANNEL_KEYS;
    const allowed = [...new Set([...LISTED_KEYS, ...channels])];
    const unknown = Object.keys(extension).find(key => !allowed.includes(key));
    if (unknown) throw new Error(`crossbind: ${where} takes ${allowed.join(', ')}; ${unknown} is none of them.`);
    if (!isFolder) throw new Error(`crossbind: ${where} has no root, the absolute path of the folder its files are in.`);
    const fields = Object.entries(extension);
    const checked = checkedExtension(extension, root, where);
    Object.assign(checked, Object.fromEntries(fields.filter(([key]) => channels.includes(key))));
    // crossbind's own package of a name it keeps is listed to be set, as pageNavigation({ load }).
    const provider = (checked.platform || checked.outputs) && !checked.gives?.['app:part'];
    if (!provider && isKeptName(checked.name) && owner !== `@crossbind/extension-${checked.name}`) throw new Error(`crossbind: ${where} is named ${checked.name}, which crossbind keeps for itself: name it as its package, as acme-${checked.name}.`);
    return extension.language === undefined ? checked : { ...checked, language: checkedLanguage(extension.language, where, checked.name) };
}

const OWN_PACKAGE = /^@crossbind\/extension-(.+)$/;

// The names of the extension packages among a package's dependencies: the host's, or crossbind's own.
export const ownPackages = (appHostRoot) => Object.keys(JSON.parse(fs.readFileSync(path.join(appHostRoot, 'package.json'), 'utf8')).dependencies ?? {})
    .filter((name) => OWN_PACKAGE.test(name)).sort();

export function withoutNamed(extensions, { without = [] } = {}) {
    return extensions.filter(({ name }) => !without.includes(name));
}

// A failure of an extension's step: crossbind's own message as it is, else one that names the extension and the step,
// without the control characters a file or a tool's output it quotes may hold.
export const stepFailure = (name, which, error) => (error instanceof Error && error.message.startsWith('crossbind:') ? error
    : new Error(`crossbind: ${name}'s ${which} failed: ${printable(error instanceof Error ? error.message : String(error))}`, { cause: error }));

// Add the extension and step to failures of package source hooks.
export async function extensionStep(name, which, run) {
    try {
        return await run();
    } catch (error) {
        throw stepFailure(name, which, error);
    }
}

// A listed package source supersedes the built-in of the same name.
export function withListed(own, listed) {
    const kept = own.map((extension) => listed.find(({ name }) => name === extension.name) ?? extension);
    return [...kept, ...listed.filter((extension) => !kept.includes(extension))];
}
