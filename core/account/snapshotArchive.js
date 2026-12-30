import fs from 'node:fs';
import paths from 'node:path';
import {
    BLOCK, NAME_LENGTH, OWN_PATHS, PREFIX_LENGTH, isSnapshotPath, padding, ustarHeader,
} from './snapshotFiles.js';
export { isSnapshotPath, readSnapshot, ustarHeader } from './snapshotFiles.js';

// A web build as one ustar archive, which crossbind app preview --cloud streams to crossbind cloud
// with a header for each regular file, its bytes and padding, then the archive's end.
// Each file is read as the archive is sent, never the build whole.

// The files of the web build in `dir`, by their paths in it, sorted: each a regular file at a path crossbind cloud takes,
// or the words that stop the upload before anything is sent.
export function webBuildFiles(dir, { presentation } = {}) {
    const files = [];
    for (const entry of fs.readdirSync(dir, { recursive: true, withFileTypes: true })) {
        const file = paths.join(entry.parentPath, entry.name);
        const path = paths.relative(dir, file).split(paths.sep).join('/');
        if (entry.isDirectory()) continue;
        if (!entry.isFile()) throw new Error(`crossbind: the web build's ${path} is not a file, and a snapshot holds files alone.`);
        if (!isSnapshotPath(path)) {
            throw new Error(`crossbind: the web build's ${JSON.stringify(path)} is at a path crossbind cloud keeps no snapshot's file at: letters, digits and _@.+- between slashes, none under ${OWN_PATHS}, ${NAME_LENGTH + PREFIX_LENGTH} characters at most. Rename it in the project.`);
        }
        files.push({ path, file, size: fs.statSync(file).size });
    }
    if (presentation !== undefined) {
        const path = 'crossbind-lab.json';
        if (!['window', 'vr', 'hybrid'].includes(presentation)) throw new Error('crossbind: invalid Lab presentation.');
        if (files.some(item => item.path === path || item.path.startsWith(path + '/'))) {
            throw new Error('crossbind: crossbind-lab.json is reserved for Lab previews. Rename it in the project.');
        }
        const bytes = Buffer.from(JSON.stringify({ version: 1, presentation }));
        files.push({ path, bytes, size: bytes.length });
    }
    return files.sort((a, b) => (a.path < b.path ? -1 : 1));
}

export const archiveLength = (files) => files.reduce((length, { size }) => length + BLOCK + size + padding(size), 2 * BLOCK);

// The archive of `files` as a stream of archiveLength(files) bytes, each file read as it is sent.
export function archiveStream(files) {
    return ReadableStream.from((async function* archive() {
        for (const { path, file, size, bytes } of files) {
            yield ustarHeader(path, size);
            if (bytes) yield bytes;
            else yield* fs.createReadStream(file);
            if (padding(size) > 0) yield Buffer.alloc(padding(size));
        }
        yield Buffer.alloc(2 * BLOCK);
    }()));
}

// The same archive in parts of `size` bytes, the last of what is left, each held whole while it is sent.
export async function* archiveParts(files, size) {
    let left = archiveLength(files);
    let part = Buffer.alloc(Math.min(size, left));
    let filled = 0;
    for await (const chunk of archiveStream(files)) {
        for (let at = 0; at < chunk.length;) {
            const taken = Math.min(chunk.length - at, part.length - filled);
            part.set(chunk.subarray(at, at + taken), filled);
            [at, filled] = [at + taken, filled + taken];
            if (filled === part.length) {
                yield part;
                left -= filled;
                part = Buffer.alloc(Math.min(size, left));
                filled = 0;
            }
        }
    }
}
