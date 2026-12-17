import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execCommandSync } from '../../../scripts/lib/command.mjs';
import { PACKAGES } from '../compiler/packages.js';

// The node_modules a playground project builds with. The compiler image and the site's prebuilt samples both build on
// these, so an unedited sample's module is the one a compile would make.

const REPO_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const CLI_DIR = path.join(REPO_DIR, 'core', 'crossbind');
// The extensions a project's config lists: cargo and conan for its crates and its Conan packages, cpp for its C and C++
// headers, rust for its Rust.
const LISTED_EXTENSIONS = Object.freeze(['cargo', 'conan', 'cpp', 'rust']);
// The lockfile and the settings it was resolved under: the overrides and the release-age policy.
const WORKSPACE_FILES = ['package.json', 'pnpm-workspace.yaml', 'pnpm-lock.yaml'];
// What pnpm records of an install, with timestamps: nothing needs it, and the image hash must not move with it.
const PNPM_STATE = ['.modules.yaml', '.pnpm-workspace-state-v1.json'];
// The compiler image's: linux on either CPU. Without them a deploy is for the machine it runs on.
export const IMAGE_PLATFORMS = Object.freeze(['--os', 'linux', '--cpu', 'x64', '--cpu', 'arm64']);
// cpp's optional dependency on the workspace's bridge-tools, with which it makes every bridge on a Mac.
const BRIDGE_TOOLS = '@crossbind/bridge-tools';
const BRIDGE_TOOLS_DIR = path.join(REPO_DIR, 'tooling', 'bridge-tools');
// crossbind's dependencies on its own extensions, as the integration vite, which are packages of the workspace too.
const OWN_EXTENSION = /^@crossbind\/extension-(.+)$/;
const CLI_IMPORTER = '\n  core/crossbind:\n';

// A language in the template can import another extension without the project's config listing it.
export function templateExtensions() {
    const names = new Set(LISTED_EXTENSIONS);
    for (const name of names) {
        const file = path.join(REPO_DIR, 'extensions', name, 'package.json');
        const { dependencies } = JSON.parse(fs.readFileSync(file, 'utf8'));
        for (const dependency of Object.keys(dependencies ?? {})) {
            const match = OWN_EXTENSION.exec(dependency);
            if (match) names.add(match[1]);
        }
    }
    return [...names];
}

// Resolve npm dependencies of the entire template against the workspace lockfile.
function lockedDependencies(lock) {
    return templateExtensions().flatMap((name) => {
        const { dependencies = {} } = JSON.parse(fs.readFileSync(path.join(REPO_DIR, 'extensions', name, 'package.json'), 'utf8'));
        const start = lock.indexOf(`\n  extensions/${name}:\n`);
        const importer = lock.slice(start, lock.indexOf('\n\n', start));
        return Object.keys(dependencies).filter((dependency) => !OWN_EXTENSION.test(dependency)).map((dependency) => {
            const version = importer.split(`\n      ${dependency}:\n`)[1]?.match(/^ {8}specifier: .*\n {8}version: (\S+)/)?.[1];
            const integrity = version && lock.split(`\n  ${dependency}@${version}:\n`)[1]?.match(/^ {4}resolution: \{integrity: (\S+)\}/)?.[1];
            if (start === -1 || !integrity) throw new Error(`crossbind: pnpm-lock.yaml resolves ${dependency} for @crossbind/extension-${name} otherwise than node-modules.mjs expects.`);
            return { name: dependency, version, integrity };
        });
    });
}

// Follow production edges only. The CLI owns both extensions and core packages,
// and a provider can bring another workspace package that the CLI never names.
export function compilerPackages() {
    const packages = new Map();
    function visit(dir) {
        const { dependencies = {} } = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
        for (const [name, range] of Object.entries(dependencies)) {
            if (!range.startsWith('workspace:')) continue;
            let pkg = packages.get(name);
            if (!pkg) {
                const match = /^@crossbind\/(extension|core)-([a-z0-9-]+)$/.exec(name);
                if (!match) throw new Error(`crossbind: unknown workspace dependency ${name} in ${dir}.`);
                const folder = (match[1] === 'extension' ? 'extensions/' : 'core/') + match[2];
                pkg = { name, folder };
                packages.set(name, pkg);
                visit(path.join(REPO_DIR, folder));
            }
            if (dir === CLI_DIR) {
                const link = path.posix.relative('core/crossbind', pkg.folder);
                pkg.lock = `      '${name}':\n        specifier: ${range}\n        version: link:${link}\n`;
            }
        }
    }
    visit(CLI_DIR);
    return [...packages.values()];
}

// Remove local links: a deploy takes a workspace package injected, and then records the folder it came from, which
// is another for every deploy.
function withoutLocalLinks(workspace, cli, extensions) {
    const lockfile = path.join(workspace, 'pnpm-lock.yaml');
    const lock = extensions.reduce((text, { name, lock: entry }) => {
        const at = text.indexOf(entry, text.indexOf(CLI_IMPORTER));
        if (at === -1) throw new Error(`crossbind: pnpm-lock.yaml lists ${name} for crossbind otherwise than node-modules.mjs expects.`);
        return `${text.slice(0, at)}${text.slice(at + entry.length)}`;
    }, fs.readFileSync(lockfile, 'utf8'));
    fs.writeFileSync(lockfile, lock);
    const names = extensions.map(({ name }) => name);
    const manifestFile = path.join(cli, 'package.json');
    const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
    const dependencies = Object.fromEntries(Object.entries(manifest.dependencies).filter(([name]) => !names.includes(name)));
    fs.writeFileSync(manifestFile, JSON.stringify({ ...manifest, dependencies }, null, 4));
}

// One of them in the deployed crossbind, as npm would lay out what its package publishes, with its version. What it
// depends on is another of them, which comes the same way.
export function addWorkspacePackage(target, { name, folder }, own) {
    const source = path.join(REPO_DIR, folder);
    const manifest = JSON.parse(fs.readFileSync(path.join(source, 'package.json'), 'utf8'));
    const others = Object.keys(manifest.dependencies ?? {}).filter((dependency) => !own.includes(dependency));
    if (others.length) throw new Error(`crossbind: ${name} depends on ${others.join(', ')}, which node-modules.mjs installs none of.`);
    fs.globSync(['package.json', 'LICENSE', 'README.md', ...(manifest.files ?? ['cpp', 'js'])], { cwd: source })
        .forEach((entry) => fs.cpSync(path.join(source, entry), path.join(target, 'node_modules', name, entry), { recursive: true }));
    return [name, manifest.version];
}

// crossbind from this repository with every version the workspace lockfile pins; hoisted lays the packages out as npm
// does, and no install script runs. pnpm deploys from a lockfile only with injected workspace packages, of which
// the copy leaves crossbind none. It records its settings as the install state of the workspace it runs in, after which
// pnpm would reinstall that workspace before running a script, so it runs in a copy holding the lockfile, its settings
// and crossbind alone.
export function deployCli(target, platforms = []) {
    const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-cli-'));
    const cli = path.join(workspace, path.relative(REPO_DIR, CLI_DIR));
    const packages = compilerPackages();
    const direct = packages.filter(pkg => pkg.lock);
    try {
        WORKSPACE_FILES.forEach((file) => fs.copyFileSync(path.join(REPO_DIR, file), path.join(workspace, file)));
        fs.cpSync(CLI_DIR, cli, { recursive: true, filter: (source) => path.basename(source) !== 'node_modules' });
        withoutLocalLinks(workspace, cli, direct);
        execCommandSync('pnpm', [
            '--silent', '--filter', 'crossbind', 'deploy', '--prod', '--frozen-lockfile', '--ignore-scripts',
            '--config.inject-workspace-packages=true', '--config.node-linker=hoisted', ...platforms, target,
        ], { cwd: cli, stdio: 'inherit' });
    } finally {
        fs.rmSync(workspace, { recursive: true, force: true });
    }
    PNPM_STATE.forEach((file) => fs.rmSync(path.join(target, 'node_modules', file), { force: true }));
    // crossbind finds its own extensions by its manifest's dependencies, so each is named there again, by its version.
    const deployed = JSON.parse(fs.readFileSync(path.join(target, 'package.json'), 'utf8'));
    const own = [...packages.map(pkg => pkg.name), ...Object.keys(deployed.dependencies ?? {})];
    const added = packages.map(pkg => addWorkspacePackage(target, pkg, own)).filter(([name]) => direct.some(pkg => pkg.name === name));
    const manifestFile = path.join(target, 'package.json');
    const manifest = JSON.parse(fs.readFileSync(manifestFile, 'utf8'));
    const dependencies = Object.fromEntries(Object.entries({ ...manifest.dependencies, ...Object.fromEntries(added) }).sort(([a], [b]) => (a < b ? -1 : 1)));
    fs.writeFileSync(manifestFile, JSON.stringify({ ...manifest, dependencies }, null, 4));
}

// The pinned beta.88 ports supply the archives and their license and version metadata.
// They predate the root descriptor. Use the build interface of this CLI alongside those files.
export function installPortDescriptor(target, port) {
    const dir = path.join(target, port.extension);
    const manifest = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    if (manifest.exports?.['.'] || manifest.main) return;
    const base = path.join(REPO_DIR, 'extensions', port.name, 'base');
    fs.copyFileSync(path.join(base, 'index.js'), path.join(dir, 'index.js'), fs.constants.COPYFILE_EXCL);
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ ...manifest, main: './index.js' }, null, 4));
}

export function unpackModule(file, target, name, packages) {
    const dir = path.join(target, name);
    fs.mkdirSync(dir, { recursive: true });
    // For every port version, use the descriptor's archives and includes directly. The packaged
    // CMake file duplicates those paths under a target name which can differ (z in beta.88, zlib now).
    // Revisit this if ports start shipping additional link or compile settings in that file.
    const port = packages.find(pkg => pkg.source === 'port' && pkg.package === name);
    const exclude = port ? ['--exclude=package/dist/prebuilt/CMakeLists.txt'] : [];
    // beta.88's TurboJPEG embeds an unprefixed z_errmsg. Keep the manifest and license.
    // The image builds this package once with the fixed descriptor before warming the template.
    if (port?.name === 'jpegturbo' && port.version === '2.0.0-beta.88') {
        exclude.push('--exclude=package/dist', '--exclude=package/crossbind.config.js');
    }
    execFileSync('tar', ['-xzf', file, '-C', dir, '--strip-components=1', ...exclude]);
}

// The ports among `packages` (compiler/packages.js), packed from npm at their pinned version and refused unless npm's
// integrity is the one the catalog pins; from this repository, cargo, conan, cpp and rust, which the config lists
// (rust's package holds embind-rs), with what they depend on from npm as the workspace lockfile pins it.
export function packModules(target, { packages = PACKAGES, platforms = [] } = {}) {
    const packs = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-packs-'));
    const pack = (args, cwd) => JSON.parse(execCommandSync('npm', ['pack', ...args, '--json', '--ignore-scripts', '--pack-destination', packs], { cwd, encoding: 'utf8' }))[0];
    const unpack = (tarball, name) => unpackModule(path.join(packs, tarball), target, name, packages);
    const packPinned = ({ name, version, integrity }, pinner) => {
        const packed = pack([`${name}@${version}`]);
        if (packed.integrity !== integrity) throw new Error(`${name}@${version} is ${packed.integrity}; ${pinner} pins ${integrity}.`);
        unpack(packed.filename, name);
    };
    try {
        const tarballs = packages.flatMap(({ version, tarballs: own = [] }) => own.map((tarball) => ({ ...tarball, version })));
        tarballs.forEach((tarball) => packPinned(tarball, 'compiler/packages.js'));
        for (const port of packages.filter(pkg => pkg.source === 'port')) installPortDescriptor(target, port);
        // A port's config imports the configs of the ports it depends on; cpp, which every port depends on, is listed.
        const packed = new Set(tarballs.map(({ name }) => name));
        const listed = new Set(templateExtensions().map((name) => `@crossbind/extension-${name}`));
        const missing = [...packed]
            .flatMap((name) => Object.keys(JSON.parse(fs.readFileSync(path.join(target, name, 'package.json'), 'utf8')).dependencies ?? {}))
            .filter((dependency) => dependency.startsWith('@crossbind/extension-') && !packed.has(dependency) && !listed.has(dependency));
        if (missing.length) throw new Error(`compiler/packages.js lacks ${[...new Set(missing)].join(', ')}, which a port it lists depends on.`);
        for (const name of listed) unpack(pack([], path.join(REPO_DIR, 'extensions', OWN_EXTENSION.exec(name)[1])).filename, name);
        lockedDependencies(fs.readFileSync(path.join(REPO_DIR, 'pnpm-lock.yaml'), 'utf8')).forEach((dependency) => {
            packPinned(dependency, 'pnpm-lock.yaml');
            const others = Object.keys(JSON.parse(fs.readFileSync(path.join(target, dependency.name, 'package.json'), 'utf8')).dependencies ?? {});
            if (others.length) throw new Error(`crossbind: ${dependency.name} depends on ${others.join(', ')}, which node-modules.mjs installs none of.`);
        });
    } finally {
        fs.rmSync(packs, { recursive: true, force: true });
    }
    // On a Mac cpp makes every bridge with bridge-tools, so the modules for this Mac take the workspace's.
    if (!platforms.length && process.platform === 'darwin') {
        ['package.json', 'index.js', 'dist'].filter((entry) => fs.existsSync(path.join(BRIDGE_TOOLS_DIR, entry))).forEach((entry) => {
            fs.cpSync(path.join(BRIDGE_TOOLS_DIR, entry), path.join(target, BRIDGE_TOOLS, entry), { recursive: true });
        });
    }
}
