import { archiveOf } from './library.js';
import fs from 'node:fs';
import upath from 'upath';
import loadJson from '../utils/loadJson.js';
import { checkProject, list } from './jobs.js';
import { targetOf } from './targets.js';

const shared = ['extensions', 'without', 'dts', 'overrides'];
const legacy = ['paths', 'general', 'target', 'targetSpecs', 'export', 'ext', 'build', 'functions', 'licenses', 'bin', 'excludedDependencies'];
const text = (value) => typeof value === 'string' && value.trim() !== '';
const strings = (value) => Array.isArray(value) && value.every(text);
const names = (value) => strings(value) && value.length > 0;
const oneOrMore = (value) => names(list(value));
const object = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
const mapping = (value) => object(value) && Object.values(value).every((item) => typeof item === 'string');
const perTarget = { compileFlags: strings, linkFlags: strings, env: value => mapping(value) && Object.keys(value).every(key => /^[A-Za-z_][A-Za-z0-9_]*$/.test(key)), data: mapping, passEnv: value => strings(value) && value.every(key => /^(?:[A-Za-z_][A-Za-z0-9_]*\*?|\*)$/.test(key)) };
const settings = {
    name: (value) => text(value) && !/[/\\\0]/.test(value) && !['.', '..'].includes(value), output: oneOrMore, platforms: names, stores: names, arch: oneOrMore, threading: oneOrMore,
    extensions: Array.isArray, without: strings, overrides: object, nativeDir: oneOrMore, outDir: text,
    page: oneOrMore, ...perTarget, dts: (value) => ['sync', 'promise'].includes(value), sourceTag: text,
};

function check(key, value, validate) {
    if (!validate(value)) {
        const help = key === 'platforms' ? " Use a list, for example platforms: ['wasm']." : '';
        throw new Error(`crossbind: invalid ${key} in crossbind.config.js.${help}`);
    }
    return value;
}

// Keep the old projects readable until their configs and extensions move together.
export function isFlat(config) {
    const keys = Object.keys(config);
    const old = keys.find((key) => legacy.includes(key));
    const flat = keys.find((key) => !shared.includes(key) && Object.hasOwn(settings, key));
    if (old && flat) throw new Error(`crossbind: ${flat} and ${old} belong to different config formats. Use one format throughout crossbind.config.js.`);
    return !old;
}

export function validate(config, options) {
    for (const [key, value] of Object.entries(config)) {
        if (!Object.hasOwn(settings, key)) {
            throw new Error(`crossbind: unknown setting '${key}' in crossbind.config.js. Choose from ${Object.keys(settings).join(', ')}.`);
        }
        if (typeof value === 'function' && (key === 'extensions' || key === 'arch' || Object.hasOwn(perTarget, key))) continue;
        check(key, value, settings[key]);
    }
    if (!options?.deferSelection) checkProject(config, options);
}

export function workspace(project) {
    for (let dir = project; ; dir = upath.dirname(dir)) {
        if (fs.existsSync(upath.join(dir, 'pnpm-workspace.yaml')) || loadJson(upath.join(dir, 'package.json'))?.workspaces) return dir;
        if (dir === upath.dirname(dir)) return project;
    }
}

export function settingsFor(config, target, { library = false } = {}) {
    const archive = { ...target };
    delete archive.output;
    const result = {};
    for (const [key, validateValue] of Object.entries(perTarget)) {
        const field = config[key];
        const value = typeof field === 'function' ? field(key === 'compileFlags' ? archive : target) : field;
        if (value != null) result[key] = check(key, value, validateValue);
    }
    if (library) {
        if (result.passEnv?.includes('*')) throw new Error("crossbind: only a project's passEnv can include '*'.");
        for (const key of ['libName', 'libType']) {
            const value = typeof config[key] === 'function' ? config[key](target) : config[key];
            if (value != null) result[key] = check(key, value, key === 'libName' ? value => strings(list(value)) : (item) => ['static', 'shared'].includes(item));
        }
    }
    return result;
}

export function targetSpecs(config, options) {
    const cache = new Map();
    return [{ platform: options?.platform, specs(target) {
        const key = [target.platform, target.arch, target.runtime, target.buildType, target.runtimeEnv].join('/');
        if (!cache.has(key)) {
            const { compileFlags, linkFlags, ...specs } = settingsFor(config, options?.owner ? archiveOf(options.owner, target) : targetOf(target, options?.project), options);
            if (compileFlags) specs.cmake = { compileOptions: compileFlags };
            const flags = { wasm: 'emccFlags', wasi: 'wasiFlags' }[target.platform] ?? 'addonFlags';
            if (linkFlags) specs.binary = { [flags]: linkFlags };
            cache.set(key, specs);
        }
        return cache.get(key);
    } }];
}

export function translate(config, project, platform, libraryName) {
    const { name, extensions = [], nativeDir, outDir = 'dist', sourceTag, without, overrides, dts } = config;
    const manifest = loadJson(upath.join(project, 'package.json'));
    const listed = typeof extensions === 'function' ? extensions({ platform }) ?? [] : extensions;
    return {
        general: { name: name ?? libraryName ?? manifest?.name?.split('/').pop() },
        paths: { project, base: workspace(project), output: outDir, native: nativeDir && list(nativeDir) },
        extensions: check('extensions', listed, Array.isArray),
        licenses: { sourceTag }, without, overrides, dts,
        targetSpecs: targetSpecs(config, { project: { extensions: listed } }),
    };
}
