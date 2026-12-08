import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import {
    afterEach, beforeEach, describe, expect, test, vi,
} from 'vitest';
import addExtension, { importNameOf, packageManagerOf, registryName } from '../src/actions/addExtension.js';

const APP_CONFIG = "export default {\n    target: { runtimeEnv: 'app' },\n};\n";
const EXTENSION = { crossbind: { extension: './crossbind.extension.js' } };

let root;
let project;
beforeEach(() => {
    root = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-add-')));
    project = path.join(root, 'app');
    fs.mkdirSync(project);
    fs.writeFileSync(path.join(project, 'package.json'), '{ "name": "app", "dependencies": {} }\n');
    fs.writeFileSync(path.join(project, 'crossbind.config.js'), APP_CONFIG);
    vi.spyOn(console, 'log').mockImplementation(() => {});
});
afterEach(() => {
    vi.restoreAllMocks();
    fs.rmSync(root, { recursive: true, force: true });
});

const configOf = (overrides = {}) => ({ target: { runtimeEnv: 'app' }, paths: { project, base: project, ...overrides } });
const readConfig = () => fs.readFileSync(path.join(project, 'crossbind.config.js'), 'utf8');

function addDependency(name, field = 'dependencies') {
    const pkg = JSON.parse(fs.readFileSync(path.join(project, 'package.json'), 'utf8'));
    fs.writeFileSync(path.join(project, 'package.json'), JSON.stringify({ ...pkg, [field]: { ...pkg[field], [name]: '^1.0.0' } }));
}

// A package's manifest and the module its crossbind.extension names, where that is a path of its own.
function installPackage(name, manifest = EXTENSION, dir = path.join(project, 'node_modules', name)) {
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, 'package.json'), JSON.stringify({ name, ...manifest }));
    const entry = manifest.crossbind?.extension;
    if (typeof entry === 'string' && /^\.\/[\w./-]+$/.test(entry) && !entry.includes('..')) {
        fs.mkdirSync(path.dirname(path.join(dir, entry)), { recursive: true });
        fs.writeFileSync(path.join(dir, entry), 'export default () => ({});\n');
    }
}

// A library's family package, whose descriptor names the platform packages its platforms.json lists.
function installLibrary(name, manifest, platforms) {
    const dir = upath.join(project, 'node_modules', name);
    installPackage(name, manifest, dir);
    fs.writeFileSync(upath.join(dir, 'platforms.json'), JSON.stringify(platforms));
    fs.writeFileSync(upath.join(dir, 'crossbind.extension.js'), LIBRARY_DESCRIPTOR);
}
const LIBRARY_DESCRIPTOR = "import platforms from './platforms.json' with { type: 'json' };\n\n"
    + "export default () => ({ name: 'tiff', contract: 11, root: import.meta.dirname, library: { platforms } });\n";

// A library's family package, whose descriptor names a platform package per platform, as a registry would give it.
const libraryManifests = (family, platforms, version = '1.0.0') => ({
    [family]: {
        manifest: { version, ...EXTENSION },
        platforms: Object.fromEntries(platforms.map((p) => [p, `${family}-${p}`])),
    },
    ...Object.fromEntries(platforms.map((p) => [`${family}-${p}`, { manifest: { version } }])),
});

const registry = (packages) => vi.fn((command, args) => {
    (Array.isArray(args) ? args : command.split(' ').slice(1)).slice(1).forEach((spec) => {
        const name = spec.replace(/(.)@.*$/, '$1');
        const { manifest = EXTENSION, platforms } = packages[name];
        if (platforms) installLibrary(name, manifest, platforms);
        else installPackage(name, manifest);
        addDependency(name);
    });
    return { status: 0 };
});

// A package manager that installs the named package with the manifest given: into node_modules, and into package.json.
const installing = (name, manifest = EXTENSION, field = 'dependencies') => vi.fn(() => {
    installPackage(name, manifest);
    addDependency(name, field);
    return { status: 0 };
});

describe('crossbind add', () => {
    test("adds one an app has by having the host, which the app lists to set it, as shell({ openPath }) is", async () => {
        const spawn = installing('@crossbind/extension-shell');

        await addExtension('@crossbind/extension-shell', { config: configOf(), spawn, platform: 'darwin' });

        expect(readConfig()).toContain("import shell from '@crossbind/extension-shell/crossbind.extension.js';");
        expect(readConfig()).toContain('extensions: [shell()],');
    });

    test('adds none every project has by having crossbind, as its integration vite, and installs nothing', async () => {
        const spawn = vi.fn();

        await expect(addExtension('@crossbind/extension-vite@beta', { config: configOf(), spawn, platform: 'darwin' }))
            .rejects.toThrow('crossbind: every project has @crossbind/extension-vite by having crossbind, which brings it, so there is nothing to add.');
        expect(spawn).not.toHaveBeenCalled();
    });

    test('adds conan, which a project that declares Conan packages lists itself', async () => {
        const spawn = installing('@crossbind/extension-conan');

        await addExtension('@crossbind/extension-conan', { config: configOf(), spawn, platform: 'darwin' });

        expect(readConfig()).toContain("import conan from '@crossbind/extension-conan/crossbind.extension.js';");
        expect(readConfig()).toContain('extensions: [conan()],');
    });

    test('installs an extension with the manager of the lockfile nearest the project, then lists it', async () => {
        fs.writeFileSync(path.join(root, 'pnpm-lock.yaml'), '');
        const spawn = installing('@crossbind/extension-clipboard');

        const added = await addExtension('@crossbind/extension-clipboard', { config: configOf(), spawn, platform: 'darwin' });

        expect(spawn).toHaveBeenCalledWith('pnpm', ['add', '@crossbind/extension-clipboard'], { cwd: project, stdio: 'inherit' });
        expect(added).toMatchObject({ name: '@crossbind/extension-clipboard', identifier: 'clipboard', isListed: false });
        expect(readConfig()).toBe("import clipboard from '@crossbind/extension-clipboard/crossbind.extension.js';\n\nexport default {\n    extensions: [clipboard()],\n    target: { runtimeEnv: 'app' },\n};\n");
    });

    test('names the package by what the install adds to package.json, whatever the spec looks like', async () => {
        const fromPath = installing('crossbind-extension-wi-fi');
        expect(await addExtension('../crossbind-extension-wi-fi-0.1.0.tgz', { config: configOf(), spawn: fromPath, platform: 'linux', env: {} }))
            .toMatchObject({ name: 'crossbind-extension-wi-fi', identifier: 'wiFi' });
        expect(fromPath).toHaveBeenCalledWith('npm', ['install', '../crossbind-extension-wi-fi-0.1.0.tgz'], { cwd: project, stdio: 'inherit' });

        // An scp-like repository reads as the package git at version github.com:… to a registry's eye.
        const fromGit = installing('crossbind-extension-share', EXTENSION, 'devDependencies');
        expect(await addExtension('git@github.com:me/crossbind-extension-share.git', { config: configOf(), spawn: fromGit, env: {} }))
            .toMatchObject({ name: 'crossbind-extension-share', identifier: 'share' });
    });

    test('lists a package package.json has already without installing it again, and once', async () => {
        installing('crossbind-extension-greeter')();
        const spawn = vi.fn();

        const added = await addExtension('crossbind-extension-greeter', { config: configOf(), spawn });

        expect(spawn).not.toHaveBeenCalled();
        expect(added).toMatchObject({ identifier: 'greeter', isListed: false });
        expect(await addExtension('crossbind-extension-greeter', { config: configOf(), spawn })).toMatchObject({ isListed: true });
    });

    test('runs the package manager through a shell on Windows, where it is a .cmd file, and without one elsewhere', async () => {
        const windows = installing('crossbind-extension-greeter');
        await addExtension('crossbind-extension-greeter@1.2.0', { config: configOf(), spawn: windows, platform: 'win32', env: {} });
        expect(windows).toHaveBeenCalledWith('npm install crossbind-extension-greeter@1.2.0', { cwd: project, stdio: 'inherit', shell: true });

        const mac = vi.fn(() => ({ status: 0 }));
        await addExtension('crossbind-extension-greeter@^1.2.0', { config: configOf(), spawn: mac, platform: 'darwin', env: {} });
        expect(mac).toHaveBeenCalledWith('npm', ['install', 'crossbind-extension-greeter@^1.2.0'], { cwd: project, stdio: 'inherit' });
    });

    test.each(['&', '|', '<', '>', '^', '(', ')', '%', '!', '"', ';', ',', ' '])("stops before installing on Windows on a spec with %s, which its shell reads", async (character) => {
        const spawn = vi.fn();

        await expect(addExtension(`crossbind-extension-greeter${character}x`, { config: configOf(), spawn, platform: 'win32' }))
            .rejects.toThrow('on Windows crossbind add takes');
        expect(spawn).not.toHaveBeenCalled();
    });

    test('lists an extension in a project that is no app, as every project takes extensions', async () => {
        const added = await addExtension('crossbind-extension-greeter', { config: { ...configOf(), target: { runtimeEnv: 'browser' } }, spawn: installing('crossbind-extension-greeter'), env: {} });
        expect(added).toMatchObject({ identifier: 'greeter', isListed: false });
        expect(console.log).toHaveBeenLastCalledWith('crossbind: listed crossbind-extension-greeter in crossbind.config.js as greeter().');
    });

    test('stops before installing on a spec a package manager reads as an option', async () => {
        const spawn = vi.fn();

        await expect(addExtension('-g', { config: configOf(), spawn, platform: 'darwin' })).rejects.toThrow('-g is an option to a package manager');
        await expect(addExtension('--registry=https://example.com', { config: configOf(), spawn, platform: 'win32' })).rejects.toThrow('is an option');
        expect(spawn).not.toHaveBeenCalled();
    });

    test('stops when the install fails or its manager does not start, and lists nothing', async () => {
        const options = { config: configOf(), env: {}, platform: 'linux' };

        await expect(addExtension('crossbind-extension-greeter', { ...options, spawn: () => ({ status: 1 }) }))
            .rejects.toThrow('npm install crossbind-extension-greeter failed, so crossbind.config.js lists nothing new: install crossbind-extension-greeter yourself');
        await expect(addExtension('crossbind-extension-greeter', { ...options, spawn: () => ({ status: null, signal: 'SIGINT' }) })).rejects.toThrow('failed');
        await expect(addExtension('crossbind-extension-greeter', { ...options, spawn: () => ({ error: new Error('spawnSync npm ENOENT') }) }))
            .rejects.toThrow('npm did not start (spawnSync npm ENOENT)');
        expect(readConfig()).toBe(APP_CONFIG);
    });

    test('stops where the install added the package to another package.json than the project\'s', async () => {
        const spawn = vi.fn(() => ({ status: 0 }));

        await expect(addExtension('crossbind-extension-greeter', { config: configOf(), spawn, env: {} })).rejects
            .toThrow(`cannot tell which package crossbind-extension-greeter is, as ${path.join(project, 'package.json')} gained none`);
    });

    test('stops on a package that is no extension, naming how to remove it where this install added it', async () => {
        await expect(addExtension('left-pad', { config: configOf(), spawn: installing('left-pad', {}), env: {} }))
            .rejects.toThrow('left-pad is installed, but it is no crossbind extension: its package.json has no crossbind.extension. npm uninstall left-pad removes it.');
        addDependency('lodash');
        installPackage('lodash', {});
        await expect(addExtension('lodash@4', { config: configOf(), spawn: vi.fn(() => ({ status: 0 })), env: {} }))
            .rejects.toThrow(/no crossbind\.extension\.$/);
        await expect(addExtension('crossbind-extension-far', { config: configOf(), spawn: installing('crossbind-extension-far', { crossbind: { extension: '../../far.js' } }), env: {} }))
            .rejects.toThrow('is no module of its own');
        expect(readConfig()).toBe(APP_CONFIG);
    });

    test('stops on an extension whose module its package has not, or does not export, which the config could not import', async () => {
        const spawn = installing('crossbind-extension-greeter');
        const missing = vi.fn(() => {
            spawn();
            fs.rmSync(path.join(project, 'node_modules', 'crossbind-extension-greeter', 'crossbind.extension.js'));
            return { status: 0 };
        });
        await expect(addExtension('crossbind-extension-greeter', { config: configOf(), spawn: missing, env: {} })).rejects.toThrow(
            "crossbind: crossbind-extension-greeter's crossbind.extension names ./crossbind.extension.js, which its package has not, so crossbind.config.js lists nothing new. npm uninstall crossbind-extension-greeter removes it.",
        );
        const hidden = { ...EXTENSION, exports: { '.': './index.js' } };
        await expect(addExtension('crossbind-extension-hidden', { config: configOf(), spawn: installing('crossbind-extension-hidden', hidden), env: {} }))
            .rejects.toThrow("crossbind: crossbind-extension-hidden's package.json exports no ./crossbind.extension.js, which crossbind.config.js would import");
        expect(readConfig()).toBe(APP_CONFIG);
        // A string or a list exports the package's root alone, as conditions without paths do, and null keeps a path out.
        for (const exports of ['./index.js', ['./index.js'], { import: './index.js', require: './index.cjs' }, { './crossbind.extension.js': null, './*': './*' }]) {
            await expect(addExtension('crossbind-extension-hidden', { config: configOf(), spawn: installing('crossbind-extension-hidden', { ...EXTENSION, exports }), env: {} }))
                .rejects.toThrow("crossbind: crossbind-extension-hidden's package.json exports no ./crossbind.extension.js");
        }
        const patterned = { ...EXTENSION, exports: { '.': './index.js', './*.js': './*.js' } };
        expect(await addExtension('crossbind-extension-open', { config: configOf(), spawn: installing('crossbind-extension-open', patterned), env: {} }))
            .toMatchObject({ name: 'crossbind-extension-open', isListed: false });
    });

    test('gives the lines to write where the config cannot take them', async () => {
        fs.writeFileSync(path.join(project, 'crossbind.config.js'), 'export default makeConfig({});\n');

        await expect(addExtension('crossbind-extension-greeter', { config: configOf(), spawn: installing('crossbind-extension-greeter'), env: {} }))
            .rejects.toThrow("crossbind.config.js is no config crossbind can list it in safely: write import greeter from 'crossbind-extension-greeter/crossbind.extension.js' and extensions: [greeter()]");
    });

    test('lists nothing where the package lies outside paths.base, and lists it once paths.base takes it', async () => {
        // A workspace's package manager links a package in from a store beside the project.
        const store = path.join(root, 'store', 'crossbind-extension-greeter');
        const spawn = vi.fn(() => {
            installPackage('crossbind-extension-greeter', EXTENSION, store);
            fs.mkdirSync(path.join(project, 'node_modules'));
            fs.symlinkSync(store, path.join(project, 'node_modules', 'crossbind-extension-greeter'), 'dir');
            addDependency('crossbind-extension-greeter');
            return { status: 0 };
        });

        await expect(addExtension('crossbind-extension-greeter', { config: configOf(), spawn, env: {} }))
            .rejects.toThrow(`is in ${store}, outside paths.base, ${project}, which is all a build sees, so crossbind.config.js lists nothing new: set paths: { base: '..' } in it`);
        expect(readConfig()).toBe(APP_CONFIG);
        expect(await addExtension('crossbind-extension-greeter', { config: configOf({ base: root }), spawn, env: {} })).toMatchObject({ isListed: false });
        expect(spawn).toHaveBeenCalledTimes(1);
    });
});

describe('crossbind add of a library', () => {
    const NO_APP = { target: { runtimeEnv: 'browser' } };
    const said = () => console.log.mock.calls.map(([line]) => line);

    test("installs the platform packages for a plain build's platforms in one call after the family, at its version, and names them", async () => {
        const spawn = registry(libraryManifests('@t/extension-tiff', ['wasm', 'wasi', 'android', 'ios', 'darwin'], '2.0.0-beta.86'));

        const added = await addExtension('@t/extension-tiff', { config: { ...configOf(), ...NO_APP }, spawn, platform: 'darwin', env: {} });

        expect(spawn.mock.calls.map(([manager, args]) => [manager, ...args])).toEqual([
            ['npm', 'install', '@t/extension-tiff'],
            ['npm', 'install', '@t/extension-tiff-wasm@2.0.0-beta.86', '@t/extension-tiff-android@2.0.0-beta.86', '@t/extension-tiff-ios@2.0.0-beta.86'],
        ]);
        expect(added).toMatchObject({ name: '@t/extension-tiff', identifier: 'tiff', platforms: ['wasm', 'android', 'ios'] });
        expect(said().at(-1)).toBe('crossbind: listed @t/extension-tiff in crossbind.config.js as tiff(), linked into the builds for wasm, android and ios; crossbind add @t/extension-tiff -p <platforms> installs others.');
    });

    test("installs an app's for its web build and each platform it builds, and says which the library has none for", async () => {
        const spawn = registry(libraryManifests('@t/extension-tiff', ['wasm', 'android', 'ios', 'darwin']));

        await addExtension('@t/extension-tiff', { config: configOf(), spawn, platform: 'darwin', env: {} });

        expect(spawn.mock.calls[1][1]).toEqual(['install', '@t/extension-tiff-wasm@1.0.0', '@t/extension-tiff-android@1.0.0', '@t/extension-tiff-ios@1.0.0', '@t/extension-tiff-darwin@1.0.0']);
        expect(said()).toContain('crossbind: @t/extension-tiff has no package for linux and win32: a build for them stops, naming tiff.');
    });

    test('installs those of the platforms -p names, none already installed, and nothing more where all are', async () => {
        const packages = libraryManifests('@t/extension-tiff', ['wasm', 'android', 'ios']);
        const spawn = registry(packages);

        await addExtension('@t/extension-tiff', { config: { ...configOf(), ...NO_APP }, spawn, platforms: ['wasm'], platform: 'darwin', env: {} });
        expect(spawn.mock.calls.map(([, args]) => args)).toEqual([['install', '@t/extension-tiff'], ['install', '@t/extension-tiff-wasm@1.0.0']]);

        const again = registry(packages);
        await addExtension('@t/extension-tiff', { config: { ...configOf(), ...NO_APP }, spawn: again, platforms: ['wasm', 'android'], platform: 'darwin', env: {} });
        expect(again.mock.calls.map(([, args]) => args)).toEqual([['install', '@t/extension-tiff-android@1.0.0']]);

        const none = registry(packages);
        await addExtension('@t/extension-tiff', { config: { ...configOf(), ...NO_APP }, spawn: none, platforms: ['wasm', 'android'], platform: 'darwin', env: {} });
        expect(none).not.toHaveBeenCalled();
    });

    test('stops on a platform package its descriptor names that is no package name, before a shell could read it', async () => {
        const packages = libraryManifests('@t/extension-tiff', ['wasm']);
        packages['@t/extension-tiff'].platforms = { wasm: 'x & calc' };
        const spawn = registry(packages);

        await expect(addExtension('@t/extension-tiff', { config: { ...configOf(), ...NO_APP }, spawn, platform: 'win32', env: {} }))
            .rejects.toThrow('crossbind: @t/extension-tiff names "x & calc" as its package for wasm, which is no package name, so crossbind.config.js lists nothing new.');
        expect(spawn).toHaveBeenCalledTimes(1);
    });

    test("installs a workspace's platform packages from the workspace, as the family was", async () => {
        fs.writeFileSync(upath.join(root, 'pnpm-lock.yaml'), '');
        const spawn = registry(libraryManifests('@t/extension-tiff', ['wasm']));

        await addExtension('@t/extension-tiff@workspace:^', { config: { ...configOf(), ...NO_APP }, spawn, platform: 'darwin', env: {} });

        expect(spawn.mock.calls[1][1]).toEqual(['add', '@t/extension-tiff-wasm@workspace:^']);
    });
});

describe('the package manager crossbind add installs with', () => {
    test('is the one the lockfile nearest the project names', () => {
        const lockfiles = [['bun.lock', 'bun'], ['bun.lockb', 'bun'], ['package-lock.json', 'npm'], ['npm-shrinkwrap.json', 'npm'], ['yarn.lock', 'yarn']];
        for (const [file, manager] of lockfiles) {
            fs.writeFileSync(path.join(project, file), '');
            expect(packageManagerOf(project, 'pnpm/11.23.0 npm/? node/v24.11.0 darwin arm64'), file).toBe(manager);
            fs.rmSync(path.join(project, file));
        }
        fs.writeFileSync(path.join(root, 'pnpm-lock.yaml'), '');
        fs.writeFileSync(path.join(project, 'package-lock.json'), '');
        expect(packageManagerOf(project, undefined)).toBe('npm');
    });

    test('is the one that runs crossbind where no lockfile names one, else npm', () => {
        expect(packageManagerOf(project, 'pnpm/11.23.0 npm/? node/v24.11.0 darwin arm64')).toBe('pnpm');
        expect(packageManagerOf(project, 'rm -rf/1.0')).toBe('npm');
        expect(packageManagerOf(project, undefined)).toBe('npm');
    });
});

describe('a package spec', () => {
    test('names its package where it is one of a registry, with or without a version', () => {
        expect(registryName('@crossbind/extension-clipboard')).toBe('@crossbind/extension-clipboard');
        expect(registryName('@crossbind/extension-clipboard@beta')).toBe('@crossbind/extension-clipboard');
        expect(registryName('crossbind-extension-greeter@1.2.0')).toBe('crossbind-extension-greeter');
    });

    test('names none where it is a path, a tarball or a repository', () => {
        expect(registryName('../x.tgz')).toBeNull();
        expect(registryName('x.tgz')).toBeNull();
        expect(registryName('github:me/x')).toBeNull();
        expect(registryName('me/x')).toBeNull();
    });
});

describe("an extension's import", () => {
    test("is named after its package, without the scope and the extension's prefix", () => {
        expect(importNameOf('@crossbind/extension-clipboard')).toBe('clipboard');
        expect(importNameOf('crossbind-extension-wi-fi')).toBe('wiFi');
        expect(importNameOf('@me/share-sheet')).toBe('shareSheet');
    });

    test('takes Extension after a word module code keeps, and extension before a digit', () => {
        expect(importNameOf('crossbind-extension-delete')).toBe('deleteExtension');
        expect(importNameOf('@me/extension-3d')).toBe('extension3d');
    });
});
