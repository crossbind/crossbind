// pnpm --dir e2e/backend-nodejs-native exec crossbind build -p linux
// node e2e/platform-lambda/package.mjs x64    # or arm64
import fs from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';
import { name } from '../backend-nodejs-native/addon.mjs';
import { checkAddon, checkArch, stage, zipFunction } from '../../extensions/node-addon/functions/files.js';

export { checkArch, zipFunction };
const source = resolve(import.meta.dirname, '../backend-nodejs-native/dist');
const output = join(import.meta.dirname, 'dist');

// Both serverless fixtures use this exact module, loader, addon and data tree.
export function withLinuxFunction(arch, dist = source, out, emit) {
    checkArch(arch);
    if (!fs.lstatSync(dist, { throwIfNoEntry: false })?.isDirectory()) {
        throw new Error('Build e2e/backend-nodejs-native for Linux first.');
    }
    fs.mkdirSync(out, { recursive: true });
    if (!fs.lstatSync(out).isDirectory()) throw new Error('Expected an output directory.');
    // Staging inside data would recursively copy the function's own work tree.
    const child = relative(join(fs.realpathSync(dist), 'data'), fs.realpathSync(out));
    if (!isAbsolute(child) && child !== '..' && !child.startsWith('..' + sep)) {
        throw new Error('Keep function output outside the data directory.');
    }
    const work = fs.mkdtempSync(resolve(out, '.build-'));
    try {
        const root = join(work, 'function');
        fs.mkdirSync(root);
        const loader = name + '.native.cjs';
        const addon = name + '.linux-' + arch + '.node';
        stage(join(dist, addon), join(root, addon));
        checkAddon(join(root, addon), arch);
        stage(join(dist, loader), join(root, loader));
        stage(join(import.meta.dirname, 'index.mjs'), join(root, 'index.mjs'));
        const data = join(dist, 'data');
        if (fs.lstatSync(data, { throwIfNoEntry: false })) stage(data, join(root, 'data'), true);
        return emit(root, work);
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

export function packageLambda(arch, dist, out = output) {
    return withLinuxFunction(arch, dist, out, root => zipFunction(root, arch, out));
}

if (import.meta.main) console.log(packageLambda(process.argv[2]));
