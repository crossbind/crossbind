import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { createHash } from 'node:crypto';
import { checkedNumber, numberGiven } from './plan.js';
import { stop, isInside } from './terminal.js';

const termsOf = ({ store, platform }) => store.publisher.takes[platform];

function identity(plan, number) {
    const { platform, store, product: { id, version, team } } = plan;
    if (!id || !version || !number) stop('a staged package requires an app ID, version and build number.');
    return { format: 1, platform, store: store.name, id, version, number, team: termsOf(plan).needs?.team ? team ?? null : null };
}

// Copy only regular files and directories. Hash the private copy, including relative
// names and sizes, so a later change in the source folder cannot change the upload.
async function snapshot(source, destination, directory) {
    const digest = createHash('sha256');
    async function visit(from, to, relative, folder) {
        const stat = fs.lstatSync(from);
        if (folder ? !stat.isDirectory() : !stat.isFile()) stop('unexpected file type in staged package: ' + from);
        if (folder) {
            digest.update(JSON.stringify([relative, 'directory']));
            fs.mkdirSync(to);
            for (const name of fs.readdirSync(from).sort()) {
                const child = path.join(from, name);
                await visit(child, path.join(to, name), relative + '/' + name, fs.lstatSync(child).isDirectory());
            }
        } else {
            fs.copyFileSync(from, to, fs.constants.COPYFILE_EXCL);
            digest.update(JSON.stringify([relative, fs.statSync(to).size]));
            for await (const chunk of fs.createReadStream(to)) digest.update(chunk);
        }
    }
    await visit(source, destination, '', directory);
    return digest.digest('hex');
}

export async function savePackage(directory, plan, files) {
    const metadata = identity(plan, plan.number);
    const folder = path.resolve(directory);
    const { numbered } = termsOf(plan);
    // Resolve existing ancestors before creating anything: an alias into the
    // archive would otherwise make the copy include its own destination.
    let parent = path.dirname(folder);
    while (parent !== path.dirname(parent) && !fs.existsSync(parent)) parent = path.dirname(parent);
    const destination = path.resolve(fs.realpathSync(parent), path.relative(parent, folder));
    if (files.some(({ file }) => isInside(fs.realpathSync(file), destination))) stop('stage outside the build output.');
    fs.mkdirSync(path.dirname(folder), { recursive: true });
    fs.mkdirSync(folder, { mode: 0o700 });
    const hashes = Object.create(null);
    for (const { form, file } of files) {
        if (!Object.hasOwn(numbered, form) || hashes[form]) stop('unexpected or duplicate package form: ' + form);
        const { name, directory } = numbered[form];
        hashes[form] = await snapshot(file, path.join(folder, name), directory);
    }
    if (!hashes[plan.form]) stop('missing staged ' + plan.form);
    fs.writeFileSync(path.join(folder, 'package.json'), JSON.stringify({ ...metadata, hashes }, null, 2) + '\n', { flag: 'wx' });
}

// The manifest is an integrity check, not a source of paths or credentials.
export async function openPackage(directory, plan, work) {
    const folder = path.resolve(directory);
    const manifest = path.join(folder, 'package.json');
    if (!fs.lstatSync(folder).isDirectory() || !fs.lstatSync(manifest).isFile()) stop('invalid staged package.');
    const saved = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    if (!saved || typeof saved.hashes !== 'object' || !saved.hashes || Array.isArray(saved.hashes)) stop('invalid staged package metadata.');
    const expected = identity(plan, numberGiven() ?? checkedNumber(saved.number, 'package.json'));
    for (const [key, value] of Object.entries(expected)) {
        if (saved[key] !== value) stop('staged package mismatch: ' + key + '.');
    }
    const { numbered } = termsOf(plan);
    const entries = fs.readdirSync(folder).filter(name => name !== 'package.json');
    if (!Object.hasOwn(saved.hashes, plan.form) || entries.length !== Object.keys(saved.hashes).length ||
        Object.keys(saved.hashes).some(form => !Object.hasOwn(numbered, form) || !entries.includes(numbered[form].name))) stop('unexpected staged package contents.');
    const copy = fs.mkdtempSync(path.join(work, 'copy-'));
    const files = [];
    for (const [form, { name, directory }] of Object.entries(numbered)) {
        if (!Object.hasOwn(saved.hashes, form)) continue;
        const file = path.join(copy, name);
        const hash = await snapshot(path.join(folder, name), file, directory);
        if (hash !== saved.hashes[form]) stop('staged package changed: ' + name);
        files.push({ file, name, form, product: plan.product, platform: plan.platform });
    }
    return { files, number: expected.number };
}

export async function withPackageCopy(run) {
    const work = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-upload-'));
    try { return await run(work); }
    finally { fs.rmSync(work, { force: true, recursive: true }); }
}
