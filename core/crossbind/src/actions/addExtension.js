import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { configFileOf } from '../utils/configFile.js';
import { writeExtension } from '../utils/configWriter.js';
import { isUnderBase } from '../utils/replaceBasePathForDocker.js';
import { packagesOfCrossbind } from '../utils/crossbindExtensions.js';
import { projectOf } from '../state/loadConfig.js';
import { current, extensionEntry } from '../config/extension.js';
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
// Only a JavaScript module within the package can supply its descriptor.
const EXTENSION_ENTRY = /^\.\/(?:[\w-][\w.-]*\/)*[\w-][\w.-]*\.m?js$/;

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

// Installs the specs into the project with its package manager, in one call, as its owner would at a terminal.
function install(manager, specs, project, platform, spawn) {
    const spec = specs.join(' ');
    const args = [manager === 'npm' ? 'install' : 'add', '-D', ...specs];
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

// A library's platform packages for the platforms asked, those not installed yet in one call, at the family's version or
// from the workspace as the family was. The platforms it has a package for are those its builds link it into.
function installPlatformPackages(descriptor, {
    spec, name, version, asked, manager, project, platform, spawn,
}) {
    const packages = libraryPackages(descriptor);
    const missing = asked.filter((p) => !packages[p]);
    if (missing.length) throw new Error(`crossbind: ${name} has no package for ${inWords(missing.map(publicPlatform))}. Choose another platform with -p.`);
    const range = spec.includes('@workspace:') ? 'workspace:^' : version;
    const declared = dependencyNames(path.join(project, 'package.json'));
    const wanted = [...new Set(asked.map((p) => packages[p]))].filter(pkg => !declared.has(pkg));
    wanted.forEach(pkg => assertSpec(`${pkg}@${range}`, platform));
    if (wanted.length > 0) install(manager, wanted.map((pkg) => `${pkg}@${range}`), project, platform, spawn);
    return asked.map(publicPlatform);
}

// Installs an extension's package into the project and lists it in crossbind.config.js's extensions, with a library's
// platform packages for the platforms the project builds, or those platforms names; a package that package.json has
// already, given by its name alone, is listed without installing it again.
export default async function addExtension(spec, {
    config, platforms: named, env = process.env, platform = process.platform, spawn = spawnSync,
}) {
    assertSpec(spec, platform);
    assertNotOwn(spec);
    if (config.library) {
        const name = registryName(spec) ?? spec;
        const identifier = importNameOf(name);
        const entry = extensionEntry(JSON.parse(fs.readFileSync(path.join(config.library.root, 'package.json'), 'utf8')));
        throw new Error(`crossbind: edit ${entry} in ${config.library.root} so consumers also get this dependency. Write import ${identifier} from '${name}' and add ${identifier}() to extensions. Declare ${name} in package.json.`);
    }
    const asked = checkProject({ platforms: named ?? projectOf(config).config.platforms, extensions: config.extensions }).platforms?.map(buildPlatform);
    if (!asked) throw new Error("crossbind: add needs -p wasm or platforms: ['wasm'] in crossbind.config.js.");
    const { project, base } = config.paths;
    const manifest = path.join(project, 'package.json');
    if (!fs.existsSync(manifest)) throw new Error(`crossbind: crossbind add installs into the project's package.json, which ${project} has none of.`);
    const manager = packageManagerOf(project, env.npm_config_user_agent);
    const before = dependencyNames(manifest);
    if (registryName(spec) === spec && before.has(spec)) console.log(`crossbind: package.json has ${spec} already.`);
    else install(manager, [spec], project, platform, spawn);
    const { name, isAdded } = installedName(spec, before, dependencyNames(manifest), manifest);
    const dir = packageDir(project, name);
    if (!dir) throw new Error(`crossbind: ${name} is in package.json, but not installed: run ${manager} install.`);
    const removal = isAdded ? ` ${manager} ${manager === 'npm' ? 'uninstall' : 'remove'} ${name} removes it.` : '';
    const own = JSON.parse(fs.readFileSync(path.join(dir, 'package.json'), 'utf8'));
    const entry = extensionEntry(own);
    if (!entry) throw new Error(`crossbind: ${name} needs crossbind-extension in the keywords of package.json.${removal}`);
    if (!EXTENSION_ENTRY.test(entry)) throw new Error(`crossbind: ${name}'s main export must be a JavaScript file in the package.${removal}`);
    if (!fs.statSync(path.join(dir, entry), { throwIfNoEntry: false })?.isFile()) {
        throw new Error(`crossbind: ${name}'s main export names ${entry}, which its package has not, so crossbind.config.js lists nothing new.${removal}`);
    }
    if (!isUnderBase(fs.realpathSync(dir), base)) {
        throw new Error(`crossbind: ${name} is outside the project's workspace ${base}. Install it inside this workspace.`);
    }
    const { default: extension } = await import(pathToFileURL(path.join(dir, entry)).href);
    if (typeof extension !== 'function') throw new Error(`crossbind: ${name} must export a function that returns its extension.`);
    const descriptor = extension();
    checkedContract(descriptor ?? {}, name, 'update the extension');
    if (!current(descriptor)) throw new Error(`crossbind: ${name}'s main export needs contract 13.`);
    const linked = descriptor?.library
        ? installPlatformPackages(descriptor, {
            spec, name, version: own.version, asked, manager, project, platform, spawn,
        })
        : null;
    const identifier = importNameOf(name);
    const written = writeExtension(project, name, identifier, { create: true });
    if (!written) {
        throw new Error(`crossbind: ${name} is installed, but ${path.basename(configFileOf(project) ?? 'crossbind.config.js')} is no config crossbind can list it in safely: write import ${identifier} from '${name}' and extensions: [${identifier}()] into it yourself.`);
    }
    const file = path.basename(written.file);
    const listed = written.isListed ? `crossbind: ${file} lists ${name} already, as ${written.identifier}()` : `crossbind: listed ${name} in ${file} as ${written.identifier}()`;
    if (linked) console.log(`${listed}, linked into the builds for ${inWords(linked)}; crossbind add ${name} -p <platforms> installs others.`);
    else console.log(`${listed}.`);
    return { name, ...written, ...(linked ? { platforms: linked } : {}) };
}
