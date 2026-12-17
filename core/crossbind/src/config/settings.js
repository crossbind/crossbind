import { archiveOf } from './library.js';
import fs from 'node:fs';
import upath from 'upath';
import loadJson from '../utils/loadJson.js';
import { checkProject, list } from './jobs.js';
import { targetOf } from './targets.js';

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

export function listedFor({ extensions = [] }, platform) {
    const listed = typeof extensions === 'function' ? extensions({ platform }) ?? [] : extensions;
    return check('extensions', listed, Array.isArray);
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

export function settingsReader(config, options) {
    const cache = new Map();
    return target => {
        if (options.platform && target.platform !== options.platform) return {};
        const key = [target.platform, target.arch, target.runtime, target.buildType, target.output].join('/');
        if (!cache.has(key)) {
            cache.set(key, settingsFor(config, options.owner ? archiveOf(options.owner, target) : targetOf(target, options.project), options));
        }
        return cache.get(key);
    };
}

// A library building its own package can also set project options.
export function combinedSettings(library, project) {
    return target => {
        const result = { ...library(target) };
        for (const [key, value] of Object.entries(project(target))) {
            if (!result[key]) result[key] = value;
            else if (Array.isArray(value)) result[key] = [...result[key], ...value];
            else result[key] = { ...result[key], ...value };
        }
        return result;
    };
}
