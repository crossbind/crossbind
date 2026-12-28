import fs from 'node:fs';
import path from 'node:path';
import { checkFiles, embedWasm, localPage } from 'crossbind/kit';

function pluginFolder({ page }) {
    checkFiles(page, ['manifest.json']);
    const manifest = JSON.parse(fs.readFileSync(path.join(page, 'manifest.json'), 'utf8'));
    for (const field of ['id', 'name', 'author', 'description', 'version', 'minAppVersion']) {
        if (typeof manifest?.[field] !== 'string' || !manifest[field].trim()) {
            throw new Error('Expected a non-empty Obsidian manifest field: ' + field);
        }
    }
    const { id, version, isDesktopOnly } = manifest;
    if (!/^[a-z][a-z-]*$/.test(id) || id.includes('obsidian') || id.endsWith('plugin')) {
        throw new Error('Invalid Obsidian plugin id: ' + id);
    }
    if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Expected an Obsidian plugin version in x.y.z format.');
    if (typeof isDesktopOnly !== 'boolean') throw new Error('Expected a boolean isDesktopOnly in the Obsidian manifest.');
    return id;
}

const required = ['manifest.json', 'main.js'];

export default function obsidian({ root = process.cwd(), source = 'src', files = required, wasm } = {}) {
    if (typeof root !== 'string' || !path.isAbsolute(root)) throw new Error('Supply an absolute Obsidian project root.');
    if (typeof source !== 'string' || !source) throw new Error('Supply an Obsidian source directory.');
    if (!Array.isArray(files) || !required.every(file => files.includes(file))) {
        throw new Error('Include manifest.json and main.js in the Obsidian plugin files.');
    }
    if (wasm !== undefined && typeof wasm !== 'function' && (typeof wasm !== 'string' || !wasm)) {
        throw new Error('Supply a project-relative Wasm path or a function that returns Wasm bytes.');
    }

    function bytes(context) {
        if (typeof wasm === 'function') return wasm(context);
        checkFiles(root, [wasm]);
        return fs.readFileSync(path.join(root, wasm));
    }

    return localPage({
        name: 'obsidian', root: import.meta.dirname, folder: pluginFolder,
        source: path.resolve(root, source), files: [...files],
        prepare(directory, context) {
            return embedWasm(path.join(directory, 'main.js'), wasm === undefined ? undefined : () => bytes(context));
        },
    });
}
