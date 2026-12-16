import crypto from 'node:crypto';
import fs from 'node:fs';
import upath from 'upath';
import isInside from '../integration/isInside.js';
import { appSourceDirs } from '../utils/appSources.js';

const isHidden = (name) => upath.toUnix(name).split('/').some((part) => part.startsWith('.') || part === 'node_modules');

// Each file under a folder, past hidden folders and what a project installs.
const filesUnder = (dir, recursive, ignored) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    if (isHidden(entry.name)) return [];
    const file = upath.join(dir, entry.name);
    if (entry.isDirectory()) return recursive && !ignored(file) ? filesUnder(file, true, ignored) : [];
    return entry.isFile() ? [file] : [];
});

// The edits of an app's native code and of the page's sources, as a dev server watches them, the project's own folders,
// every file of them, settled into batches, as an editor's save writes a file more than once. A write that leaves a file
// as it was is no edit, so a build that writes the same file anew sets off no build again, and a file as it was when the
// watching began is none either, which macOS may still report a moment later. Skip generated folders before collecting stamps or starting watchers.
export default function watchEdits({ project, native, ignored = [], settleMs, onEdits, report = console.error }) {
    const stamps = new Map();
    const contents = new Map();
    let pending = new Set();
    let timer = null;
    const isIgnored = (file) => ignored.some((folder) => isInside(folder, upath.normalize(file)));
    const stampOf = (file) => {
        try {
            const { mtimeMs, size } = fs.statSync(file);
            return `${mtimeMs}:${size}`;
        } catch {
            return 'gone';
        }
    };
    // What a file holds, null for a folder, and 'gone' for a file no more there.
    const fingerprint = (file) => {
        try {
            if (fs.statSync(file).isDirectory()) return null;
            return crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex');
        } catch {
            return 'gone';
        }
    };
    function flush() {
        timer = null;
        const files = [...pending].filter((file) => {
            if (isIgnored(file)) return false;
            const stamp = stampOf(file);
            const known = stamps.get(file);
            // A path never there, as macOS names a watched folder inside itself for a late event of its own, is none.
            if (known === stamp || (known === undefined && stamp === 'gone')) return false;
            stamps.set(file, stamp);
            const now = fingerprint(file);
            if (now === null || contents.get(file) === now) return false;
            contents.set(file, now);
            return true;
        });
        pending = new Set();
        if (files.length > 0) onEdits(files);
    }
    const take = (dir) => (event, name) => {
        if (!name || isHidden(name)) return;
        const file = upath.join(dir, name);
        if (isIgnored(file)) return;
        pending.add(file);
        clearTimeout(timer);
        timer = setTimeout(flush, settleMs);
    };
    const watched = [
        ...native.filter((dir) => fs.existsSync(dir)).map((dir) => [dir, true]),
        [project, false],
        ...appSourceDirs(project).map((dir) => [dir, true]),
    ].filter(([dir]) => !isIgnored(dir));
    watched.forEach(([dir, recursive]) => filesUnder(dir, recursive, isIgnored).forEach((file) => stamps.set(file, stampOf(file))));
    const watchers = watched.map(([dir, recursive]) => fs.watch(dir, { recursive }, take(dir))
        .on('error', (error) => report(`crossbind: the app's session watches ${dir} no more: ${error.message}`)));
    return Object.freeze({
        close() {
            watchers.forEach((watcher) => watcher.close());
            clearTimeout(timer);
        },
    });
}
