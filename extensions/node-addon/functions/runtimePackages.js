import fs from 'node:fs';
import { isBuiltin } from 'node:module';
import { dirname, isAbsolute, join, relative, sep } from 'node:path';
import { checkAddon, checkArch, stage } from './files.js';
import { dependency } from './handler.js';

// The package root may be a pnpm link. Below it reject even links back into
// the package, and hidden paths or dependencies the cache does not fingerprint.
function sourceFile(root, file) {
    const parts = file.split('/');
    let path = root;
    for (const [index, part] of parts.entries()) {
        if (!part || part.startsWith('.') || part.toLowerCase() === 'node_modules'
            || /[\\:?#%*{}[\]<>|"\p{Cc}]/u.test(part) || /[. ]$/.test(part)) {
            throw new Error('Unsafe runtime package file ' + file);
        }
        path = join(path, part);
        const stat = fs.lstatSync(path, { throwIfNoEntry: false });
        if (index === parts.length - 1 ? !stat?.isFile() : !stat?.isDirectory()) {
            throw new Error('Expected a regular runtime package file without symlinks: ' + path);
        }
    }
    return path;
}

function runtimeFiles(root, arch, runtimePackages = {}, output) {
    checkArch(arch);
    if (!runtimePackages || typeof runtimePackages !== 'object'
        || ![Object.prototype, null].includes(Object.getPrototypeOf(runtimePackages))) {
        throw new Error('Expected runtimePackages to map package names to file lists.');
    }
    const selected = Object.entries(runtimePackages);
    if (!selected.length) return [];
    const project = fs.realpathSync(root);
    const files = new Map();
    for (const [name, list] of selected) {
        if (!/^(?:@[\w-][\w.-]*\/)?[\w-][\w.-]*$/.test(name) || /\.(?:\/|$)/.test(name)
            || isBuiltin(name) || name.split('/').at(-1).toLowerCase() === 'node_modules') {
            throw new Error('Invalid runtime package name ' + name);
        }
        if (!Array.isArray(list) || !list.length) throw new Error('Expected a nonempty runtime file list for ' + name);
        const folder = dependency(project, name);
        if (output) {
            const child = relative(folder, output);
            if (!isAbsolute(child) && child !== '..' && !child.startsWith('..' + sep)) {
                throw new Error('Keep function output outside the runtime package ' + name);
            }
        }
        const manifest = sourceFile(folder, 'package.json');
        if (JSON.parse(fs.readFileSync(manifest, 'utf8'))?.name !== name) {
            throw new Error('Expected package.json.name to match ' + name);
        }
        for (const pattern of ['package.json', ...list]) {
            if (typeof pattern !== 'string') throw new Error('Expected a runtime package file name for ' + name);
            const file = pattern.replaceAll('{arch}', arch);
            const path = name + '/' + file;
            const key = path.normalize('NFC').toLowerCase();
            if (files.has(key)) throw new Error('Duplicate runtime package file ' + path);
            files.set(key, { path, from: file === 'package.json' ? manifest : sourceFile(folder, file) });
        }
    }

    return [...files.values()];
}

// Doctor must not create a function directory or execute any selected dependency.
export function checkRuntimePackages(root, arch, runtimePackages) {
    for (const { path, from } of runtimeFiles(root, arch, runtimePackages)) {
        if (path.toLowerCase().endsWith('.node')) checkAddon(from, arch);
    }
}

export function stageRuntimePackages(root, dir, arch, runtimePackages) {
    const files = runtimeFiles(root, arch, runtimePackages, fs.realpathSync(dir));
    if (!files.length) return;
    const destination = join(dir, 'node_modules');
    if (!fs.lstatSync(dir).isDirectory() || fs.lstatSync(destination, { throwIfNoEntry: false })) {
        throw new Error('Expected a function directory without an existing node_modules: ' + dir);
    }
    // Validate the staged bytes before exposing any package to the function.
    const temp = fs.mkdtempSync(join(dir, '.runtime-'));
    try {
        for (const { path, from } of files) {
            const to = join(temp, path);
            fs.mkdirSync(dirname(to), { recursive: true });
            stage(from, to);
            if (path.toLowerCase().endsWith('.node')) checkAddon(to, arch);
        }
        fs.chmodSync(temp, 0o755);
        fs.renameSync(temp, destination);
    } finally {
        fs.rmSync(temp, { recursive: true, force: true });
    }
}
