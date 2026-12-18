import fs from 'node:fs';
import path from 'node:path';
import { buildLinkLibArgs, getData, getLinkInputs } from '../crossbind.js';

// What a build's output, a package's own packages and a repository's history hold, which no build reads.
const UNREAD_FOLDERS = ['.crossbind', 'node_modules', '.git'];

// The files under these folders a build reads, a link that leads nowhere left out. The folders no build reads stay
// unopened: a package's own packages may link back to the folder that holds them, and a walk through them never ends.
export function filesUnder(dirs) {
    return dirs.flatMap((dir) => (fs.existsSync(dir) ? readFiles(dir).map((file) => `${dir}/${file}`) : []));
}

function readFiles(dir, folder = '') {
    return fs.readdirSync(path.join(dir, folder))
        .filter((name) => !UNREAD_FOLDERS.includes(name))
        .flatMap((name) => {
            const file = path.join(folder, name);
            const stats = fs.statSync(path.join(dir, file), { throwIfNoEntry: false });
            if (stats?.isDirectory()) return readFiles(dir, file);
            return stats?.isFile() ? [file] : [];
        });
}

// The app host's link, whose bridges come from an archive of their own.
export function linkInputs(target, { bridge } = {}) {
    const isMachO = ['darwin', 'ios'].includes(target.platform);
    const {
        libs, wholeArchiveAll, wholeArchiveNames, keepFlags, languageLink,
    } = getLinkInputs(target, {
        // The linker loads the archive member that defines a -u symbol; Mach-O prefixes C names with _.
        keepFlag: (symbol) => `-Wl,-u,${isMachO ? '_' : ''}${symbol}`,
        bridge,
    });
    // The app's own code of a language goes first: what a package's kept member needs from the language's runtime, as
    // Rust's std and rustc's allocator shims, is then already the app's, and the package's own copies stay in its
    // archive instead of defining them twice.
    const { archives } = languageLink;
    const ordered = [...archives, ...libs.filter((lib) => !archives.includes(lib))];
    const linkArgs = [
        ...buildLinkLibArgs(ordered, { wholeArchiveAll, wholeArchiveNames, forceLoad: isMachO }),
        ...keepFlags,
        // The system libraries the archives need, declared by the packages that bring them in.
        ...(getData('binary', target)?.addonFlags ?? []),
        ...languageLink.systemLibs,
    ];
    // The host runs embind-jsi, so a language's packages bind through the adapter React Native links.
    const extraSources = languageLink.sources('native');
    return { libs, linkArgs, extraSources };
}
