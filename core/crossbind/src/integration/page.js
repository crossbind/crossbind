import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import assertPageFolder from './pageFolder.js';

// The page this run of a tool makes. Alone a tool makes a browser's. One the core started for an output or a preview finds
// here what that page is made with, and says here where it wrote it.
const asked = JSON.parse(process.env.CROSSBIND_PAGE ?? '{}');

// The page's own crossbind.js, where its native code runs outside the page; else the module linked for a browser.
export const glue = asked.glue ?? null;
export const target = asked.target ? { ...asked.target, output: asked.output } : null;
export const hasHost = asked.hasHost === true;

const WASM_FILES = ['crossbind.wasm', 'crossbind.data.txt'];

let isSaid = false;

const ASKED = JSON.stringify([asked.glue, asked.target, asked.output, hasHost, asked.platform, asked.replaced]);
export default Object.freeze({
    // One project's page for a browser, for an app and for a preview differ, and a tool may keep what it built of one for the next.
    id: crypto.createHash('sha256').update(ASKED).digest('hex').slice(0, 12),
    // What process.env.CROSSBIND_PLATFORM is in the page, as code.
    platform: asked.platform ?? 'undefined',
    // What an import gives in place of its package, by the import's name.
    replaced: Object.freeze({ ...asked.replaced }),
    // Says which folder the tool's own config names, before anything empties it or writes there, and gives the one for this
    // page. A tool that writes nowhere else goes on with its own.
    into(folder) {
        if (asked.outDir) assertPageFolder(path.resolve(folder), asked);
        isSaid = true;
        return asked.dir ?? folder;
    },
    // Where the page is once this run has ended. The author of an integration hears of a folder it never said in the first build,
    // and not whoever has files there. A tool that empties no folder leaves the wasm of an earlier browser's page there, which a
    // page with a glue of its own has no use for.
    written(dir) {
        if (!isSaid) throw new Error("crossbind: this tool's integration wrote the page and had not said its folder: api.page.into(folder) comes before anything is written.");
        if (asked.glue) WASM_FILES.forEach((name) => fs.rmSync(path.join(dir, name), { force: true }));
        if (asked.record) fs.writeFileSync(asked.record, JSON.stringify({ dir: path.resolve(dir) }));
    },
    // Where the tool's dev server has the page, for a config that moves it from the server's root.
    served(at) {
        if (!asked.record || asked.dir) return;
        // Keep the address of the local server even when a public path is an absolute URL.
        const { pathname } = new URL(at, 'http://localhost/');
        fs.writeFileSync(asked.record, JSON.stringify({ at: '/' + pathname.replace(/^\/+/, '') }));
    },
});
