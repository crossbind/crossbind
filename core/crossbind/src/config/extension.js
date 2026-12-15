import fs from 'node:fs';
import upath from 'upath';
import { buildPlatform } from './platformNames.js';

export const current = (descriptor) => [descriptor?.contract].flat().includes(13);
export const marked = (manifest) => Array.isArray(manifest.keywords) && manifest.keywords.includes('crossbind-extension');

function importEntry(value) {
    if (typeof value === 'string') return value;
    if (Array.isArray(value)) return value.map(importEntry).find(Boolean);
    const condition = Object.keys(value ?? {}).find((key) => ['node', 'import', 'default', 'node-addons'].includes(key));
    return condition && importEntry(value[condition]);
}

// An old extension may also have the keyword and a different main entry (its page).
export function extensionEntry(manifest) {
    if (typeof manifest.crossbind?.extension === 'string') return manifest.crossbind.extension;
    if (!marked(manifest)) return null;
    const entry = manifest.exports === undefined ? manifest.main ?? './index.js'
        : importEntry(manifest.exports?.['.'] ?? manifest.exports);
    if (!entry || upath.isAbsolute(entry) || entry.includes('\\') || entry.split('/').includes('..')) {
        throw new Error(`crossbind: ${manifest.name} needs a main export in its package.`);
    }
    return entry.startsWith('./') ? entry : `./${entry}`;
}

export function packagesOf({ library, root }) {
    if (library?.packages !== undefined) {
        const entries = Object.entries(library.packages ?? {});
        if (!entries.length || entries.some(([, name]) => typeof name !== 'string' || !/^(?:@[a-z0-9_-][\w.-]*\/)?[a-z0-9_-][\w.-]*$/.test(name))) {
            throw new Error('crossbind: library.packages needs package names by platform.');
        }
        return Object.fromEntries(entries.map(([name, pkg]) => [buildPlatform(name), pkg]));
    }
    if (library && root && fs.existsSync(upath.join(root, 'package.json'))) {
        return JSON.parse(fs.readFileSync(upath.join(root, 'package.json'), 'utf8')).name;
    }
    return undefined;
}

export function defaultsOf(descriptor, platform) {
    const { features, name } = descriptor;
    if (features === undefined) return {};
    const values = typeof features === 'function' ? features({ platform }) : features;
    if (!values || typeof values !== 'object' || Array.isArray(values) || Object.values(values).some((value) => typeof value !== 'boolean')) {
        throw new Error(`crossbind: ${name}'s features must give a boolean for each feature.`);
    }
    return values;
}

export function checkChannels(extensions) {
    const owners = new Map();
    for (const { name, opens = [] } of extensions) {
        if (!Array.isArray(opens)) throw new Error(`crossbind: ${name}'s opens must list channel names.`);
        for (const channel of opens) {
            if (typeof channel !== 'string' || !channel.includes(':')) throw new Error(`crossbind: ${name} needs a channel name such as ${name}:part.`);
            if (owners.has(channel)) throw new Error(`crossbind: ${owners.get(channel)} and ${name} both open ${channel}.`);
            owners.set(channel, name);
        }
    }
    for (const { name, gives } of extensions) {
        if (gives !== undefined && (!gives || typeof gives !== 'object' || Array.isArray(gives))) throw new Error(`crossbind: ${name}'s gives must name channels.`);
        for (const channel of Object.keys(gives ?? {})) {
            if (!owners.has(channel)) throw new Error(`crossbind: ${name} gives ${channel} but no extension opens it.`);
        }
    }
}
