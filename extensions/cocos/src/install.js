import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { checkSize, creator, entryLimit, layout, mac, sha256 } from './package.js';

const stat = file => fs.lstatSync(file, { throwIfNoEntry: false });

// Only read bytes from unzip. Never extract archive paths, permissions or links.
// The manifest detects corruption, so the caller must still trust the package author.
function readArchive(archive, manifest, files) {
    const file = resolve(archive);
    if (!stat(file)?.isFile()) throw new Error('Expected a Creator ZIP file.');
    const unzip = (flag, ...args) => execFileSync('unzip', [flag, file, ...args], {
        env: { PATH: process.env.PATH }, maxBuffer: entryLimit, timeout: 10000,
    });
    const entries = unzip('-Z1').toString().replace(/\r?\n$/, '').split(/\r?\n/);
    const expected = [manifest, ...files];
    const listed = new Set(entries);
    if (entries.length !== expected.length || !expected.every(name => listed.has(name))) {
        throw new Error('Incorrect Creator package contents');
    }
    const meta = JSON.parse(unzip('-p', manifest).toString());
    if (meta.creator !== creator) throw new Error('Expected a Creator ' + creator + ' package.');
    if (Object.keys(meta.sha256 ?? {}).length !== files.length) throw new Error('Incorrect Creator digest list.');
    let total = 0;
    return files.map(name => {
        const data = unzip('-p', name);
        total = checkSize(name, data.length, total);
        if (sha256(data) !== meta.sha256[name]) throw new Error('Incorrect Creator package entry ' + name);
        return [name, data];
    });
}

export function install(project, archive, { name, files } = {}) {
    const manifest = layout(name, files);
    const root = resolve(project);
    function destination(file) {
        let dir = root;
        for (const part of file.split('/').slice(0, -1)) {
            dir = join(dir, part);
            const item = stat(dir);
            if (item && !item.isDirectory()) throw new Error('Unsafe project directory ' + dir);
        }
        return join(root, file);
    }
    const pkg = join(root, 'package.json');
    if (!stat(root)?.isDirectory() || !stat(pkg)?.isFile()
        || JSON.parse(fs.readFileSync(pkg, 'utf8')).creator?.version !== creator) {
        throw new Error('Expected a Cocos Creator ' + creator + ' project.');
    }
    if (!stat(destination(mac + '/CMakeLists.txt'))?.isFile()) throw new Error('Build the macOS native project in Creator first.');
    // Preflight the whole transfer before creating even the first directory.
    const missing = [];
    for (const [file, data] of readArchive(archive, manifest, files)) {
        const target = destination(file);
        const item = stat(target);
        if (!item) missing.push({ target, data });
        else if (!item.isFile() || item.size !== data.length || !fs.readFileSync(target).equals(data)) {
            throw new Error('Preserving existing ' + file);
        }
    }
    for (const { target, data } of missing) {
        fs.mkdirSync(dirname(target), { recursive: true });
        fs.writeFileSync(target, data, { flag: 'wx' });
    }
    return missing.length;
}
