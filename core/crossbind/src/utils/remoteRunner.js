import fs from 'node:fs';
import path from 'node:path';
import { DOCKER_BASE } from './replaceBasePathForDocker.js';
import { languageHeaders, languages } from './languages.js';

// Only native inputs travel to the runner; the application's JavaScript and credential files stay on the
// machine. A language's build folder, as cargo's target folder, stays on the runner, and only the static libraries
// crossbind links come back from it: the runner takes one such rule.
export const REMOTE_EXCLUDE_RULES = Object.freeze({
    dirs: Object.freeze(['node_modules', '.git']),
    files: Object.freeze(['.env', '.env.*', '.npmrc', '.yarnrc', '.yarnrc.yml', '.netrc']),
    extensions: Object.freeze(['.js', '.mjs', '.cjs', '.ts', '.mts', '.cts', '.jsx', '.tsx']),
    serverOnly: languages().map(({ serverOnly }) => serverOnly).find(Boolean),
});

const isInside = (rel, root) => root === '.' || rel === root || rel.startsWith(`${root}/`);

// Null for a folder outside the base: a package there travels as a mount of its own (run/step.js), in whole.
function relativeToBase(base, folder) {
    const rel = path.relative(base, folder);
    if (rel.startsWith('..') || path.isAbsolute(rel)) return null;
    return rel.split(path.sep).join('/') || '.';
}

function foldNested(roots) {
    const unique = [...new Set(roots)].sort((a, b) => a.length - b.length);
    return unique.filter((root, i) => !unique.slice(0, i).some((outer) => isInside(root, outer)));
}

// A file the command line names may include its neighbours (`#include "../include/x.h"`), so unless a
// configured folder holds it, the package that holds it travels: the nearest folder below the base with a
// package.json. Its JavaScript stays behind, as everywhere else.
function packageOf(base, configured, file) {
    if (configured.some((root) => isInside(relativeToBase(base, file), root))) return file;
    for (let dir = path.dirname(file); ![null, '.'].includes(relativeToBase(base, dir)); dir = path.dirname(dir)) {
        if (fs.existsSync(path.join(dir, 'package.json'))) return dir;
    }
    return file;
}

// What a toolchain step may read (inputRoots) and where it writes (outputRoots), relative to paths.base,
// the folder a local docker run mounts. `extraInputs` are only read (a file the link names);
// `extraOutputs` are read and written, like a crate's folder and its Cargo.lock.
export function remoteRoots(config, { extraInputs = [], extraOutputs = [] } = {}) {
    const { paths, allDependencies = [] } = config;
    const relOf = (folder) => relativeToBase(paths.base, folder);
    const isBelowBase = (folder) => Boolean(folder) && relOf(folder) !== null;
    const dependencyFolders = allDependencies.flatMap((d) => [d.paths.output, ...(d.paths.native ?? []), ...languageHeaders(d, config).dirs]);
    const configured = [...(paths.native ?? []), ...languageHeaders(config).dirs, paths.cache, paths.output, `${paths.cli}/assets`, ...dependencyFolders].filter(isBelowBase).map(relOf);
    const outputs = [paths.cache, paths.output, ...extraOutputs].filter(isBelowBase).map(relOf);
    return {
        inputRoots: foldNested([...configured, ...extraInputs.filter(isBelowBase).map((file) => relOf(packageOf(paths.base, configured, file))), ...outputs]),
        outputRoots: foldNested(outputs),
    };
}

export function baseMount(config, extra = {}) {
    return { host: config.paths.base, container: DOCKER_BASE, ...remoteRoots(config, extra) };
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A preload is `file@/target`, but pnpm's folders and scoped packages have an @ in their own names: a path is cut
// at an @ only when nothing exists at it whole, and never down to the folder an @name is in.
function existingPath(base, candidate) {
    if (fs.existsSync(candidate)) return candidate;
    for (let at = candidate.lastIndexOf('@'); at > base.length; at = candidate.lastIndexOf('@', at - 1)) {
        const file = candidate.slice(0, at);
        if (!file.endsWith('/') && fs.existsSync(file)) return file;
    }
    return null;
}

// Paths a command line names below the base (a source the link adds, an include folder, a preload file)
// travel even when no configured folder holds them. The base itself is never one: it would send everything.
export function referencedPaths(base, values) {
    const pattern = new RegExp(`${escapeRegExp(base)}(?:/[^=;:,'"\\s]*)?`, 'g');
    const found = values.flatMap((value) => String(value).match(pattern) ?? []);
    return [...new Set(found.map((candidate) => existingPath(base, candidate)))].filter((file) => file && file !== base);
}
