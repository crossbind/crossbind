import fs from 'node:fs';
import { join } from 'node:path';
import { checkAddon, checkArch, stage } from './files.js';

// Walk every component under the project root, including directories. A link to
// another project must never turn its loader or data into this function's files.
function folderOf(root, pattern, arch) {
    if (typeof pattern !== 'string') throw new Error('Expected a project-relative prebuilt directory.');
    const parts = pattern.replace(/^\.\//, '').replaceAll('{arch}', arch).split('/');
    for (const part of parts) {
        if (!part || part.startsWith('.') || part.toLowerCase() === 'node_modules'
            || /[\\:?#%*{}[\]<>|"\p{Cc}]/u.test(part) || /[. ]$/.test(part)) {
            throw new Error('Expected a safe project-relative prebuilt directory: ' + pattern);
        }
        root = join(root, part);
        if (!fs.lstatSync(root, { throwIfNoEntry: false })?.isDirectory()) {
            throw new Error('Missing or unsafe prebuilt directory: ' + root);
        }
    }
    return root;
}

// Without a destination, doctor validates the same files without staging them
// or loading the project's CommonJS module on the build host.
export function prebuiltFiles(project, pattern, arch, destination) {
    checkArch(arch);
    const folder = folderOf(project.root, pattern, arch);
    const binary = project.name + '.linux-' + arch + '.node';
    const loader = project.name + '.native.cjs';
    for (const name of [binary, loader]) {
        const file = join(folder, name);
        const stat = fs.lstatSync(file, { throwIfNoEntry: false });
        if (!stat?.isFile() || !stat.size) throw new Error('Missing or unsafe prebuilt file: ' + file);
        if (destination) stage(file, join(destination, name));
    }
    checkAddon(join(destination ?? folder, binary), arch);
    const data = join(folder, 'data');
    const stat = fs.lstatSync(data, { throwIfNoEntry: false });
    if (!stat) return;
    if (!stat.isDirectory()) throw new Error('Expected a prebuilt data directory: ' + data);
    for (const entry of fs.readdirSync(data, { recursive: true, withFileTypes: true })) {
        if ((!entry.isDirectory() && !entry.isFile()) || /[\\:\p{Cc}]/u.test(entry.name)
            || ['node_modules', '.git', '.crossbind'].includes(entry.name.toLowerCase())) {
            throw new Error('Unsafe prebuilt data path: ' + join(entry.parentPath, entry.name));
        }
    }
    if (destination) stage(data, join(destination, 'data'), true);
}
