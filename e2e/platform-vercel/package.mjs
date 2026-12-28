// node e2e/platform-vercel/package.mjs x64    # or arm64
import fs from 'node:fs';
import { join } from 'node:path';
import { checkVercel, writeOutput as place } from '../../extensions/node-addon/functions/files.js';
import { withLinuxFunction } from '../platform-lambda/package.mjs';

// An unchanged build can be reused. Do not overlay an Edge function, edited files or links.
function identical(from, to) {
    const stat = fs.lstatSync(to, { throwIfNoEntry: false });
    if (fs.statSync(from).isFile()) return stat?.isFile() && fs.readFileSync(from).equals(fs.readFileSync(to));
    if (!stat?.isDirectory()) return false;
    const names = fs.readdirSync(from);
    return names.length === fs.readdirSync(to).length && names.every(name => identical(join(from, name), join(to, name)));
}

export { checkVercel };

export function writeOutput(root, build, arch) {
    fs.copyFileSync(join(import.meta.dirname, 'serve.mjs'), join(root, 'serve.mjs'));
    place(root, build, arch);
}

export function packageVercel(arch, dist, out = join(import.meta.dirname, 'dist')) {
    return withLinuxFunction(arch, dist, out, (root, work) => {
        const build = join(work, 'output');
        writeOutput(root, build, arch);

        let project = out;
        for (const part of [arch, '.vercel']) {
            project = join(project, part);
            if (!fs.lstatSync(project, { throwIfNoEntry: false })) fs.mkdirSync(project);
            if (!fs.lstatSync(project).isDirectory()) throw new Error('Expected a directory at ' + project);
        }
        const target = join(project, 'output');
        if (!fs.lstatSync(target, { throwIfNoEntry: false })) fs.renameSync(build, target);
        else if (!identical(build, target)) throw new Error('Refusing to merge a different Vercel output at ' + target);
        return target;
    });
}

if (import.meta.main) console.log(packageVercel(process.argv[2]));
