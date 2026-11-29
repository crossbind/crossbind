import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';

// The config names Vite looks for, one of which a project whose page Vite builds with crossbind() has.
const CONFIGS = ['js', 'mjs', 'ts', 'cjs', 'mts', 'cts'].map((ext) => `vite.config.${ext}`);
// The options `vite build` takes, which an upload hands Vite with the command line's others: a publisher takes none.
const BUILD_OPTIONS = [
    'app', 'assetsDir', 'assetsInlineLimit', 'base', 'clearScreen', 'config', 'configLoader', 'debug', 'emptyOutDir', 'filter',
    'logLevel', 'manifest', 'minify', 'mode', 'outDir', 'profile', 'sourcemap', 'ssr', 'ssrManifest', 'target', 'watch',
];

// Vite's CLI beside the entry of the package vite resolves to, where Vite keeps it and vite-plus-core too, whose vp runs
// it from there. An entry outside the package is another one's, which a lookup past it found.
function cliBesideEntry(require, packageDir) {
    try {
        const entry = require.resolve('vite');
        const cli = path.join(path.dirname(entry), 'cli.js');
        return entry.startsWith(`${packageDir}${path.sep}`) && fs.existsSync(cli) ? cli : null;
    } catch {
        return null;
    }
}

// The vite command of the package vite resolves to in the project. A workspace can map vite to a package of Vite's API
// alone, as vite-plus maps it to vite-plus-core, which keeps Vite's CLI beside its entry.
function viteCli(project) {
    const require = createRequire(path.join(project, 'package.json'));
    let manifestPath;
    try {
        manifestPath = require.resolve('vite/package.json');
    } catch {
        throw new Error("crossbind: crossbind app builds the app's page with the project's Vite, which the project does not have. Add vite to it, with crossbind() among its config's plugins, as the desktop-app template has them.");
    }
    const { name, version, bin } = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    if (bin?.vite) return path.join(path.dirname(manifestPath), bin.vite);
    const cli = cliBesideEntry(require, path.dirname(manifestPath));
    if (!cli) {
        throw new Error(`crossbind: crossbind app runs the project's Vite, and its vite resolves to ${name} ${version}, which has neither a vite command nor Vite's cli.js beside its entry. Have vite resolve to Vite itself for the project, with an override where its workspace maps vite to another package.`);
    }
    return cli;
}

// What crossbind app runs: `vite` for dev, `vite build` for a build, each with the command line's other options. Vite's
// dev server opens the app itself, and takes crossbind app preview.
export default Object.freeze({
    owns: ({ project }) => CONFIGS.some((name) => fs.existsSync(path.join(project, name))),
    command: (action, args, { project }) => ({ script: viteCli(project), args: action === 'build' ? ['build', ...args] : args }),
    options: BUILD_OPTIONS,
    previews: true,
});
