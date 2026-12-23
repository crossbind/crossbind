import fs from 'node:fs';
import replaceFile from '../utils/replaceFile.js';
import upath from 'upath';
import { getFileHash, getContentHash } from '../utils/hash.js';
import writeIfChanged from '../kit/writeIfChanged.js';

export const hash = value => getContentHash(JSON.stringify(value, (_, item) => typeof item === 'function' ? String(item) : item));

// Skip only the configured output tree when walking an input that contains it.
// A file or a folder explicitly named as an input still counts on its own.
export function fingerprint(file, outDir) {
    const stat = fs.statSync(file, { throwIfNoEntry: false });
    if (!stat) return null;
    if (stat.isFile()) return getFileHash(file);
    if (!stat.isDirectory()) throw new Error(`crossbind: invalid input ${file}.`);
    return hash(fs.readdirSync(file).sort().filter(name => !['node_modules', '.git', '.crossbind'].includes(name))
        .filter(name => !outDir || upath.join(file, name) !== outDir)
        .map(name => [name, fingerprint(upath.join(file, name), outDir)]));
}

export function destination(root, name) {
    if (typeof name !== 'string' || !name || /^[A-Za-z]:|^[/\\]/.test(name) || name.split(/[/\\]/).some(item => !item || item === '.' || item === '..')) {
        throw new Error(`crossbind: expected a relative output file, got ${name}.`);
    }
    let path = root;
    for (const piece of upath.toUnix(name).split('/')) {
        path = upath.join(path, piece);
        if (fs.lstatSync(path, { throwIfNoEntry: false })?.isSymbolicLink()) throw new Error(`crossbind: cannot publish through ${path}.`);
    }
    return path;
}

function expand(file, to) {
    const stat = fs.lstatSync(file);
    if (stat.isDirectory()) return fs.readdirSync(file).flatMap(child => expand(upath.join(file, child), to + '/' + child));
    if (!stat.isFile()) throw new Error(`crossbind: invalid output file ${file}.`);
    return [{ file, to, digest: getFileHash(file) }];
}

function whole(work, from) {
    const file = upath.isAbsolute(from) ? from : destination(work, from);
    const digest = fingerprint(file);
    if (!digest) throw new Error('crossbind: no file ' + file);
    return { file, digest };
}

// What publish last made in a work folder, if anything readable.
export function recordOf(work) {
    try {
        return JSON.parse(fs.readFileSync(work + '/.crossbind-output.json', 'utf8'));
    } catch (error) {
        if (error.code !== 'ENOENT' && !(error instanceof SyntaxError)) throw error;
        return undefined;
    }
}

// What another work folder made from the same inputs, copied into this one. Only plain files inside that folder qualify.
function copyMade(twin, work, key) {
    const record = twin && recordOf(twin);
    if (record?.key !== key || record.made !== undefined || !Array.isArray(record.files) || !record.files.length) return null;
    const copies = record.files.map(({ file, to, digest, meta }) => {
        const relative = typeof file === 'string' && !meta ? upath.relative(twin, file) : '';
        const isInside = relative && !relative.startsWith('../') && !upath.isAbsolute(relative);
        return isInside && fs.statSync(file, { throwIfNoEntry: false })?.isFile() && getFileHash(file) === digest
            ? { from: file, file: upath.join(work, relative), to, digest } : null;
    });
    if (copies.includes(null)) return null;
    for (const { from, file, digest } of copies) {
        fs.mkdirSync(upath.dirname(file), { recursive: true });
        replaceFile(from, file);
        // Checked again on the copy, so a twin that is rebuilding meanwhile cannot slip in other bytes.
        if (getFileHash(file) !== digest) return null;
    }
    return copies.map(({ file, to, digest }) => ({ file, to, digest }));
}

// Track leaves, so publishing a directory never replaces other outputs in it. A twin is another work folder for the same
// output, which a page and the command line keep apart: what it made from the same inputs is copied, not made again.
export async function publish({ work, outDir, inputs, stageOnly = false, twin = null, isAlike = () => false }, make) {
    fs.mkdirSync(work, { recursive: true });
    const stamp = work + '/.crossbind-output.json';
    const previous = recordOf(work);
    // A product that is already assembled needs only the previous list of owned files.
    const key = inputs === undefined ? null : hash(inputs);
    const valid = ({ file, digest, meta }) => (stageOnly || meta) ? fingerprint(file) === digest : fs.statSync(file, { throwIfNoEntry: false })?.isFile() && getFileHash(file) === digest;
    let files = previous?.files;
    const cached = key !== null && previous?.key === key && Array.isArray(files) && files.every(valid);
    // A product's build feeds assemble and the selected store. Preserve its
    // original mapping on cache hits, including unnamed files and whole bundles.
    if (stageOnly) {
        if (cached && previous.made) return previous.made;
        const made = await make() ?? [];
        files = (Array.isArray(made) ? made : Object.keys(made)).map(from => whole(work, from));
        writeIfChanged(stamp, JSON.stringify({ key, files, made }));
        return made;
    }
    const copied = cached ? null : copyMade(twin, work, key);
    if (copied) files = copied;
    else if (!cached) {
        const made = await make();
        const entries = Array.isArray(made) ? made.map(file => [file, file]) : Object.entries(made ?? {});
        files = entries.flatMap(([from, to]) => {
            if (to && typeof to === 'object') return [{ ...whole(work, from), meta: to, to: to.name }];
            destination(outDir, to);
            return expand(upath.isAbsolute(from) ? from : destination(work, from), to);
        });
    }
    // Targets that share a library each give its data: the same file under one name is one output, and so are two alike,
    // of which the first stays.
    const kept = new Map();
    files = files.filter(item => {
        if (item.meta) return true;
        const target = destination(outDir, item.to);
        const isRepeated = kept.has(target);
        if (isRepeated && kept.get(target).digest !== item.digest && !isAlike(kept.get(target).file, item.file)) throw new Error(`crossbind: duplicate output ${item.to}.`);
        if (!isRepeated) kept.set(target, item);
        return !isRepeated;
    });
    for (const [target, { file, digest }] of kept) {
        if (valid({ file: target, digest })) continue;
        fs.mkdirSync(upath.dirname(target), { recursive: true });
        replaceFile(file, target);
    }
    if (!cached) {
        for (const { to, digest, meta } of previous?.files ?? []) {
            if (meta) continue;
            const file = destination(outDir, to);
            if (!kept.has(file) && valid({ file, digest })) fs.unlinkSync(file);
        }
        writeIfChanged(stamp, JSON.stringify({ key, files }));
    }
    return files;
}
