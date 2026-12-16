import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { configFileOf } from '../utils/configFile.js';
import { writeExtension } from '../utils/configWriter.js';
import { isUnderBase } from '../utils/replaceBasePathForDocker.js';
import { packagesOfCrossbind } from '../utils/packageSources.js';
import { isAppProject } from '../utils/appProject.js';
import { OPT_IN_PLATFORMS, PLATFORMS, TARGETS } from '../utils/targets.js';
import { projectOf } from '../state/loadConfig.js';
import { current, extensionEntry, marked } from '../config/extension.js';
import { checkProject } from '../config/jobs.js';
import { buildPlatform, publicPlatform } from '../config/targets.js';
import { checkedContract } from '../utils/appExtensions.js';
import { inWords, libraryPackages } from '../utils/extensionGraph.js';

// The lockfiles by which a project names the package manager it is installed with.
const LOCKFILES = [
    ['pnpm-lock.yaml', 'pnpm'], ['yarn.lock', 'yarn'], ['bun.lock', 'bun'], ['bun.lockb', 'bun'],
    ['package-lock.json', 'npm'], ['npm-shrinkwrap.json', 'npm'],
];
const MANAGERS = ['npm', 'pnpm', 'yarn', 'bun'];
// A package as a registry names it, with a version, tag or range after an @; a tarball's file name is none.
const REGISTRY_SPEC = /^((?:@[a-z0-9-~][a-z0-9-._~]*\/)?[a-z0-9-~][a-z0-9-._~]*)(?:@.+)?$/;
const TARBALL = /\.(tgz|tar|tar\.gz)$/;
// What a package may be given as on Windows, which runs npm, pnpm and yarn in a shell: nothing the shell reads more into.
const WINDOWS_SPEC = /^[\w@/\\.~:+=#-]+$/;
// What a package's crossbind.extension may name: a module of its own, as ./crossbind.extension.js.
const EXTENSION_ENTRY = /^\.\/(?:[\w-][\w.-]*\/)*[\w-][\w.-]*\.m?js$/;

// Whether a package's exports let another import a module of its by its subpath, as Node resolves one: a package
// without exports gives every file, and one whose exports name no subpath gives its main module alone.
function isExported(exports, entry) {
    if (exports === undefined) return true;
    if (exports === null || typeof exports !== 'object' || Array.isArray(exports)) return false;
    if (Object.hasOwn(exports, entry)) return exports[entry] !== null;
    const pattern = Object.keys(exports).filter((key) => key.startsWith('./') && key.includes('*'))
        .sort((a, b) => b.length - a.length)
        .find((key) => {
            const [head, tail] = key.split('*');
            return entry.length >= head.length + tail.length && entry.startsWith(head) && entry.endsWith(tail);
        });
    return pattern !== undefined && exports[pattern] !== null;
}
const DEPENDENCY_FIELDS = ['dependencies', 'devDependencies', 'optionalDependencies'];
// The words module code keeps, which can name no import.
const RESERVED = new Set(('arguments await break case catch class const continue debugger default delete do else enum eval '
    + 'export extends false finally for function if implements import in instanceof interface let new null package private '
    + 'protected public return static super switch this throw true try typeof var void while with yield').split(' '));

const foldersUp = (dir) => (path.dirname(dir) === dir ? [dir] : [dir, ...foldersUp(path.dirname(dir))]);

// The package manager a project is installed with: the one its nearest lockfile names, else the one that runs
// crossbind, else npm.
export function packageManagerOf(project, userAgent) {
    for (const dir of foldersUp(project)) {
        const lockfile = LOCKFILES.find(([file]) => fs.existsSync(path.join(dir, file)));
        if (lockfile) return lockfile[1];
    }
    const launcher = userAgent?.split('/')[0];
    return MANAGERS.includes(launcher) ? launcher : 'npm';
}

// The package a spec names on a registry, or null where it is a path, a tarball or a repository.
export function registryName(spec) {
    return TARBALL.test(spec) ? null : (REGISTRY_SPEC.exec(spec)?.[1] ?? null);
}

// The name a config imports an extension under: its package's, without the scope and an extension- prefix, in
// camelCase, with Extension after a word module code keeps.
export function importNameOf(packageName) {
    const words = packageName.replace(/^@[^/]+\//, '').replace(/^(crossbind-)?extension-/, '').split(/[^a-zA-Z0-9]+/).filter(Boolean);
    const camel = words.map((word, i) => (i === 0 ? word : `${word[0].toUpperCase()}${word.slice(1)}`)).join('');
    if (!/^[a-zA-Z]/.test(camel)) return `extension${camel}`;
    return RESERVED.has(camel) ? `${camel}Extension` : camel;
}

const dependencyNames = (manifest) => {
    const pkg = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    return new Set(DEPENDENCY_FIELDS.flatMap((field) => Object.keys(pkg[field] ?? {})));
};

// The folder of an installed package, as Node finds it from the project: in the nearest node_modules that has it.
const packageDir = (project, name) => foldersUp(project).map((dir) => path.join(dir, 'node_modules', name))
    .find((dir) => fs.existsSync(path.join(dir, 'package.json')));

const commonFolder = (a, b) => {
    const [partsA, partsB] = [a.split(path.sep), b.split(path.sep)];
    const length = partsA.findIndex((part, i) => part !== partsB[i]);
    return partsA.slice(0, length === -1 ? partsA.length : length).join(path.sep) || path.sep;
};

// Installs the specs into the project with its package manager, in one call, as its owner would at a terminal.
function install(manager, specs, project, platform, spawn, dev) {
    const spec = specs.join(' ');
    const args = [manager === 'npm' ? 'install' : 'add', ...(dev ? ['-D'] : []), ...specs];
    const command = [manager, ...args].join(' ');
    console.log(`crossbind: ${command}`);
    // On Windows npm, pnpm and yarn are .cmd files, which a shell alone runs; WINDOWS_SPEC keeps what it reads out of the
    // spec.
    const result = platform === 'win32'
        ? spawn(command, { cwd: project, stdio: 'inherit', shell: true })
        : spawn(manager, args, { cwd: project, stdio: 'inherit' });
    if (result.error) {
        throw new Error(`crossbind: ${manager} did not start (${result.error.message}): install it, or install ${spec} with the package manager you use and run crossbind add with its name.`);
    }
    if (result.status !== 0) {
        throw new Error(`crossbind: ${command} failed, so crossbind.config.js lists nothing new: install ${spec} yourself, then run crossbind add with its name.`);
    }
}

// The spec as a package manager would take it, or why not: a spec that opens with a dash is an option to it.
function assertSpec(spec, platform) {
    if (spec.startsWith('-')) throw new Error(`crossbind: crossbind add takes a package, and ${spec} is an option to a package manager.`);
    if (platform === 'win32' && !WINDOWS_SPEC.test(spec)) {
        throw new Error(`crossbind: on Windows crossbind add takes a package's name, with a version or tag after an @, or its path, without spaces, quotes or ^&|<>%!() for the shell its package manager runs in to read: install ${spec} yourself, then run crossbind add with its name.`);
    }
}

// An extension a project has by having crossbind is none to add. One an app has by having the host is added to set it,
// as shell({ openPath }) is.
function assertNotOwn(spec) {
    const name = registryName(spec);
    if (packagesOfCrossbind().includes(name)) {
        throw new Error(`crossbind: every project has ${name} by having crossbind, which brings it, so there is nothing to add.`);
    }
}

// The installed package the spec named: the one the install added to package.json, as a spec's own text names no package
// for every package manager, else the one a registry spec names, which package.json had already.
function installedName(spec, before, after, manifest) {
    const added = [...after].filter((name) => !before.has(name));
    const registry = registryName(spec);
    const name = added.length === 1 ? added[0] : (added.length === 0 && after.has(registry) && registry);
    if (!name) {
        throw new Error(`crossbind: crossbind add cannot tell which package ${spec} is, as ${manifest} gained ${added.length === 0 ? 'none' : 'more than one'}: run crossbind add with its name once this project's package.json lists it.`);
    }
    return { name, isAdded: added.length === 1 };
}

// The platforms a project builds, which a library's platform packages are installed for: an app's web build and each
// platform it builds, else a plain build's.
const APP_PLATFORMS = new Set(['wasm', ...TARGETS.filter((target) => target.runtimeEnv === 'app').map((target) => target.platform)]);
const projectPlatforms = (config) => (isAppProject(config)
    ? PLATFORMS.filter((platform) => APP_PLATFORMS.has(platform))
    : PLATFORMS.filter((platform) => !OPT_IN_PLATFORMS.includes(platform)));

// A library's platform packages for the platforms asked, those not installed yet in one call, at the family's version or
// from the workspace as the family was. The platforms it has a package for are those its builds link it into.
function installPlatformPackages(descriptor, {
    spec, name, version, asked, manager, project, platform, spawn, flat,
}) {
    const packages = libraryPackages(descriptor);
    const missing = asked.filter((p) => !packages[p]);
    if (flat && missing.length) throw new Error(`crossbind: ${name} has no package for ${inWords(missing.map(publicPlatform))}. Choose another platform with -p.`);
    if (missing.length > 0) {
        console.log(`crossbind: ${name} has no package for ${inWords(missing)}: a build for ${missing.length > 1 ? 'them' : 'it'} stops, naming ${descriptor.name}.`);
    }
    const platforms = asked.filter((p) => packages[p]);
    const unnamed = platforms.find((p) => typeof packages[p] !== 'string' || registryName(packages[p]) !== packages[p]);
    if (unnamed) {
        throw new Error(`crossbind: ${name} names ${JSON.stringify(packages[unnamed])} as its package for ${unnamed}, which is no package name, so crossbind.config.js lists nothing new.`);
    }
    const range = spec.includes('@workspace:') ? 'workspace:^' : version;
    const declared = dependencyNames(path.join(project, 'package.json'));
    const wanted = [...new Set(platforms.map((p) => packages[p]))].filter(pkg => (flat ? !declared.has(pkg) : !packageDir(project, pkg)));
    wanted.forEach(pkg => assertSpec(`${pkg}@${range}`, platform));
    if (wanted.length > 0) install(manager, wanted.map((pkg) => `${pkg}@${range}`), project, platform, spawn, flat);
    return flat ? platforms.map(publicPlatform) : platforms;
}

// Installs an extension's package into the project and lists it in crossbind.config.js's extensions, with a library's
// platform packages for the platforms the project builds, or those platforms names; a package that package.json has
// already, given by its name alone, is listed without installing it again.
export default async function addExtension(spec, {
    config, platforms: named, env = process.env, platform = process.platform, spawn = spawnSync,
}) {
    assertSpec(spec, platform);
    assertNotOwn(spec);
    const flat = projectOf(config);
    if (config.library) {
        const name = registryName(spec) ?? spec;
        const identifier = importNameOf(name);
        const entry = extensionEntry(JSON.parse(fs.readFileSync(path.join(config.library.root, 'package.json'), 'utf8')));
        throw new Error(`crossbind: edit ${entry} in ${config.library.root} so consumers also get this dependency. Write import ${identifier} from '${name}' and add ${identifier}() to extensions. Declare ${name} in package.json.`);
    }
    const asked = flat ? checkProject({ platforms: named ?? flat.config.platforms }).platforms?.map(buildPlatform) : named ?? projectPlatforms(config);
    if (flat && !asked) throw new Error("crossbind: add needs -p wasm or platforms: ['wasm'] in crossbind.config.js.");
    const { project, base } = config.paths;
    const manifest = path.join(project, 'package.json');
    if (!fs.existsSync(manifest)) throw new Error(`crossbind: crossbind add installs into the project's package.json, which ${project} has none of.`);
    const manager = packageManagerOf(project, env.npm_config_user_agent);
    const before = dependencyNames(manifest);
    if (registryName(spec) === spec && before.has(spec)) console.log(`crossbind: package.json has ${spec} already.`);
    else install(manager, [spec], project, platform, spawn, flat);
    const { name, isAdded } = installedName(spec, before, dependencyNames(manifest), manifest);
    const dir = packageDir(project, name);
    if (!dir) throw new Error(`crossbind: ${name} is in package.json, but not installed: run ${manager} install.`);
    const removal = isAdded ? ` ${manager} ${manager === 'npm' ? 'uninstall' : 'remove'} ${name} removes it.` : '';
    const own = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    const main = !own.crossbind?.extension || (flat && marked(own));
    const entry = extensionEntry(main ? { ...own, crossbind: undefined } : own);
    if (typeof entry !== 'string') {
        if (flat) throw new Error(`crossbind: ${name} needs crossbind-extension in the keywords of package.json.${removal}`);
        throw new Error(`crossbind: ${name} is installed, but it is no crossbind extension: its package.json has no crossbind.extension.${removal}`);
    }
    if (!EXTENSION_ENTRY.test(entry)) {
        throw new Error(`crossbind: ${name}'s crossbind.extension, ${JSON.stringify(entry)}, is no module of its own as ./crossbind.extension.js is, so crossbind.config.js lists nothing new.${removal}`);
    }
    if (!fs.statSync(path.join(dir, entry), { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`crossbind: ${name}'s crossbind.extension names ${entry}, which its package has not, so crossbind.config.js lists nothing new.${removal}`);
    }
    if (!main && !isExported(own.exports, entry)) {
        throw new Error(`crossbind: ${name}'s package.json exports no ${entry}, which crossbind.config.js would import, so it lists nothing new: its exports has to give it, as "./crossbind.extension.js": "./crossbind.extension.js" does.${removal}`);
    }
    // A build sees paths.base alone, and an extension's root is where its files are, links followed.
    const real = fs.realpathSync(dir);
    if (!isUnderBase(real, base)) {
        if (flat) throw new Error(`crossbind: ${name} is outside the project's workspace ${base}. Install it inside this workspace.`);
        // A Windows project's path comes with forward slashes, its real path with backslashes.
        const home = path.resolve(project);
        const above = path.relative(home, commonFolder(home, real)).split(path.sep).join('/') || '.';
        throw new Error(`crossbind: ${name} is in ${real}, outside paths.base, ${base}, which is all a build sees, so crossbind.config.js lists nothing new: set paths: { base: '${above}' } in it, a folder above both, and run crossbind add ${name} again.`);
    }
    const { default: extension } = await import(pathToFileURL(path.join(dir, entry)).href);
    if (typeof extension !== 'function') throw new Error(`crossbind: ${name} must export a function that returns its extension.`);
    const descriptor = extension();
    if (main) {
        checkedContract(descriptor, name, 'update the extension');
        if (!current(descriptor)) throw new Error(`crossbind: ${name}'s main export needs contract 13.`);
    }
    const linked = descriptor?.library
        ? installPlatformPackages(descriptor, {
            spec, name, version: own.version, asked, flat: flat || main, manager, project, platform, spawn,
        })
        : null;
    const specifier = main ? name : `${name}/${entry.slice(2)}`;
    const identifier = importNameOf(name);
    const written = writeExtension(project, specifier, identifier, { create: Boolean(flat) });
    if (!written) {
        throw new Error(`crossbind: ${name} is installed, but ${path.basename(configFileOf(project) ?? 'crossbind.config.js')} is no config crossbind can list it in safely: write import ${identifier} from '${specifier}' and extensions: [${identifier}()] into it yourself.`);
    }
    const file = path.basename(written.file);
    const listed = written.isListed ? `crossbind: ${file} lists ${name} already, as ${written.identifier}()` : `crossbind: listed ${name} in ${file} as ${written.identifier}()`;
    if (linked) console.log(`${listed}, linked into the builds for ${inWords(linked)}; crossbind add ${name} -p <platforms> installs others.`);
    else if (written.isListed) console.log(`${listed}.`);
    else console.log(!flat && isAppProject(config) ? `${listed}, which crossbind app build builds in.` : `${listed}.`);
    return { name, ...written, ...(linked ? { platforms: linked } : {}) };
}
