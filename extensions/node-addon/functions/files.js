import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { isAbsolute, join, relative, resolve, sep } from 'node:path';

const machines = { x64: 0x3e, arm64: 0xb7 };

export function checkArch(arch) {
    if (typeof arch !== 'string' || !Object.hasOwn(machines, arch)) throw new Error('Expected x64 or arm64.');
}

function matchesMachine(elf, arch) {
    return elf.length >= 64 && elf.toString('latin1', 0, 7) === '\x7fELF\x02\x01\x01' && elf.readUInt16LE(18) === machines[arch];
}

// A runtime package can also load companion shared libraries without a .node suffix.
export function checkRuntimeFile(file, arch) {
    if (file.toLowerCase().endsWith('.node')) return checkAddon(file, arch);
    const fd = fs.openSync(file, 'r');
    try {
        const header = Buffer.alloc(64);
        const bytes = header.subarray(0, fs.readSync(fd, header));
        if (bytes.toString('latin1', 0, 4) === '\x7fELF' && !matchesMachine(bytes, arch)) {
            throw new Error('Expected an ELF64 runtime file for ' + arch + ' at ' + file);
        }
    } finally {
        fs.closeSync(fd);
    }
}

// Check the staged bytes before compression. These markers catch a renamed musl build or
// another shared library. The actual loader check still needs Node on matching glibc Linux.
export function checkAddon(file, arch) {
    const elf = fs.readFileSync(file);
    if (!matchesMachine(elf, arch) || elf.readUInt16LE(16) !== 3
        || !elf.includes('libc.so.6\0') || !elf.includes('napi_register_module_v1\0')) {
        throw new Error('Expected a Linux glibc ELF64 Node-API addon for ' + arch);
    }
}

// Walk only the loader's data tree. Archive readers may treat backslashes as separators.
export function stage(from, to, directory = false) {
    const stat = fs.lstatSync(from);
    if (directory ? !stat.isDirectory() : !stat.isFile()) throw new Error('Unexpected file type at ' + from);
    if (directory) {
        const child = relative(fs.realpathSync(from), fs.realpathSync(resolve(to, '..')));
        if (!isAbsolute(child) && child !== '..' && !child.startsWith('..' + sep)) {
            throw new Error('Keep function output outside the data directory.');
        }
        fs.mkdirSync(to);
        for (const entry of fs.readdirSync(from, { withFileTypes: true })) {
            if (/[\\:]/.test(entry.name)) throw new Error('Unsafe ZIP entry ' + entry.name);
            stage(join(from, entry.name), join(to, entry.name), entry.isDirectory());
        }
    } else {
        fs.copyFileSync(from, to);
    }
    fs.chmodSync(to, directory ? 0o755 : 0o644);
}

export function zipFunction(root, arch, out) {
    checkArch(arch);
    // Never update a ZIP in place. Removed data files must disappear on the next build.
    const work = fs.mkdtempSync(resolve(out, '.zip-'));
    try {
        const archive = join(work, 'function.zip');
        execFileSync('zip', ['-qXr', archive, '.'], { cwd: root, env: { ...process.env, ZIPOPT: '' } });
        const target = resolve(out, 'lambda-linux-' + arch + '.zip');
        fs.renameSync(archive, target);
        return target;
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

const buildConfig = JSON.stringify({ version: 3 });
const config = arch => JSON.stringify({
    runtime: 'nodejs24.x',
    architecture: arch === 'x64' ? 'x86_64' : 'arm64',
    handler: 'serve.mjs',
    launcherType: 'Nodejs',
});

// Check on every CLI build, including a packager cache hit, before publishing any files.
export function checkVercel(out, arch) {
    checkArch(arch);
    let dir = out;
    for (const part of [arch, '.vercel', 'output', 'functions', 'api', 'native.func']) {
        dir = join(dir, part);
        const stat = fs.lstatSync(dir, { throwIfNoEntry: false });
        if (!stat) return;
        if (!stat.isDirectory()) throw new Error('Expected a directory at ' + dir);
        // Custom routes can already exist before the first native function is added.
        if (part === 'output') {
            const file = join(dir, 'config.json');
            const existing = fs.lstatSync(file, { throwIfNoEntry: false });
            if (existing && (!existing.isFile() || fs.readFileSync(file, 'utf8') !== buildConfig)) {
                throw new Error('Refusing to merge a different Vercel configuration at ' + file);
            }
        }
    }
    const file = join(dir, '.vc-config.json');
    if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile() || fs.readFileSync(file, 'utf8') !== config(arch)) {
        throw new Error('Refusing to merge a different Vercel function at ' + dir);
    }
}

export function writeOutput(root, build, arch) {
    checkArch(arch);
    const api = join(build, 'functions', 'api');
    fs.mkdirSync(api, { recursive: true });
    fs.writeFileSync(join(build, 'config.json'), buildConfig);
    fs.writeFileSync(join(root, '.vc-config.json'), config(arch));
    fs.renameSync(root, join(api, 'native.func'));
}
