import fs from 'node:fs';
import { dirname, isAbsolute, join } from 'node:path';
import { checkFiles } from 'crossbind/kit';

const reserved = /^(?:aux|con|nul|prn|com[1-9]|lpt[1-9])(?:\.|$)/i;
const portable = part => typeof part === 'string' && /^\w[\w.-]*$/.test(part) && !part.endsWith('.') && !reserved.test(part);
const version = text => typeof text === 'string' && /^\d+\.\d+\.\d+$/.test(text);

function destinations(files) {
    if (!files || typeof files !== 'object' || Array.isArray(files)) throw new Error('Map UXP destinations to project files.');
    const names = new Set();
    for (const path of Object.keys(files)) {
        const key = path.toLowerCase();
        if (!path.split('/').every(portable) || /^(?:manifest\.json|mac|win)(?:\/|$)/.test(key)
            || /\.(?:node|uxpaddon)$/.test(key)) throw new Error('Unsafe or reserved UXP destination: ' + path);
        if (names.has(key)) throw new Error('Duplicate UXP destination: ' + path);
        names.add(key);
    }
    for (const key of names) {
        for (let i = key.indexOf('/'); i >= 0; i = key.indexOf('/', i + 1)) {
            if (names.has(key.slice(0, i))) throw new Error('Conflicting UXP destination: ' + key);
        }
    }
    return Object.freeze({ ...files });
}

function list(files, pattern, type) {
    if (!Array.isArray(files) || !files.every(file => typeof file === 'string' && pattern.test(file))) {
        throw new Error('Expected an array of UXP ' + type + ' paths.');
    }
    return Object.freeze([...files]);
}

export function configure({ root = process.cwd(), manifest = 'plugin/manifest.json', files, cpp, headers, rust, prebuilt }) {
    if (typeof root !== 'string' || !isAbsolute(root)) throw new Error('Supply an absolute UXP project root.');
    const options = { root, manifest, files: destinations(files) };
    if (prebuilt !== undefined) {
        if (typeof prebuilt !== 'string' || !prebuilt.endsWith('.uxpaddon')) throw new Error('Expected a prebuilt .uxpaddon.');
        if (cpp !== undefined || headers !== undefined || rust !== undefined) throw new Error('Choose UXP sources or a prebuilt addon.');
        options.prebuilt = prebuilt;
    } else {
        options.cpp = list(cpp, /\.(?:cpp|cc|cxx)$/, 'C++ source');
        if (!options.cpp.length) throw new Error('Supply a C++ UXP entry point.');
        options.headers = list(headers ?? [], /\.(?:h|hh|hpp|hxx|inl|cpp|cc|cxx)$/, 'include');
        if (rust !== undefined) {
            if (typeof rust !== 'string' || !rust.endsWith('.rs')) throw new Error('Expected a standalone UXP Rust source.');
            options.rust = rust;
        }
    }
    return Object.freeze(options);
}

// The descriptor controls the published directory and binary names. Check both
// before the compiler runs, including on the separate Node-API test path.
export function readPlugin(options, node) {
    if (!options) throw new Error('Supply the UXP plugin settings.');
    const { root, manifest, files, cpp, headers, rust, prebuilt } = options;
    if (node && prebuilt) throw new Error('uxp-node needs C++ sources with Node-API registration.');
    const assets = [manifest, ...Object.values(files)];
    const paths = [...assets, ...(prebuilt ? [prebuilt] : [...cpp, ...headers]), ...(rust ? [rust] : [])];
    checkFiles(root, paths);
    const data = JSON.parse(fs.readFileSync(join(root, manifest), 'utf8'));
    if (data?.manifestVersion !== 6 || !portable(data.id) || typeof data.name !== 'string' || !data.name.trim()
        || !version(data.version)) throw new Error('Expected a UXP v6 manifest with a plugin id, name and version.');
    const host = data.host;
    if (host?.app !== 'PS' || !version(host.minVersion)) throw new Error('Expected a Photoshop PS host with minVersion.');
    const [major, minor] = host.minVersion.split('.').map(Number);
    if (major < 24 || (major === 24 && minor < 2)) throw new Error('A hybrid plugin needs Photoshop 24.2.0 or later.');
    const addon = data.addon?.name;
    if (!portable(addon) || !addon.endsWith('.uxpaddon') || data.requiredPermissions?.enableAddon !== true) {
        throw new Error('Expected a UXP addon.name ending in .uxpaddon and requiredPermissions.enableAddon set to true.');
    }
    if (typeof data.main !== 'string' || !/\.(?:js|html)$/.test(data.main) || !Object.hasOwn(files, data.main)) {
        throw new Error('Map the manifest main script or HTML file in UXP files.');
    }
    const entries = data.entrypoints;
    if (!Array.isArray(entries) || !entries.length
        || entries.some(entry => !['command', 'panel'].includes(entry?.type) || typeof entry.id !== 'string' || !entry.id.trim())
        || new Set(entries.map(entry => entry.id)).size !== entries.length) {
        throw new Error('Expected UXP commands or panels with unique entrypoint ids.');
    }
    const native = { ...options, node, addon, sdk: process.env.UXP_HYBRID_SDK, include: process.env.NODE_INCLUDE_DIR };
    return { id: data.id, native, assets, paths };
}

export function stageAssets({ root, manifest, files }, folder) {
    fs.mkdirSync(folder);
    fs.copyFileSync(join(root, manifest), join(folder, 'manifest.json'), fs.constants.COPYFILE_EXCL);
    for (const [name, file] of Object.entries(files)) {
        const target = join(folder, name);
        fs.mkdirSync(dirname(target), { recursive: true });
        fs.copyFileSync(join(root, file), target, fs.constants.COPYFILE_EXCL);
    }
}
