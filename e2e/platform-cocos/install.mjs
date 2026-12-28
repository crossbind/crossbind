import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const mac = 'native/engine/mac';
export const manifest = 'CrossbindProbe.json';
export const creator = '3.8.7';
export const sha256 = data => createHash('sha256').update(data).digest('hex');
export const files = [
    ['assets/CrossbindProbe.ts', 'CrossbindProbe.ts'],
    [mac + '/PreCrossbindProbe.cmake', 'PreCrossbindProbe.cmake'],
    ...['callbacks.h', 'plugin.cpp'].map(name => [mac + '/crossbind/' + name, name]),
    ...['host/probe.h', 'producer.cpp', 'producer.rs'].map(name => [mac + '/crossbind/' + name, '../platform-abi/' + name]),
].map(([name, source]) => [name, path.resolve(import.meta.dirname, source)]);

// A transported ZIP needs no checkout. Check its layout and contents before touching the project.
// The digest list detects corruption. Only use packages from a trusted build.
function readArchive(archive) {
    const file = path.resolve(archive);
    if (!fs.lstatSync(file, { throwIfNoEntry: false })?.isFile()) throw new Error('Expected a Creator ZIP file.');
    const unzip = (flag, ...args) => execFileSync('unzip', [flag, file, ...args], {
        env: { ...process.env, UNZIP: '', UNZIPOPT: '', ZIPINFO: '', ZIPINFOOPT: '' },
        maxBuffer: 1024 * 1024, timeout: 10000,
    });
    const entries = unzip('-Z1').toString().replace(/\n$/, '').split('\n');
    const expected = [manifest, ...files.map(([name]) => name)];
    if (entries.length !== expected.length || !expected.every(name => entries.includes(name))) {
        throw new Error('Incorrect Creator package contents');
    }
    const meta = JSON.parse(unzip('-p', manifest).toString());
    if (meta.creator !== creator) throw new Error('Expected a Creator ' + creator + ' package.');
    return new Map(files.map(([name]) => {
        const data = unzip('-p', name);
        if (!data.length || sha256(data) !== meta.sha256?.[name]) throw new Error('Incorrect Creator package entry ' + name);
        return [name, data];
    }));
}

// A Creator 3.8.7 project with the macOS native export already generated.
export function install(project, archive) {
    const root = path.resolve(project);
    const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });
    function destination(name) {
        let dir = root;
        const parts = name.split('/');
        for (const part of parts.slice(0, -1)) {
            dir = path.join(dir, part);
            const item = stat(dir);
            if (item && !item.isDirectory()) throw new Error('Unsafe project directory ' + dir);
        }
        return path.join(root, name);
    }
    if (!stat(root)?.isDirectory() || !stat(destination('package.json'))?.isFile()
        || JSON.parse(fs.readFileSync(destination('package.json'), 'utf8')).creator?.version !== creator) {
        throw new Error('Expected a Cocos Creator ' + creator + ' project.');
    }
    if (!stat(destination(mac + '/CMakeLists.txt'))?.isFile()) throw new Error('Build the macOS native project in Creator first.');
    // Inspect every destination before adding anything. A previous edit is never overwritten.
    const contents = archive && readArchive(archive);
    const missing = [];
    for (const [name, source] of files) {
        const target = destination(name);
        const data = contents ? contents.get(name) : fs.readFileSync(source);
        const item = stat(target);
        if (!item) missing.push({ target, data });
        else if (!item.isFile() || !fs.readFileSync(target).equals(data)) throw new Error('Preserving existing ' + name);
    }
    for (const { target, data } of missing) {
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, data, { flag: 'wx' });
    }
    return missing.length;
}

if (import.meta.main) {
    if (!process.argv[2]) throw new Error('Pass the Creator project directory.');
    install(process.argv[2], process.argv[3]);
}
