import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execCommandSync } from '../lib/command.mjs';

export function sha512Integrity(file) {
    return `sha512-${crypto.createHash('sha512').update(fs.readFileSync(file)).digest('base64')}`;
}

// A second plan at the same commit can select a different set of packages as npm state changes.
export function readApprovedTrain(artifactRoot, planPath) {
    const manifest = JSON.parse(fs.readFileSync(path.join(artifactRoot, 'workspace-release-artifacts.json'), 'utf8'));
    if (manifest.planIntegrity !== sha512Integrity(planPath)) throw new Error('The assembled train does not match the approved plan.');
    return manifest;
}

export function inspectWorkspaceTarball({ tarball, expectedName, expectedVersion, run = execCommandSync }) {
    const absolute = path.resolve(tarball);
    if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) throw new Error(`Workspace release tarball does not exist: ${absolute}`);
    let manifest;
    try {
        manifest = JSON.parse(run('tar', ['-xOf', absolute, 'package/package.json'], { encoding: 'utf8' }));
    } catch (error) {
        throw new Error(`Cannot read package/package.json from ${absolute}: ${error.message}`, { cause: error });
    }
    if (manifest.name !== expectedName || manifest.version !== expectedVersion) {
        throw new Error(
            `${absolute}: packed identity is ${manifest.name ?? '(missing)'}@${manifest.version ?? '(missing)'}, ` +
                `expected ${expectedName}@${expectedVersion}.`,
        );
    }
    const workspaceReferences = ['dependencies', 'optionalDependencies', 'peerDependencies'].flatMap((field) =>
        Object.entries(manifest[field] ?? {})
            .filter(([, range]) => String(range).startsWith('workspace:'))
            .map(([name]) => `${field}.${name}`),
    );
    if (workspaceReferences.length) {
        throw new Error(`${absolute}: pnpm did not resolve workspace protocol references: ${workspaceReferences.join(', ')}.`);
    }
    return { tarball: absolute, integrity: sha512Integrity(absolute), manifest };
}

// A target whose libraries an ignore file leaves out is published all the same, and links nothing. A package whose own
// `files` leaves out all of dist/prebuilt ships what it built from them alone, as a ready-made command does.
function assertLibrariesPacked({ packageDirectory, manifest, files = [] }) {
    const packed = new Set(files.map((file) => file.path));
    if (manifest.files && !files.some((file) => file.path.startsWith('dist/prebuilt/'))) return;
    const prebuilt = path.join(packageDirectory, 'dist', 'prebuilt');
    for (const target of fs.existsSync(prebuilt) ? fs.readdirSync(prebuilt) : []) {
        const folder = path.join(prebuilt, target, 'lib');
        const libraries = fs.existsSync(folder) ? fs.readdirSync(folder, { withFileTypes: true }).filter((entry) => !entry.isDirectory()) : [];
        const lib = `dist/prebuilt/${target}/lib`;
        if (libraries.length && !libraries.some((entry) => packed.has(`${lib}/${entry.name}`))) {
            throw new Error(`${manifest.name}: the tarball has no library of ${lib}; see the package's .npmignore and files.`);
        }
    }
}

export function packWorkspacePackage({ root, packagePath, expectedName, expectedVersion, artifactDirectory, run = execCommandSync }) {
    fs.mkdirSync(artifactDirectory, { recursive: true });
    const packageDirectory = path.resolve(root, packagePath);
    const packed = JSON.parse(
        run('pnpm', ['--dir', packageDirectory, 'pack', '--json', '--pack-destination', artifactDirectory], {
            cwd: root,
            encoding: 'utf8',
            env: npmCacheEnvironment(),
            maxBuffer: 64 * 1024 * 1024,
        }),
    );
    if (packed?.name !== expectedName || packed?.version !== expectedVersion || !packed?.filename) {
        throw new Error(`pnpm pack returned an unexpected result for ${expectedName}@${expectedVersion}: ${JSON.stringify(packed)}`);
    }
    const inspected = inspectWorkspaceTarball({ tarball: packed.filename, expectedName, expectedVersion, run });
    assertLibrariesPacked({ packageDirectory, manifest: inspected.manifest, files: packed.files });
    return { ...inspected, pack: packed };
}

export function inspectCrossbindTarball(tarball) {
    const absolute = path.resolve(tarball);
    if (!fs.existsSync(absolute) || !fs.statSync(absolute).isFile()) {
        throw new Error(`Crossbind release tarball does not exist: ${absolute}`);
    }
    return { tarball: absolute, integrity: sha512Integrity(absolute) };
}

function npmCacheEnvironment() {
    return {
        ...process.env,
        NPM_CONFIG_CACHE: process.env.NPM_CONFIG_CACHE ?? path.join(os.tmpdir(), 'crossbind-npm-cache'),
    };
}

// As every workspace package: pnpm pack writes crossbind's workspace:* pins as the exact versions. A package of the
// workspace crossbind depends on is packed beside it: a train publishes the two together, so until then the registry
// has none of that version for the smoke test to install.
export function packCrossbind({ root, artifactDirectory, workspace, run = execCommandSync }) {
    const packagePath = path.join('core', 'crossbind');
    const { version, dependencies = {} } = JSON.parse(fs.readFileSync(path.join(root, packagePath, 'package.json'), 'utf8'));
    const byName = new Map(workspace.map((candidate) => [candidate.name, candidate]));
    const visited = new Set(['crossbind']);
    function packDependencies(owner, required = {}) {
        for (const [name, range] of Object.entries(required)) {
            if (!range.startsWith('workspace:') || visited.has(name)) continue;
            const own = byName.get(name);
            if (!own) throw new Error(`${owner} depends on ${name} of the workspace, which is no publishable package of it.`);
            visited.add(name);
            packDependencies(name, own.manifest?.dependencies);
            packWorkspacePackage({ root, packagePath: own.path, expectedName: name, expectedVersion: own.version, artifactDirectory, run });
        }
    }
    packDependencies('crossbind', dependencies);
    return packWorkspacePackage({ root, packagePath, expectedName: 'crossbind', expectedVersion: version, artifactDirectory, run });
}

// Install the same dependency tree the train packed, even before those versions reach npm.
// Leave optional packages to npm, which checks the host OS before installing them.
function dependencyTarballs(tarball, run) {
    const files = new Set([tarball]);
    for (const file of files) {
        const { dependencies = {} } = JSON.parse(run('tar', ['-xOf', file, 'package/package.json'], { encoding: 'utf8' }));
        for (const [name, range] of Object.entries(dependencies)) {
            if (!/^@crossbind\/[\w.-]+$/.test(name) || !/^[~^]?\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?$/.test(range)) continue;
            const version = range.replace(/^[~^]/, '');
            const sibling = path.join(path.dirname(file), `${name.slice(1).replace('/', '-')}-${version}.tgz`);
            if (fs.existsSync(sibling)) files.add(sibling);
        }
    }
    return [...files];
}

function publicInstallEnvironment(directory) {
    const environment = npmCacheEnvironment();
    for (const name of ['NODE_AUTH_TOKEN', 'NPM_TOKEN', 'GH_TOKEN', 'GITHUB_TOKEN']) delete environment[name];
    const userConfig = path.join(directory, 'empty-user-npmrc');
    fs.writeFileSync(userConfig, 'registry=https://registry.npmjs.org\n');
    environment.NPM_CONFIG_USERCONFIG = userConfig;
    environment.npm_config_userconfig = userConfig;
    return environment;
}

export function smokeTestCrossbindTarball({ tarball, expectedVersion, temporaryRoot, run = execCommandSync }) {
    const artifact = inspectCrossbindTarball(tarball);
    const ownsTemporaryRoot = !temporaryRoot;
    const directory = temporaryRoot ?? fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-tarball-smoke-'));
    fs.mkdirSync(directory, { recursive: true });
    fs.writeFileSync(
        path.join(directory, 'package.json'),
        `${JSON.stringify({ name: 'crossbind-release-smoke', private: true, version: '0.0.0' }, null, 2)}\n`,
    );
    const environment = publicInstallEnvironment(directory);
    const options = { cwd: directory, encoding: 'utf8', env: environment, maxBuffer: 16 * 1024 * 1024 };

    try {
        const tarballs = dependencyTarballs(artifact.tarball, run);
        run('npm', ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--package-lock=false', ...tarballs], options);
        const installedRoot = path.join(directory, 'node_modules', 'crossbind');
        const installedManifest = JSON.parse(fs.readFileSync(path.join(installedRoot, 'package.json'), 'utf8'));
        if (installedManifest.name !== 'crossbind' || installedManifest.version !== expectedVersion) {
            throw new Error(
                `Installed tarball identity is ${installedManifest.name}@${installedManifest.version}, ` + `expected crossbind@${expectedVersion}.`,
            );
        }

        const cliVersion = run(process.execPath, [path.join(installedRoot, installedManifest.bin.crossbind), '--version'], options).trim();
        if (cliVersion !== expectedVersion) {
            throw new Error(`Installed crossbind CLI reports ${cliVersion || '(empty)'}, expected ${expectedVersion}.`);
        }

        const smokeModule = [
            "const { default: crossbind } = await import('crossbind');",
            "if (typeof crossbind !== 'function') throw new Error('top-level ESM API did not load');",
            "if (typeof crossbind().apply !== 'function') throw new Error('crossbind() found none of its own integrations');",
            "const { createRequire } = await import('node:module');",
            "const load = createRequire(import.meta.resolve('crossbind'));",
            "const web = load('@crossbind/extension-wasm').default().platform.image;",
            "const android = load('@crossbind/extension-android').default().platform.image;",
            "for (const entry of ['crossbind/kit', 'crossbind/runtime/licenses.js']) await import(entry);",
            'if (!/^ghcr\\.io\\/crossbind\\/web@sha256:[0-9a-f]{64}$/.test(web)) throw new Error(`bad web digest ref: ${web}`);',
            'if (!/^ghcr\\.io\\/crossbind\\/android@sha256:[0-9a-f]{64}$/.test(android)) throw new Error(`bad android digest ref: ${android}`);',
        ].join('\n');
        run(process.execPath, ['--input-type=module', '--eval', smokeModule], options);
        return { ...artifact, package: installedManifest.name, version: installedManifest.version };
    } finally {
        if (ownsTemporaryRoot) fs.rmSync(directory, { recursive: true, force: true });
    }
}
