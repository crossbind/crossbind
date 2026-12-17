import fs from 'node:fs';
import upath from 'upath';
import { packageDir, readManifest } from '../utils/packageLinks.js';
import { computeInputStamp } from '../utils/inputStamp.js';

const fields = ['dependencies', 'optionalDependencies', 'peerDependencies'];

// The host runs peers and optional tools. Only runtime dependencies need to travel.
export function packagesOf(root, includeTools = false) {
    const found = new Map();
    function add(dir) {
        if (!dir || found.has(dir) || !fs.existsSync(upath.join(dir, 'package.json'))) return;
        const manifest = readManifest(dir);
        found.set(dir, manifest);
        if (manifest.name === 'crossbind') return;
        for (const field of includeTools ? fields : ['dependencies']) {
            for (const name of Object.keys(manifest[field] ?? {})) add(packageDir(name, dir));
        }
    }
    add(root && upath.normalize(fs.realpathSync(root)));
    return found;
}

// Installed dependencies change with their version. A workspace package can change between builds.
export function codeOf(extension, outDir) {
    const code = [];
    for (const [dir, { name, version }] of packagesOf(extension.root, true)) {
        if (code.length && dir.includes('/node_modules/')) code.push([name, dir, version]);
        else {
            const roots = name === 'crossbind' ? [dir + '/src/kit', dir + '/src/runtime'] : [dir];
            // A project-local extension can generate JS and headers in its own package.
            const output = outDir?.startsWith(dir + '/') ? outDir : undefined;
            code.push([name, computeInputStamp(roots, ['js', 'mjs', 'cjs', 'json', 'ts', 'c', 'h', 'cpp', 'hpp', 'cmake', 'sh'], [], '', output)]);
        }
    }
    return code;
}
