import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import cpp from '@crossbind/extension-cpp';
import {
    hostProfile, settingsUser, BUILD_PROFILE, PROFILED_PLATFORMS,
} from './src/profile.js';
import {
    normalizeConanDependencies, conanRequires, conanOptionArgs, assertRecipeOptions, combineConanDeclarations,
} from './src/dependencies.js';
import { conanPackagesOf } from './src/graph.js';
import {
    librariesFor, replacedRequires, withoutOurs, writeLibrary,
} from './src/libraries.js';

// The JSON graph carries conandata, the source URL and SHA-256 of the license rows, from 2.19 on.
const MIN_CONAN_VERSION = [2, 19];
// Raised when what an install runs, or leaves in the home it runs with, changes: packages an older one staged
// are then made again.
const INSTALL_FORMAT = 1;
const APPLE_PLATFORM_NAMES = { ios: 'iOS', darwin: 'macOS' };
// conan takes its home from the first .conanrc at or above its working directory, ahead of CONAN_HOME;
// one in the working directory itself is always that first one.
const CONANRC = 'conan_home=./home\n';
// How long doctor waits for conan to say its version, which it says after migrating its home.
const VERSION_TIMEOUT_MS = 30000;

// A Conan home holds code conan runs (plugins, hooks) and settings every recipe obeys (global.conf,
// remotes), and the recipes it builds can write to it. So every run gets a home of its own, in the run's
// work directory; only the package store outlives a run.
function writeHome(api) {
    fs.writeFileSync(path.join(api.work.dir, '.conanrc'), CONANRC);
    fs.mkdirSync(path.join(api.work.dir, 'home'), { recursive: true });
    fs.writeFileSync(path.join(api.work.dir, 'home', 'global.conf'), [
        `core.cache:storage_path=${api.store.path()}`,
        'core:non_interactive=True',
        '',
    ].join('\n'));
}

// The first line conan prints for --version, or nothing where no conan runs. conan migrates the home it
// starts in, even for --version, so it starts in one of the run's instead of the user's ~/.conan2.
function conanVersionOf(api) {
    fs.writeFileSync(path.join(api.work.dir, '.conanrc'), CONANRC);
    try {
        return api.run(['conan', '--version']).stdout.split('\n')[0].trim();
    } catch {
        return '';
    }
}

function isConanVersionMet(version) {
    const [major, minor] = (version.match(/(\d+)\.(\d+)/) ?? []).slice(1).map(Number);
    const [needMajor, needMinor] = MIN_CONAN_VERSION;
    return major > needMajor || (major === needMajor && minor >= needMinor);
}

// What a conan too old, or none, is told: for the Apple platforms `names` builds on this Mac, else under RUNNER=local.
function conanNeed(version, names) {
    const need = `Conan ${MIN_CONAN_VERSION.join('.')} or later; found ${version || 'none'}.`;
    return names
        ? `crossbind: Conan packages for ${names} build on this Mac, with the conan on the PATH, which must be ${need} Install or upgrade it with \`brew install conan\` (\`brew upgrade conan\`) or \`pipx install conan\`.`
        : `crossbind: RUNNER=local runs conan from the PATH and needs ${need}`;
}

function assertConanVersion(version, platform) {
    if (!isConanVersionMet(version)) throw new Error(conanNeed(version, APPLE_PLATFORM_NAMES[platform]));
}

// This machine's conan, asked its version in a folder of its own that goes once it answers, as conan migrates the home
// it starts in; nothing where none runs.
function hostConanVersion(spawn) {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'crossbind-conan-'));
    try {
        fs.writeFileSync(path.join(dir, '.conanrc'), CONANRC);
        const result = spawn('conan', ['--version'], { cwd: dir, encoding: 'utf8', timeout: VERSION_TIMEOUT_MS });
        return result.status === 0 ? result.stdout.split('\n')[0].trim() : '';
    } finally {
        fs.rmSync(dir, { recursive: true, force: true });
    }
}

// What crossbind doctor says of conan, for a project that declares Conan packages: the conan on this machine's PATH,
// which builds them for iOS and macOS on a Mac, and for every platform under RUNNER=local; crossbind's images bring
// their own for the rest. A Mac's is a problem where the config names iOS or macOS, else a warning, as a web build needs
// none.
export function conanDoctor(api, { host = process.platform, spawn = spawnSync } = {}) {
    if (Object.keys(api.packages ?? {}).length === 0) return [];
    const isLocal = api.runner === 'LOCAL';
    if (!isLocal && host !== 'darwin') return [];
    const version = hostConanVersion(spawn);
    if (isConanVersionMet(version)) return [{ ok: `${version} builds the packages ${isLocal ? 'of every platform (RUNNER=local)' : 'of iOS and macOS on this Mac'}` }];
    const isNeeded = isLocal || Boolean(api.platforms?.some((platform) => APPLE_PLATFORM_NAMES[platform]));
    return [{ [isNeeded ? 'fail' : 'warn']: conanNeed(version, isLocal ? null : 'iOS and macOS') }];
}

// A file conan left in the work directory, parsed, or null. Recipes write there too: the api's read follows no
// link one planted, and the parse error is left out, as it quotes the text.
function readJson(api, name) {
    const text = api.work.read(name);
    try {
        return text === null ? null : JSON.parse(text);
    } catch {
        return null;
    }
}

// The lockfile comes back from where the recipes ran, so only a lockfile goes into the project.
function lockfileText(api) {
    const lock = readJson(api, 'resolution.lock');
    if (typeof lock?.version !== 'string') {
        throw new Error('crossbind: conan wrote no lockfile crossbind can read, so conan.lock is left as it was.');
    }
    return `${JSON.stringify(withoutOurs(lock), null, 4)}\n`;
}

// Conan as a crossbind package source: the packages its call declares, conan({ zlib: '1.3.2' }), with those the
// rest of the graph declares, installed with `conan install` for each target and built with the toolchain crossbind
// builds that target with. Their headers are C and C++'s, so conan brings cpp.
export default function conan(packages) {
    if (packages !== undefined) normalizeConanDependencies(packages);
    // The conan on this machine's PATH, asked until it answers, then kept: a machine without one may get it while a
    // build server runs.
    let version = '';
    const conanVersion = (api) => {
        version ||= conanVersionOf(api);
        return version;
    };

    return {
        name: 'conan',
        contract: 13,
        root: import.meta.dirname,
        platforms: PROFILED_PLATFORMS.map(platform => ({ darwin: 'macos', win32: 'windows' })[platform] ?? platform),
        extensions: [cpp()],
        ...(packages === undefined ? {} : { packages }),
        combine: combineConanDeclarations,
        doctor(api) {
            return conanDoctor(api);
        },
        packageSource: {
            // The package folders conan reports: downloaded binaries sit in p/<ref>/p of the store, ones
            // conan built in b/<ref>/p. Sources and build folders stay where conan ran.
            storeUnits: ['p/*/p', 'b/*/p'],
            check: normalizeConanDependencies,
            // An image says which conan it runs; on this machine only conan itself does.
            inputs(api, { toolchain }) {
                return {
                    format: INSTALL_FORMAT, host: hostProfile(toolchain), build: BUILD_PROFILE, conan: api.isLocal ? conanVersion(api) : null,
                };
            },
            install(api, { dependencies, toolchain, lock, libraries }) {
                writeHome(api);
                if (api.isLocal) assertConanVersion(conanVersion(api), toolchain.platform);
                const file = (...segments) => path.join(api.work.dir, ...segments);
                const ours = librariesFor(libraries, dependencies);
                fs.writeFileSync(file('host.profile'), hostProfile(toolchain) + replacedRequires(ours));
                fs.writeFileSync(file('build.profile'), BUILD_PROFILE);
                const settings = settingsUser(toolchain);
                if (settings) fs.writeFileSync(file('home', 'settings_user.yml'), settings);
                if (lock !== null) fs.writeFileSync(file('input.lock'), lock);
                const profiles = ['-pr:h', api.work.path('host.profile'), '-pr:b', api.work.path('build.profile')];
                const env = { CONAN_HOME: api.work.path('home') };
                ours.forEach((library) => {
                    writeLibrary(file('libraries', library.name), library);
                    api.run(['conan', 'export-pkg', api.work.path('libraries', library.name), ...profiles], { env });
                });
                api.run([
                    'conan', 'install',
                    ...conanRequires(dependencies).flatMap((reference) => ['--requires', reference]),
                    ...conanOptionArgs(dependencies),
                    ...profiles,
                    '--output-folder', api.work.path('output'),
                    '--build=missing',
                    '--format=json',
                    // A file, since a build tool writing to stdout would end up inside the JSON.
                    '--out-file', api.work.path('graph.json'),
                    // Unless told which lockfile to use, conan takes any conan.lock in its working directory.
                    ...(lock !== null ? ['--lockfile', api.work.path('input.lock'), '--lockfile-partial'] : ['--lockfile=']),
                    '--lockfile-out', api.work.path('resolution.lock'),
                ], { env });

                const graph = readJson(api, 'graph.json')?.graph;
                if (!graph) throw new Error(`crossbind: conan install wrote no graph crossbind can read. Its log is in ${api.logFile}.`);
                const packages = conanPackagesOf(graph);
                assertRecipeOptions(dependencies, graph.nodes);
                return { packages, lock: lockfileText(api) };
            },
        },
    };
}
