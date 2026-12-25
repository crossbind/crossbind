import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { run } from './exec.mjs';
import { pinned } from './versions.mjs';

// What every measured project shares: its files, its packages, its builds and their sizes.
const ROOT = path.resolve(import.meta.dirname, '../.work');
export const folderOf = (study, name) => path.join(ROOT, study, name);

export function write(work, files) {
    for (const [file, text] of Object.entries(files)) {
        const target = path.join(work, file);
        fs.mkdirSync(path.dirname(target), { recursive: true });
        fs.writeFileSync(target, text);
    }
}
export const remove = (work, patterns) => patterns.flatMap((pattern) => fs.globSync(pattern, { cwd: work }))
    .forEach((file) => fs.rmSync(path.join(work, file), { recursive: true, force: true }));
export const editJson = (work, file, edit) => write(work, { [file]: `${JSON.stringify(edit(JSON.parse(fs.readFileSync(path.join(work, file), 'utf8'))), null, 2)}\n` });
export function edit(work, file, from, to) {
    const text = fs.readFileSync(path.join(work, file), 'utf8');
    if (!text.includes(from)) throw new Error(`${file} no longer has ${from}`);
    write(work, { [file]: text.replace(from, to) });
}

// A HOME beside the project, so that no cache of an earlier run counts and no tool writes into the user's. npm's cache,
// Docker's login and rustup's toolchains stay the user's.
export const ownHome = (work) => ({
    HOME: path.join(path.dirname(work), 'home'),
    npm_config_cache: path.join(os.homedir(), '.npm'),
    DOCKER_CONFIG: path.join(os.homedir(), '.docker'),
    RUSTUP_HOME: process.env.RUSTUP_HOME ?? path.join(os.homedir(), '.rustup'),
});
// One HOME for a study's projects, where no build is timed: its tools then download their caches once.
export const sharedHome = (study) => ownHome(folderOf(study, 'app'));
export const bin = (work, tool) => path.join(work, 'node_modules/.bin', tool);
export const runIn = (work, tool, args, env) => run(bin(work, tool), args, { cwd: work, env: { ...ownHome(work), ...env } });

// Runs a tool's own project generator, which makes the folder `work`: a package npx runs, or the path of a program.
export async function scaffold(work, generator, args, env) {
    const folder = path.dirname(work);
    fs.rmSync(folder, { recursive: true, force: true });
    fs.mkdirSync(path.join(folder, 'home'), { recursive: true });
    // Without a package of its own the folder is the repository's to npx, which then looks for the generator there.
    write(folder, { 'package.json': '{}\n' });
    const [command, ...first] = path.isAbsolute(generator[0]) ? generator : ['npx', '-y', ...generator];
    await run(command, [...first, ...args], { cwd: folder, env: { ...ownHome(work), ...env } });
}
// A project of a tool that has no generator: a package with the files its documentation asks for.
export function create(work, files, manifest = {}) {
    fs.rmSync(path.dirname(work), { recursive: true, force: true });
    fs.mkdirSync(ownHome(work).HOME, { recursive: true });
    write(work, { 'package.json': `${JSON.stringify({ name: path.basename(work), private: true, ...manifest }, null, 2)}\n`, ...files });
}
// npm builds a project's `binding.gyp` as it installs its packages, unless `isBuilt` is false.
export async function install(work, { packages = [], devPackages = [], isBuilt = true } = {}) {
    const npm = (args) => run('npm', ['install', '--no-audit', '--no-fund', ...(isBuilt ? [] : ['--ignore-scripts']), ...args], { cwd: work, env: ownHome(work) });
    await npm([]);
    if (packages.length) await npm(['--save-exact', ...packages.map(pinned)]);
    if (devPackages.length) await npm(['--save-dev', '--save-exact', ...devPackages.map(pinned)]);
}
export const versionsOf = (work, names) => Object.fromEntries(names.map((name) => [
    name, JSON.parse(fs.readFileSync(path.join(work, 'node_modules', name, 'package.json'), 'utf8')).version,
]));

export function only(work, pattern) {
    const files = fs.globSync(pattern, { cwd: work });
    if (files.length !== 1) throw new Error(`${path.join(work, pattern)} matches ${files.length} files, not one`);
    return path.join(work, files[0]);
}
export const sizeOf = (file) => fs.statSync(file).size;
// What a browser downloads of a build's scripts and modules.
export function gzipOf(work, pattern) {
    const files = fs.globSync(pattern, { cwd: work });
    if (!files.length) throw new Error(`${path.join(work, pattern)} matches no file`);
    return files.reduce((sum, file) => sum + zlib.gzipSync(fs.readFileSync(path.join(work, file)), { level: 9 }).length, 0);
}
