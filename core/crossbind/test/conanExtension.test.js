import {
    describe, test, expect, beforeEach, afterEach,
} from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import upath from 'upath';
import conan, { conanDoctor } from '../../../extensions/conan/index.js';
import { hostProfile, BUILD_PROFILE } from '../../../extensions/conan/src/profile.js';
import { targetToolchain } from '../src/utils/targetToolchain.js';
import { PLATFORMS } from '../src/utils/targets.js';
import { assertPlatforms } from '../src/utils/projectGraph.js';

// Where a container sees the run's work directory and the store.
const WORK = '/var/cache/crossbind/conan/work/run-1';
const STORE = '/var/cache/crossbind/conan/store';
const LOG = '/app/.crossbind/conan/logs/wasm-wasm32-st-release.log';
const toolchainOf = (platform = 'wasm', arch = 'wasm32') => targetToolchain({
    platform, arch, runtime: 'st', buildType: 'release',
});
const GRAPH = {
    graph: {
        root: { 0: 'None' },
        nodes: {
            0: { ref: 'conanfile', recipe: 'Cli', context: 'host', dependencies: { 1: { build: false, test: false } } },
            1: {
                ref: 'zlib/1.3.2#0123',
                name: 'zlib',
                version: '1.3.2',
                context: 'host',
                test: false,
                binary: 'Cache',
                license: 'Zlib',
                homepage: 'https://zlib.example',
                options: { fPIC: 'True', shared: 'False' },
                options_definitions: { shared: ['True', 'False'], fPIC: ['True', 'False'] },
                default_options: { shared: false, fPIC: true },
                package_folder: `${STORE}/p/zlib/p`,
                cpp_info: { root: { includedirs: [`${STORE}/p/zlib/p/include`], libdirs: [`${STORE}/p/zlib/p/lib`], libs: ['z'] } },
                dependencies: {},
            },
        },
    },
};
const LOCK = { version: '0.5', requires: ['zlib/1.3.2#0123%1700000000.0'] };
const ZLIB = { zlib: { version: '1.3.2', options: {} } };

describe('the conan package source', () => {
    let scratch;
    let calls;
    // What a run leaves in the work directory, as conan install would.
    let outputs;
    let version;
    // The .conanrc conan finds beside it when it is asked its version.
    let conanrcWhenAsked;
    let reads;

    // As the api's: a file of the work directory as text, or null without one.
    const readWork = (...segments) => {
        reads.push(segments.join('/'));
        const file = path.join(scratch, ...segments);
        return fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
    };
    const apiOf = (overrides = {}) => ({
        name: 'conan',
        isLocal: false,
        logFile: LOG,
        work: { dir: scratch, path: (...segments) => [WORK, ...segments].join('/'), read: readWork },
        store: { dir: path.join(scratch, 'store'), path: (...segments) => [STORE, ...segments].join('/') },
        log: () => {},
        run(command, { env } = {}) {
            calls.push({ command, env });
            if (command[1] === '--version') {
                conanrcWhenAsked = fs.existsSync(path.join(scratch, '.conanrc')) ? fs.readFileSync(path.join(scratch, '.conanrc'), 'utf8') : null;
                if (version === null) throw new Error('crossbind: could not run conan for wasm-wasm32-st-release (spawnSync conan ENOENT).');
                return { stdout: `${version}\n`, stderr: '' };
            }
            Object.entries(outputs).forEach(([file, content]) => fs.writeFileSync(path.join(scratch, file), content));
            return { stdout: '', stderr: '' };
        },
        ...overrides,
    });
    const onThisMachine = () => apiOf({
        isLocal: true,
        work: { dir: scratch, path: (...segments) => path.join(scratch, ...segments), read: readWork },
        store: { dir: path.join(scratch, 'store'), path: (...segments) => path.join(scratch, 'store', ...segments) },
    });
    const read = (file) => fs.readFileSync(path.join(scratch, file), 'utf8');
    const install = (api, options = {}, source = conan().packageSource) => source.install(api, {
        dependencies: ZLIB, toolchain: toolchainOf(), lock: null, ...options,
    });
    const installs = () => calls.filter(({ command }) => command[1] === 'install');
    const probes = () => calls.filter(({ command }) => command[1] === '--version');

    beforeEach(() => {
        scratch = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-conan-extension-'));
        calls = [];
        outputs = { 'graph.json': JSON.stringify(GRAPH), 'resolution.lock': JSON.stringify(LOCK) };
        version = 'Conan version 2.21.0';
        conanrcWhenAsked = undefined;
        reads = [];
    });

    afterEach(() => fs.rmSync(scratch, { recursive: true, force: true }));

    // Recipes write to the work directory too: the api's read follows no link one planted there.
    test('reads what conan left through the api, whose refusal of a link it lets through', () => {
        const refusal = new Error('crossbind: conan reads graph.json from its work directory, which is no file of its own there: a link, a folder, or a path that leaves the directory.');
        const api = apiOf();

        install(api);

        expect(reads).toEqual(['graph.json', 'resolution.lock']);
        expect(() => install({ ...api, work: { ...api.work, read: () => { throw refusal; } } })).toThrow(refusal);
    });

    test('declares the packages its call names, checked as it is called, and combines them as conan does', () => {
        expect(conan({ zlib: '1.3.2' }).packages).toEqual({ zlib: '1.3.2' });
        expect(conan().packages).toBeUndefined();
        expect(() => conan({ ZLib: '1.3.2' })).toThrow("crossbind: conan({ … }): 'ZLib' is not a Conan package name");
        expect(conan().combine('zlib', [{ spec: '1.3.2', via: 'a', isRoot: false }, { spec: '1.3.10', via: 'b', isRoot: false }])).toBe('1.3.10');
    });

    test('is a package source named conan, of the contract that has the role', () => {
        const extension = conan();

        expect(extension).toMatchObject({ name: 'conan', contract: 13 });
        expect(upath.normalize(extension.root)).toBe(upath.resolve(import.meta.dirname, '../../../extensions/conan'));
        // Downloaded binaries sit in p/<ref>/p of the store, ones conan built in b/<ref>/p.
        expect(extension.packageSource.storeUnits).toEqual(['p/*/p', 'b/*/p']);
        expect(extension.packageSource.check({ zlib: '1.3.2' })).toEqual(ZLIB);
        expect(() => extension.packageSource.check({ ZLib: '1.3.2' })).toThrow(/Conan package name/);
    });

    test('builds the platforms it has a profile for, so -p wasi stops before it installs anything', () => {
        const extension = conan({ zlib: '1.3.2' });
        const profiled = PLATFORMS.filter((platform) => {
            try {
                return Boolean(hostProfile(toolchainOf(platform, { wasm: 'wasm32', wasi: 'wasm32', ios: 'iphoneos' }[platform] ?? 'x64')));
            } catch {
                return false;
            }
        });

        expect([...extension.platforms].sort()).toEqual(profiled.map(name => ({ darwin: 'macos', win32: 'windows' })[name] ?? name).sort());
        expect(profiled).not.toContain('wasi');
        expect(() => assertPlatforms(['wasi'], [{ descriptor: extension, via: 'crossbind.config.js', platforms: extension.platforms, isLibrary: false }]))
            .toThrow('crossbind: -p wasi: conan builds no wasi (from crossbind.config.js). Leave out -p wasi, or conan.');
    });

    test('runs conan install for the declared packages, with profiles and a home of the run', () => {
        const dependencies = { ...ZLIB, sqlite3: { version: '3.53.4', options: { enable_fts5: true } } };

        const result = install(apiOf(), { dependencies });

        expect(calls).toEqual([{
            command: [
                'conan', 'install',
                '--requires', 'zlib/1.3.2',
                '--requires', 'sqlite3/3.53.4',
                '-o:h', 'sqlite3/*:enable_fts5=True',
                '-pr:h', `${WORK}/host.profile`,
                '-pr:b', `${WORK}/build.profile`,
                '--output-folder', `${WORK}/output`,
                '--build=missing',
                '--format=json',
                '--out-file', `${WORK}/graph.json`,
                '--lockfile=',
                '--lockfile-out', `${WORK}/resolution.lock`,
            ],
            env: { CONAN_HOME: `${WORK}/home` },
        }]);
        expect(read('.conanrc')).toBe('conan_home=./home\n');
        expect(read('home/global.conf')).toBe(`core.cache:storage_path=${STORE}\ncore:non_interactive=True\n`);
        expect(read('host.profile')).toBe(hostProfile(toolchainOf()));
        expect(read('build.profile')).toBe(BUILD_PROFILE);
        expect(fs.existsSync(path.join(scratch, 'home', 'settings_user.yml'))).toBe(false);
        expect(fs.existsSync(path.join(scratch, 'input.lock'))).toBe(false);
        expect(result.packages).toEqual([expect.objectContaining({
            name: 'zlib', version: '1.3.2', ref: 'zlib/1.3.2#0123', libs: ['z'], packageFolder: `${STORE}/p/zlib/p`,
        })]);
        expect(result.lock).toBe(`${JSON.stringify(LOCK, null, 4)}\n`);
    });

    describe('with libraries the graph links already', () => {
        const OURS = 'zlib/1.4@crossbind/prebuilt';
        const libraryOf = (name) => {
            const dir = upath.join(scratch, 'graph', name);
            fs.mkdirSync(upath.join(dir, 'include'), { recursive: true });
            fs.mkdirSync(upath.join(dir, 'lib'), { recursive: true });
            fs.writeFileSync(upath.join(dir, 'include', `${name}.h`), '/* ours */');
            fs.writeFileSync(upath.join(dir, 'lib', 'libz.a'), 'our archive');
            return { name, version: '1.4', dir, libs: ['z'] };
        };
        const HDF5 = { hdf5: { version: '2.3.0', options: {} } };
        const graphWith = (zlib) => {
            const node = (name, ref, libs, dependencies) => ({ ...GRAPH.graph.nodes[1], name, ref, version: ref.match(/\/([^@#]+)/)[1], dependencies, cpp_info: { root: { includedirs: [], libdirs: [], libs } } });
            return JSON.stringify({
                graph: {
                    root: { 0: 'None' },
                    nodes: {
                        0: GRAPH.graph.nodes[0], 1: node('hdf5', 'hdf5/2.3.0#01', ['hdf5'], { 2: { build: false } }), 2: node('zlib', zlib, ['z'], {}),
                    },
                },
            });
        };

        test('builds the packages against them in place of ConanCenter\'s, and leaves them to the graph', () => {
            outputs = { 'graph.json': graphWith(`${OURS}#02`), 'resolution.lock': JSON.stringify({ version: '0.5', requires: [`${OURS}#02%1.0`, 'hdf5/2.3.0#01%1.0'] }) };

            const result = install(apiOf(), { dependencies: HDF5, libraries: [libraryOf('zlib')] });

            expect(calls.map(({ command }) => command.slice(0, 3))).toEqual([['conan', 'export-pkg', `${WORK}/libraries/zlib`], ['conan', 'install', '--requires']]);
            expect(calls.every(({ env }) => env.CONAN_HOME === `${WORK}/home`)).toBe(true);
            expect(read('host.profile')).toBe(`${hostProfile(toolchainOf())}[replace_requires]\nzlib/*: ${OURS}\n`);
            expect(read('libraries/zlib/package/lib/libz.a')).toBe('our archive');
            expect(read('libraries/zlib/package/include/zlib.h')).toBe('/* ours */');
            expect(result.packages.map(({ name, requires }) => ({ name, requires }))).toEqual([{ name: 'hdf5', requires: [] }]);
            expect(JSON.parse(result.lock)).toEqual({ version: '0.5', requires: ['hdf5/2.3.0#01%1.0'] });
        });

        test('a library conan has no name for changes nothing', () => {
            outputs['graph.json'] = graphWith('zlib/1.4#02');

            const result = install(apiOf(), { dependencies: HDF5, libraries: [libraryOf('paper')] });

            expect(calls).toHaveLength(1);
            expect(read('host.profile')).toBe(hostProfile(toolchainOf()));
            expect(result.packages.map(({ name }) => name)).toEqual(['hdf5', 'zlib']);
        });

        test('a package the project declares itself stays the one it declared', () => {
            install(apiOf(), { libraries: [libraryOf('zlib')] });

            expect(calls).toHaveLength(1);
            expect(read('host.profile')).toBe(hostProfile(toolchainOf()));
        });
    });

    test("the project's lock goes in as the versions to keep", () => {
        install(apiOf(), { lock: '{"version":"0.5"}\n' });

        expect(read('input.lock')).toBe('{"version":"0.5"}\n');
        const { command } = installs()[0];
        expect(command.slice(command.indexOf('--out-file') + 2)).toEqual([
            '--lockfile', `${WORK}/input.lock`, '--lockfile-partial', '--lockfile-out', `${WORK}/resolution.lock`,
        ]);
    });

    test('a compiler newer than the conan release lists is let through', () => {
        install(apiOf(), { toolchain: toolchainOf('android', 'arm64-v8a') });

        expect(read('home/settings_user.yml')).toBe('compiler:\n  clang:\n    version: ["ANY"]\n');
    });

    test('an image brings its own conan, so none is asked for its version there', () => {
        install(apiOf());

        expect(probes()).toHaveLength(0);
    });

    test("this machine's conan is asked for its version before it installs", () => {
        install(onThisMachine());

        expect(calls.map(({ command }) => command[1])).toEqual(['--version', 'install']);
        expect(read('home/global.conf')).toContain(`core.cache:storage_path=${path.join(scratch, 'store')}\n`);
        expect(installs()[0].env).toEqual({ CONAN_HOME: path.join(scratch, 'home') });
    });

    test('conan is asked its version with a home of its own already beside it, since it migrates the home it starts in', () => {
        conan().packageSource.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() });

        expect(conanrcWhenAsked).toBe('conan_home=./home\n');
    });

    test("an install asks conan its version only once the run's home is beside it", () => {
        install(onThisMachine());

        expect(conanrcWhenAsked).toBe('conan_home=./home\n');
    });

    test('the version is the first line conan prints for it', () => {
        version = 'Conan version 2.21.0\na notice of another kind';

        expect(conan().packageSource.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() }).conan).toBe('Conan version 2.21.0');
    });

    test('a conan older than the graph needs is refused, with how to upgrade it where crossbind uses no image', () => {
        version = 'Conan version 2.18.1';

        expect(() => install(onThisMachine())).toThrow('crossbind: RUNNER=local runs conan from the PATH and needs Conan 2.19 or later; found Conan version 2.18.1.');
        expect(() => install(onThisMachine(), { toolchain: toolchainOf('ios', 'iphoneos') })).toThrow(
            'crossbind: Conan packages for iOS build on this Mac, with the conan on the PATH, which must be Conan 2.19 or later; found Conan version 2.18.1. Install or upgrade it with `brew install conan` (`brew upgrade conan`) or `pipx install conan`.',
        );
        expect(installs()).toHaveLength(0);
    });

    test('a machine without conan is told so', () => {
        version = null;

        expect(() => install(onThisMachine(), { toolchain: toolchainOf('darwin', 'arm64') })).toThrow(/Conan packages for macOS build on this Mac.*found none\. Install or upgrade it/);
    });

    test('under RUNNER=local too, whether conan cannot be run or says nothing of its version', () => {
        const none = 'crossbind: RUNNER=local runs conan from the PATH and needs Conan 2.19 or later; found none.';

        version = null;
        expect(() => install(onThisMachine())).toThrow(none);
        version = '';
        expect(() => install(onThisMachine())).toThrow(none);

        expect(installs()).toHaveLength(0);
    });

    test('a run that leaves no graph names its log', () => {
        outputs = { 'resolution.lock': JSON.stringify(LOCK) };
        expect(() => install(apiOf())).toThrow(`crossbind: conan install wrote no graph crossbind can read. Its log is in ${LOG}.`);

        outputs = { 'graph.json': '{"graph": ', 'resolution.lock': JSON.stringify(LOCK) };
        expect(() => install(apiOf())).toThrow(/wrote no graph crossbind can read/);
    });

    test('an option the recipe does not have stops the install, once conan has read the recipe', () => {
        const dependencies = { zlib: { version: '1.3.2', options: { fpic: true } } };

        expect(() => install(apiOf(), { dependencies })).toThrow("crossbind: conan({ … }): zlib's options - zlib/1.3.2 has no option 'fpic'. It has: fPIC, shared.");
        expect(installs()).toHaveLength(1);
    });

    test('only a lockfile comes back as the lock', () => {
        outputs = { 'graph.json': JSON.stringify(GRAPH), 'resolution.lock': '#!/bin/sh\n' };
        expect(() => install(apiOf())).toThrow('crossbind: conan wrote no lockfile crossbind can read, so conan.lock is left as it was.');

        outputs = { 'graph.json': JSON.stringify(GRAPH) };
        expect(() => install(apiOf())).toThrow(/wrote no lockfile crossbind can read/);
    });

    test('packages restage when the profiles or the way it installs change, and with the conan of this machine', () => {
        const source = conan().packageSource;

        expect(source.inputs(apiOf(), { dependencies: ZLIB, toolchain: toolchainOf() })).toEqual({
            format: 1, host: hostProfile(toolchainOf()), build: BUILD_PROFILE, conan: null,
        });
        expect(calls).toHaveLength(0);
        expect(source.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() }).conan).toBe('Conan version 2.21.0');
        // conan migrates the home it starts in, so it starts in one of the run's.
        expect(read('.conanrc')).toBe('conan_home=./home\n');
    });

    test('the conan of this machine is asked once', () => {
        const source = conan().packageSource;

        source.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() });
        source.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() });
        install(onThisMachine(), {}, source);

        expect(probes()).toHaveLength(1);
        expect(installs()).toHaveLength(1);
    });

    // A build server that started before conan was installed finds it without a restart.
    test('a machine without conan is asked again, until it has one', () => {
        const source = conan().packageSource;
        version = null;
        const before = source.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() }).conan;
        version = 'Conan version 2.21.0';

        const after = source.inputs(onThisMachine(), { dependencies: ZLIB, toolchain: toolchainOf() }).conan;

        expect([before, after]).toEqual(['', 'Conan version 2.21.0']);
        expect(probes()).toHaveLength(2);
    });
});

describe("conan's doctor", () => {
    const DECLARED = Object.freeze({ zlib: { version: '1.3.2', options: {} } });
    const apiOf = ({ packages = DECLARED, runner = 'DOCKER_RUN', platforms = null } = {}) => ({ packages, runner, platforms });
    // A conan that prints `printed` for its version, or none for null, recording the folder it ran in and whether
    // that folder held the home's .conanrc then.
    const conanThat = (printed, runs) => (program, args, { cwd }) => {
        runs.push({
            program, args, cwd, conanrc: fs.readFileSync(upath.join(cwd, '.conanrc'), 'utf8'),
        });
        return printed === null ? { status: null, error: new Error('spawnSync conan ENOENT') } : { status: 0, stdout: `${printed}\n` };
    };
    const linesOf = (printed, options = {}, host = 'darwin') => {
        const runs = [];
        return { lines: conanDoctor(apiOf(options), { host, spawn: conanThat(printed, runs) }), runs };
    };

    test("says nothing of a project that declares no Conan packages, nor where crossbind's images bring conan", () => {
        expect(linesOf('Conan version 2.21.0', { packages: {} }).runs).toEqual([]);
        expect(linesOf('Conan version 2.21.0', {}, 'linux')).toEqual({ lines: [], runs: [] });
    });

    test("names the conan of a Mac, asked in a folder of its own with its home, which goes once it answers", () => {
        const { lines, runs } = linesOf('Conan version 2.21.0');
        expect(lines).toEqual([{ ok: 'Conan version 2.21.0 builds the packages of iOS and macOS on this Mac' }]);
        expect(runs).toMatchObject([{ program: 'conan', args: ['--version'], conanrc: 'conan_home=./home\n' }]);
        expect(fs.existsSync(runs[0].cwd)).toBe(false);
    });

    test("warns of a Mac's conan too old or missing, a problem where the config builds iOS or macOS", () => {
        const old = linesOf('Conan version 2.18.0').lines;
        expect(old).toEqual([{ warn: 'crossbind: Conan packages for iOS and macOS build on this Mac, with the conan on the PATH, which must be Conan 2.19 or later; found Conan version 2.18.0. Install or upgrade it with `brew install conan` (`brew upgrade conan`) or `pipx install conan`.' }]);
        expect(linesOf(null, { platforms: ['ios'] }).lines).toEqual([{ fail: expect.stringContaining('which must be Conan 2.19 or later; found none.') }]);
        expect(Object.keys(linesOf(null, { platforms: ['wasm'] }).lines[0])).toEqual(['warn']);
    });

    test('under RUNNER=local, which runs conan for every platform, on any machine', () => {
        expect(linesOf('Conan version 2.21.0', { runner: 'LOCAL' }, 'linux').lines).toEqual([{ ok: 'Conan version 2.21.0 builds the packages of every platform (RUNNER=local)' }]);
        expect(linesOf(null, { runner: 'LOCAL' }, 'linux').lines).toEqual([{ fail: 'crossbind: RUNNER=local runs conan from the PATH and needs Conan 2.19 or later; found none.' }]);
    });
});
