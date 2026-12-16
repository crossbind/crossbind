import { checkExtensions } from '../publish/plan.js';
import { checkChannels, current } from '../config/extension.js';
import { checkProject } from '../config/jobs.js';
import { isFlat, targetSpecs, translate, validate } from '../config/settings.js';
import { buildPlatform, publicPlatform, resolvePlatform } from '../config/targets.js';
import fs from 'node:fs';
import path from 'node:path';
import loadSystemConfig, { systemConfigPath } from '../utils/systemConfig.js';
import loadJs from '../utils/loadJs.js';
import { configFileOf } from '../utils/configFile.js';
import {
    composedOverride, resolveDependencyOverride, resolveDependencyReplace, restampIdentity, resolveExcludedNames, getOverrideKey, identityNames,
} from '../utils/overrideDependency.js';
import projectGraph, { hasRecipe, ownLibrary, projectExtensions } from '../utils/projectGraph.js';
import { inWords } from '../utils/extensionGraph.js';
import rootOverrides from '../utils/rootOverrides.js';
import loadJson from '../utils/loadJson.js';
import getParentPath from '../utils/getParentPath.js';
import getAbsolutePath from '../utils/getAbsolutePath.js';
import fixPackageName from '../utils/fixPackageName.js';
import getCMakeListsFilePath from '../utils/getCMakeListsFilePath.js';
import calculateDependencyParameters from './calculateDependencyParameters.js';
import logger from '../utils/logger.js';
import { PLATFORMS, RUNTIME_ENVS } from '../utils/targets.js';
import { checkedPackages, packageSourcesOf } from '../utils/packageSources.js';
import isSourceCmakePackage from '../utils/isSourceCmakePackage.js';
import { listedExtension, ownPackages, withoutNamed } from '../utils/appExtensions.js';
import { hostOf } from '../utils/appProject.js';
import { checkedAppKeys } from '../utils/appOptions.js';
import { languagesOf } from '../utils/languages.js';
import { C_TYPES } from '../utils/packageType.js';
import { changedConfig, mergePatch } from '../utils/configChanges.js';
// import getCmakeParameters from './getCmakeParameters.js';

// For the project being built only: dependency builds load published configs that may still set
// export.bundle.
export function assertBinarySelection(config) {
    if ('bundle' in config.export) {
        throw new Error('crossbind: export.bundle was removed. A build makes binaries only for the runtime environments it is asked for: -e on the command line, target.runtimeEnv in crossbind.config.js, or a bundler plugin. Remove export.bundle.');
    }
    const { runtimeEnv } = config.target;
    if (runtimeEnv !== undefined && runtimeEnv !== null && !RUNTIME_ENVS.includes(runtimeEnv)) {
        throw new Error(`crossbind: target.runtimeEnv must be one of ${RUNTIME_ENVS.join(', ')} (got ${JSON.stringify(runtimeEnv)}).`);
    }
}

// The export each loaded config was filled from, as crossbind read it, which an extension's api shows.
const exports = new WeakMap();
export const exportOf = (config) => exports.get(config) ?? null;

const projects = new WeakMap();
export const projectOf = config => projects.get(config);
// The platforms each extension of a loaded config's graph builds, which a build's -p is checked against.
const platformSupport = new WeakMap();
export const platformSupportOf = (config) => platformSupport.get(config) ?? [];

// The project's folder, which its config names or else the folder crossbind runs in, and its base, all a build sees.
export function projectPaths(paths, cwd = process.cwd()) {
    const named = paths.project || (paths.config ? getParentPath(paths.config) : null);
    const project = named ? getAbsolutePath(null, named) : cwd;
    return { project, base: getAbsolutePath(project, paths.base) || project };
}

const OLD_DECLARATION = /^([a-z]+)Dependencies$/;

// The keys a config once declared a source's packages under, which its call in extensions takes now.
function assertNoPackagesKey(given, file) {
    if (given.packages !== undefined) {
        const names = given.packages !== null && typeof given.packages === 'object' ? Object.keys(given.packages) : [];
        const calls = names.length > 0 ? inWords(names.map((name) => `${name}({ … })`)) : "each source's call";
        throw new Error(`crossbind: packages in ${file} is no longer read: write ${calls} in extensions instead, each with what packages held for it.`);
    }
    const old = Object.keys(given).find((key) => OLD_DECLARATION.test(key) && key !== 'excludedDependencies');
    if (old) throw new Error(`crossbind: ${old} in ${file} is no longer read: write ${old.match(OLD_DECLARATION)[1]}({ … }) in extensions instead, with what it held.`);
}

// The keys of C and C++ headers a config once had, which cpp({ ... }) takes now under the same names: export's by their
// own.
const CPP_KEYS = [
    ['paths', 'header'], ['paths', 'module'], ['ext', 'header'], ['ext', 'module'], ['types'], ['export', 'bindings', 'headers'], ['export', 'publicHeaders'],
    ['export', 'headerPrelude'], ['export', 'ignoredDeclarations'], ['export', 'swigPreamble'], ['export', 'swigInlineIncludes'],
];
const shapeOf = ([first, ...rest]) => (rest.length === 0 ? first : `${first}: { ${shapeOf(rest)} }`);

function assertNoCppKeys(given, file) {
    if (given.paths?.bridge !== undefined) throw new Error(`crossbind: paths.bridge in ${file} is no longer read: a header's bridge is written in the build folder.`);
    const old = CPP_KEYS.find((keys) => keys.reduce((value, key) => value?.[key], given) !== undefined);
    if (!old) return;
    const shape = shapeOf(old[0] === 'export' ? old.slice(1) : old);
    throw new Error(`crossbind: ${old.join('.')} in ${file} is cpp's now: give it as cpp({ ${shape} }) in extensions, with cpp from '@crossbind/extension-cpp/crossbind.extension.js' (crossbind add @crossbind/extension-cpp).`);
}

// An app's settings, which app({ … }) takes now.
function assertNoAppKey(exported, file) {
    if (exported.app === undefined) return;
    throw new Error(`crossbind: app in ${file} is the app host's now: give an app's settings as app({ … }) in extensions, with app from '@crossbind/extension-app/crossbind.extension.js' (crossbind add @crossbind/extension-app).`);
}

// The extensions with a publisher's changes to an app's settings merged into the options of the host that takes them.
const withAppChanges = (extensions, changes) => (changes === undefined ? extensions
    : extensions.map((extension) => (extension === hostOf(extensions) ? { ...extension, options: mergePatch(extension.options ?? {}, changes) } : extension)));

// The names of the app host's own extensions, which without leaves out of an app: none where the project lists no host.
function hostExtensionNames(extensions) {
    const host = hostOf(extensions);
    return host ? ownPackages(host.root).map((name) => name.slice('@crossbind/extension-'.length)) : [];
}

// A name can belong to a different platform. Only inspect other graphs for names still unaccounted for.
async function checkWithout({ config, platform }, dir, family, graph) {
    const missing = new Set(config.without);
    const accept = (omitted, extensions) => {
        for (const name of omitted) missing.delete(name);
        for (const name of hostExtensionNames(extensions)) missing.delete(name);
    };
    accept(graph.omitted, graph.extensions);
    // A CLI or CI selection can be just one slice of a project with no declared platform list.
    const platforms = config.platforms?.map(resolvePlatform) ?? PLATFORMS.map(publicPlatform);
    for (const other of new Set(platforms)) {
        if (!missing.size) return;
        if (other === platform) continue;
        const own = current(family?.descriptor) ? family.descriptor : null;
        const { omitted, resolved } = await projectExtensions(translate(config, dir, other), dir, other, own);
        accept(omitted, resolved);
    }
    if (missing.size) throw new Error(`crossbind: without in crossbind.config.js names no extension in this project: ${[...missing].join(', ')}.`);
}

// The project's config, with the changes a publisher makes for its build, as a JSON merge patch of the export, whose app
// patches the app's settings; isFresh reads its files again, as an upload of more than one platform does once a check
// may have written into them.
export default async function loadConfig(configDir = process.cwd(), configName = 'crossbind.config', { changes = null, isFresh = false, platform, source } = {}) {
    const exported = source ?? (await loadJs(configDir, configName, undefined, { isFresh }) || {});
    assertNoAppKey(exported, `${configDir}/${configName}`);
    const { app: appChanges, ...exportChanges } = changes ?? {};
    let given = changes ? changedConfig(exported, exportChanges) : exported;
    if ('dependencies' in given) {
        throw new Error("crossbind: dependencies in crossbind.config.js is no longer read: list each library in extensions, as extensions: [gdal()] with gdal from '@crossbind/extension-gdal/crossbind.extension.js' is, or add it with crossbind add @crossbind/extension-gdal.");
    }
    assertNoPackagesKey(given, `${configDir}/${configName}`);
    assertNoCppKeys(given, `${configDir}/${configName}`);
    if (given.excludedDependencies?.length) {
        logger.info('crossbind: `excludedDependencies` in crossbind.config.js is no longer read — name what to leave out in without: [<name>].');
    }
    // The extensions the config lists, what they bring and the libraries those link, as the dependencies and extensions
    // the rest of crossbind reads.
    let project;
    const family = await ownLibrary(configDir);
    const flat = isFlat(given);
    if (!flat && current(family?.descriptor)) {
        const file = configName === 'crossbind.config' && configFileOf(configDir);
        throw new Error(`crossbind: ${family.descriptor.name}: ${file ? path.basename(file) : configName} uses the old config format. Move the library settings to index.js and keep only project settings in the new format.`);
    }
    if (flat) {
        const fixed = current(family?.descriptor) && family.platform ? publicPlatform(family.platform) : undefined;
        if (fixed) given = { ...given, platforms: [fixed] };
        if (family?.descriptor?.library?.threading === 'mt' && (fixed ?? given.platforms?.[0] ?? platform) === 'wasm' && !given.threading) {
            given = { ...given, threading: 'mt' };
        }
        validate(given, { deferSelection: true });
        const requested = typeof platform === 'function' ? platform(given) : platform;
        const selected = resolvePlatform(requested ?? given.platforms?.[0] ?? 'wasm');
        project = { config: given, platform: selected, fixed };
        given = translate(given, configDir, selected, current(family?.descriptor) ? family.descriptor.name : undefined);
    }
    const graph = await projectGraph(given, configDir, project?.platform, family, project?.config.output);
    if (project && given.without?.length) await checkWithout(project, configDir, family, graph);
    if (graph.own) {
        const { general, paths, library, build } = graph.own;
        given = {
            ...given, library, build, general, export: graph.own.export,
            paths: { ...given.paths, ...paths, output: project.config.outDir ?? paths.output },
        };
    }
    const extensions = withAppChanges(graph.extensions, appChanges);
    // An app's settings are the options of the host it lists, as app({ id }) gives them.
    const config = {
        ...given, app: hostOf(extensions)?.options, dependencies: graph.dependencies, extensions,
    };
    const overrides = rootOverrides(given, { configDir, isLibrary: graph.isLibrary });
    const exclude = resolveExcludedNames(overrides);
    const seen = new Set();
    const output = getFilledConfig(config, {
        isDepend: false, flat: Boolean(project), exclude, seen, replaces: overrides, declared: graph.declared, declaredOptions: graph.options,
    });
    if (project) {
        for (const item of output.extensions) {
            const source = graph.platforms.find(entry => entry.descriptor.name === item.name);
            if (source && !source.direct) item.by = source.via;
        }
        checkChannels(output.extensions);
        checkExtensions(output.extensions.filter(current));
        project.extensions = output.extensions;
        checkProject({ ...project.config, extensions: output.extensions }, { library: Boolean(family) });
    }
    output.excludedDependencies = exclude;

    const build = await loadJs(configDir, 'crossbind.build', undefined, { isFresh });

    if (build) {
        build.withBuildConfig = true;
    }
    output.build = { ...build, ...output.build };

    // A library whose features differ from its prebuilt's builds from source, and the app's own override over that.
    output.allDependencies.forEach((d) => {
        if (d.library) {
            d.extensions = output.extensions;
            d.rebuild = d.library.rebuild;
            if (d.rebuild) {
                d.paths.output = `${output.paths.cache}/deps/${d.general.name}/dist`;
                d.paths.cmakeDir = d.paths.output + '/prebuilt';
                d.paths.cmake = d.paths.cmakeDir + '/CMakeLists.txt';
            }
            return;
        }
        const featured = resolveDependencyOverride(graph.featureBuilds, d)?.override;
        if (featured && !hasRecipe(d.paths.project)) {
            const what = inWords(Object.entries(featured.features).map(([feature, isOn]) => `${feature} ${isOn ? 'on' : 'off'}`));
            const library = d.general.extension;
            throw new Error(`crossbind: ${library}: ${what} needs ${library} built from source, and ${d.package?.name ?? d.general.name} has no recipe (crossbind.build.js) to build it with.`);
        }
        const override = composedOverride(featured, overrides ? resolveDependencyOverride(overrides, d)?.override : null);
        if (override) {
            d.overrideBuild = override;
            d.rebuild = true;
        }
    });
    // Only recipes use this closure. Keep the flat, ordered list for the project's link.
    const byName = new Map(output.allDependencies.filter(d => d.library).map(d => [d.general.name, d]));
    const children = dep => dep.library.links.map(name => byName.get(name)).filter(Boolean);
    for (const dep of byName.values()) {
        const closure = new Set(children(dep));
        for (const child of closure) children(child).forEach(next => closure.add(next));
        dep.allDependencies = [...closure];
    }
    if (overrides) {
        const extensionNames = [...hostExtensionNames(graph.extensions), ...graph.extensions.map(({ name }) => name)];
        const unmatched = Object.keys(overrides).filter((k) => !seen.has(k) && !extensionNames.includes(k) && !(project && given.without?.includes(k)));
        if (unmatched.length) {
            logger.info(`crossbind: overrides and without in crossbind.config.js name no library the project links: ${unmatched.join(', ')}. It links ${[...seen].sort().join(', ')}.`);
        }
    }

    // Consume any dependency already rebuilt from source (buildDependencies writes the marker) so the
    // fresh artifacts win across processes — e.g. Android rebuilds at the Gradle config phase and is
    // consumed when the CMake phase reloads the config.
    output.allDependencies.forEach((d) => {
        if (d.library) return;
        const depsDir = `${output.paths.cache}/deps/${d.general.name}`;
        const meta = loadJson(`${depsDir}/.crossbind-rebuild.json`);
        if (!meta || meta.key !== getOverrideKey(d)) return;
        if (!fs.existsSync(`${depsDir}/dist/prebuilt/CMakeLists.txt`)) {
            logger.info(`crossbind: rebuilt cache for "${d.general.name}" is incomplete (missing dist/prebuilt/CMakeLists.txt) — using prebuilt. Rebuild, or reset with \`crossbind clean-deps\`.`);
            return;
        }
        d.paths.output = `${depsDir}/dist`;
        if (d.export.libName.some((n) => fs.existsSync(`${depsDir}/${n}.xcframework`))) {
            d.paths.project = depsDir;
        }
    });

    if (byName.size) output.dependencyParameters = calculateDependencyParameters(output);
    output.paths.systemConfig = systemConfigPath();
    output.system = loadSystemConfig();

    if (project) {
        output.channels = true;
        projects.set(output, { ...project, library: graph.isLibrary });
    }
    exports.set(output, project?.config ?? given);
    platformSupport.set(output, graph.platforms);
    return output;
}

// Direct and transitive dependencies, one entry per package directory.
export function flattenDependencies(dependencies) {
    const output = {};
    [...dependencies, ...dependencies.map((d) => d.allDependencies).flat()].forEach((d) => {
        output[d.paths.project] = d;
    });
    return Object.values(output);
}

// What a package is: the language its config lists with what makes it that language's, as rust({ crate: '.' }) does,
// its type named as the language and its options as listed; C or C++ otherwise, built with CMake or from its sources.
function packageTypeOf(config) {
    const { name } = config.general;
    const written = config.export.type;
    const builtBy = (Array.isArray(config.extensions) ? config.extensions : []).find((extension) => extension?.language?.isPackage?.(extension.options));
    if (builtBy) {
        if (written !== undefined) throw new Error(`crossbind: ${name} is built by ${builtBy.name}, as its extensions say: remove export.type.`);
        return { type: builtBy.name, options: builtBy.options };
    }
    if (written !== undefined && !C_TYPES.includes(written)) {
        throw new Error(`crossbind: ${name}'s export.type '${written}' is no longer read: a package another language builds lists that language's extension in extensions, with what makes the package its own.`);
    }
    return { type: written ?? 'cmake' };
}

export function getFilledConfig(config, options = { isDepend: false }) {
    const exclude = options.exclude || [];
    const { seen, replaces } = options;

    const dependencies = (config.dependencies || [])
        .map((d) => {
            const filled = getFilledConfig(d, { isDepend: true, exclude, seen, replaces });
            const replacement = resolveDependencyReplace(replaces, filled);
            if (!replacement) return filled;
            return restampIdentity(getFilledConfig(replacement, { isDepend: true, exclude, seen, replaces }), filled);
        })
        .filter((fd) => {
            const names = identityNames(fd);
            names.forEach((n) => seen?.add(n));
            return !names.some((n) => exclude.includes(n));
        });

    const newConfig = {
        general: config.general || {},
        ...(config.library && { library: config.library }),
        dependencies,
        // 'sync' types the direct surface; 'promise' wraps every generated method return
        // for useWorker-style runtimes (constructors stay sync-typed: await new X()).
        dts: config.dts || 'sync',
        // Cloned: raw crossbind.config modules are import singletons; later path mutations
        // (e.g. rebuild-marker consumption) must not leak into them across loadConfig calls.
        paths: { ...(config.paths || {}) },
        ext: config.ext || {},
        export: config.export || {},
        targetSpecs: config.targetSpecs || [],
        build: config.build || {},
        target: config.target || {},
        // An app's identity: its bundle id, on iOS the Apple team that signs it, the name it shows and its desktop window.
        app: config.app || {},
        // An app's own WASI command as an npm command, by the bin map a port's recipe has (see actions/publishBinary.js).
        bin: config.bin,
        // What an app's host builds in beside its own extensions.
        extensions: config.extensions || [],
        // What the project leaves out, of the libraries it links and of the extensions its app has (rootOverrides.js).
        without: config.without || [],
        // The license files crossbind licenses writes: sourceTag is the git tag a published package's source is at.
        licenses: config.licenses || {},
        package: null,
        functions: config.functions || {},
    };

    if (!['sync', 'promise'].includes(newConfig.dts)) {
        throw new Error(`crossbind: "dts" must be 'sync' or 'promise' (got '${newConfig.dts}').`);
    }
    if (newConfig.licenses.sourceTag !== undefined && typeof newConfig.licenses.sourceTag !== 'string') {
        throw new Error(`crossbind: "licenses.sourceTag" must be a string such as 'v{version}' (got '${newConfig.licenses.sourceTag}').`);
    }
    if (newConfig.targetSpecs.some((t) => Array.isArray(t?.specs?.cmake))) {
        throw new Error('crossbind: "targetSpecs[].specs.cmake" must be an object such as { compileOptions: [\'-O3\'] } (got an array). CMake configure flags (-D...) belong in a recipe\'s getBuildParams.');
    }

    const { project, base } = projectPaths(newConfig.paths);
    newConfig.paths.project = project;

    newConfig.package = loadJson(`${newConfig.paths.project}/package.json`);

    if (!newConfig?.general?.name) {
        if (!newConfig.package) {
            throw new Error(`crossbind: no package.json found in ${newConfig.paths.project}. Run crossbind from your project root, or scaffold a project with \`npm create crossbind@beta\`.`);
        }
        newConfig.general.name = fixPackageName(newConfig.package.name) || 'crossbindsample';
    }

    const getPath = getAbsolutePath.bind(null, newConfig.paths.project);

    newConfig.paths.base = base;
    newConfig.paths.cache = getPath(newConfig.paths.cache) || getPath('.crossbind');
    newConfig.paths.build = getPath(newConfig.paths.build) || getPath(`${newConfig.paths.cache}/build`);
    newConfig.paths.native = (newConfig.paths.native || ['src/native']).map((p) => getPath(p));
    newConfig.paths.output = getPath(newConfig.paths.output) || newConfig.paths.build;
    const language = (Array.isArray(config.extensions) ? config.extensions : []).find(extension => extension?.language?.sourcesOf)?.language;
    const sources = language?.sourcesOf(options.declaredOptions?.[language.name]?.find(call => call.isRoot)?.options);
    if (sources?.extensions) newConfig.ext.source = sources.extensions;
    if (sources?.cmake) {
        newConfig.paths.cmake = getPath(sources.cmake);
        if (!fs.statSync(newConfig.paths.cmake, { throwIfNoEntry: false })?.isFile()) {
            throw new Error(`crossbind: missing CMake file ${newConfig.paths.cmake}.`);
        }
    }
    newConfig.paths.cmake = options.isDepend ? getPath(getCMakeListsFilePath(newConfig.paths.output)) : (
        getPath(newConfig.paths.cmake || getCMakeListsFilePath(newConfig.paths.project, { rootOnly: Boolean(options.flat) }))
    );
    newConfig.paths.cmakeDir = getParentPath(newConfig.paths.cmake);
    newConfig.paths.cli = getParentPath(getParentPath(import.meta.url));
    newConfig.paths.cliCMakeListsTxt = `${newConfig.paths.cli}/assets/cmake/CMakeLists.txt`;

    newConfig.ext.source = newConfig.ext.source || ['c', 'cpp', 'cxx', 'cc'];

    newConfig.export = { ...newConfig.export, ...packageTypeOf(newConfig) };
    newConfig.export.header = newConfig.export.header || 'include';
    newConfig.export.libPath = getPath(newConfig.export.libPath || 'lib');
    newConfig.export.libName = newConfig.export.libName || [newConfig.general.name];
    newConfig.export.binHeaders = newConfig.export.binHeaders || [];

    if (newConfig.library) {
        const own = targetSpecs(newConfig.library, { library: true, platform: buildPlatform(newConfig.library.platform), owner: newConfig });
        newConfig.targetSpecs = options.isDepend ? own : [...own, ...newConfig.targetSpecs];
    }
    newConfig.allDependencies = flattenDependencies(newConfig.dependencies);

    if (!Array.isArray(newConfig.extensions)) throw new Error('crossbind: "extensions" must be a list of extensions, as their packages\' crossbind.extension.js gives them.');
    // A dependency's extensions serve its own build: the project that links it has what its library's descriptor brings.
    if (options.isDepend) newConfig.extensions = [];
    newConfig.extensions = newConfig.extensions.map((extension, i) => listedExtension(extension, `extensions[${i}]`, newConfig.paths.base));
    const twice = newConfig.extensions.find(({ name }, i) => newConfig.extensions.findIndex((other) => other.name === name) !== i);
    if (twice) throw new Error(`crossbind: "extensions" lists two extensions named ${twice.name}.`);
    if (!options.isDepend) {
        checkedAppKeys(newConfig.app, newConfig.extensions);
        // without leaves out what it names of every kind, as a store whose build leaves out updater.
        newConfig.extensions = withoutNamed(newConfig.extensions, newConfig);
    }

    // What the project's graph declares to each extension, as conan({ zlib: '1.3.2' }) declares zlib to conan, a
    // package source's as its own check takes it. A package installs nothing for the project that depends on it, so a
    // dependency has none.
    newConfig.packageSources = packageSourcesOf(newConfig.extensions);
    newConfig.packages = checkedPackages(newConfig.packageSources, options.declared);
    // What the graph's calls give each extension that is no library, each by its declarer (sourceDeclarations.js).
    newConfig.declaredOptions = options.declaredOptions ?? {};
    // The project's languages, checked as its state chooses them, stop a config that would build a file twice.
    if (!options.isDepend) languagesOf(newConfig);

    if (newConfig.target.runtime !== 'mt' && newConfig.allDependencies.some((d) => d?.target?.runtime === 'mt')) {
        newConfig.target.runtime = 'mt';
    }

    // A package that ships its sources serves every target.
    if (options.isDepend && newConfig.library) {
        newConfig.functions.isEnabled = target => newConfig.library.platform === publicPlatform(target.platform);
    }
    newConfig.functions.isEnabled = newConfig.functions.isEnabled || ((target) => (
        isSourceCmakePackage(newConfig)
        || fs.existsSync(`${newConfig.paths.cmakeDir}/${target.path}`)
        || fs.existsSync(`${newConfig.paths.cmakeDir}/${target.releasePath}`)
        || (target.platform === 'ios' && fs.existsSync(`${newConfig.paths.cmakeDir}/../../${newConfig.general.name}-${target.runtime}.xcframework`))
    ));

    newConfig.dependencyParameters = calculateDependencyParameters(newConfig);
    // newConfig.cmakeParameters = getCmakeParameters(newConfig);

    return newConfig;
}
