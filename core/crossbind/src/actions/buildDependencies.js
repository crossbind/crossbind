import fs from 'node:fs';
import { checkLibraries } from '../config/library.js';
import { buildPlatform, isWebTarget } from '../config/targets.js';
import { settingsReader } from '../config/settings.js';
import { setDependencyPaths } from '../config/dependencyPaths.js';
import loadConfig from '../config/loadConfig.js';
import logger from '../utils/logger.js';
import { getBuildTargets } from './target.js';
import buildExternal from './buildExternal.js';
import buildLib from './buildLib.js';
import {
    getRebuildDeps, orderByDependencies, computeDependenciesStamp,
} from '../utils/dependencyRebuild.js';
import withLock from '../kit/lock.js';
import preparePackageSources from './preparePackageSources.js';
import getAbsolutePath from '../utils/getAbsolutePath.js';
import getCMakeListsFilePath from '../utils/getCMakeListsFilePath.js';
import getParentPath from '../utils/getParentPath.js';
import calculateDependencyParameters from '../config/calculateDependencyParameters.js';
import { languageOfPackage, languages } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';

export default async function buildDependencies(config, { targetParams, rebuildOption }) {
    // Before the early returns below: this is the one async step every build path awaits, and the
    // languages' sync work downstream, as cargo's, reads what it resolves. A project with nothing to rebuild still
    // needs it, as Rust's sysroot.
    for (const language of languages()) await roleOf(language).prepare(getBuildTargets(config, targetParams));
    await preparePackageSources(config, getBuildTargets(config, targetParams));
    await buildMissingLanguagePackages(config, getBuildTargets(config, targetParams), targetParams);

    const rebuildDeps = getRebuildDeps(config.allDependencies, rebuildOption);
    if (config.allDependencies.some(dep => dep.library)) {
        for (const target of getBuildTargets(config, targetParams)) checkLibraries(config, target, rebuildDeps);
    }
    if (rebuildDeps.length === 0) return;

    const targets = getBuildTargets(config, targetParams);
    if (targets.length === 0) return;

    const ordered = orderByDependencies(rebuildDeps);

    for (const dep of ordered) {
        const name = dep.general.name;
        const depsDir = `${config.paths.cache}/deps/${name}`;
        if (!dep.library) continue;
        const platform = buildPlatform(dep.library.platform);
        if (!targets.some(t => t.platform === platform)) continue;
        await withLock(`${depsDir}.lock`, () => buildLibrary(dep, config, depsDir, { ...targetParams, platform: [platform] }));
        dep.paths.output = depsDir + '/dist';
        dep.paths.cmakeDir = dep.paths.output + '/prebuilt';
        dep.paths.cmake = dep.paths.cmakeDir + '/CMakeLists.txt';
        config.dependencyParameters = calculateDependencyParameters(config);
        setDependencyPaths(config);
    }
}

// The graph has already settled features and overrides. Reloading the installed package would lose both.
async function buildLibrary(dep, app, dir, params) {
    const paths = {
        ...dep.paths, base: app.paths.base, output: dir + '/dist', build: dir + '/build', cache: dir,
        cmake: getCMakeListsFilePath(dep.library.root, { rootOnly: true }),
    };
    paths.cmakeDir = getParentPath(paths.cmake);
    const scoped = {
        ...dep, paths, targets: app.targets, system: app.system, extensions: app.extensions,
        library: { ...dep.library, links: undefined }, dependencies: dep.allDependencies,
        declaredOptions: app.declaredOptions, allDependencyPaths: app.allDependencyPaths,
    };
    scoped.forTarget = settingsReader(scoped.library, { library: true, platform: params.platform[0], owner: scoped });
    scoped.dependencyParameters = calculateDependencyParameters(scoped, app);
    if (scoped.library.recipe) await buildExternal(scoped, params);
    else buildLib(scoped, params);
}

const paramsOf = (target) => ({
    platform: [target.platform], arch: [target.arch], runtime: [target.runtime], buildType: [target.buildType], output: [target.output],
});

// A language's package, as a cargo package, carries every target in ONE package, so unlike a platform-split port there
// is no "this sibling isn't for this target" case: a missing prebuilt means it was never built.
// Nothing else builds these packages - buildDependencies only rebuilds deps that carry a source
// recipe, and such a package carries none - so an app with a plugin used to need a manual
// pre-build step nobody had written down. Worse, only the cmake link asserts the dependency is
// there: on wasm a missing one silently drops out and the module builds clean, then dies at init.
// Build it here instead, in the dependency's own package, where its prebuilt belongs.
async function buildMissingLanguagePackages(config, buildTargets, targetParams) {
    if (buildTargets.length === 0) return;
    const packages = (config.allDependencies ?? []).filter((dep) => dep !== config && languageOfPackage(dep));
    if (packages.length === 0) return;
    const roleOfPackage = (dep) => roleOf(languageOfPackage(dep));
    // Bridges read every header for the first wasm target (see preparePackageSources), which an app configured for
    // another wasm runtime does not build: there a dependency built for the app's runtime alone counts as half built.
    const bridgeTarget = buildTargets.some(isWebTarget) ? config.targets.find(isWebTarget) : undefined;
    const extraTarget = bridgeTarget && !buildTargets.some((target) => target.path === bridgeTarget.path) ? bridgeTarget : undefined;
    const targets = extraTarget ? [...buildTargets, extraTarget] : buildTargets;
    // A prebuilt from another runtime of its language counts as missing (rust/index.js's isPrebuiltStale): linked, it
    // carries stale glue or clashes with the others.
    const prebuiltOf = (dep, target) => [target.path, target.releasePath]
        .map((targetPath) => `${dep.paths.output}/prebuilt/${targetPath}`)
        .find((dir) => fs.existsSync(dir)) ?? `${dep.paths.output}/prebuilt/${target.path}`;
    const isBuilt = (dep, target) => dep.functions.isEnabled(target)
        && !roleOfPackage(dep).isPrebuiltStale(prebuiltOf(dep, target), target);
    const missing = packages.filter((dep) => targets.some((target) => !isBuilt(dep, target)));

    for (const dep of missing) {
        const name = dep.general.name;
        // isEnabled reads the filesystem on every call, so a build that lands while this one waits
        // for the lock is picked up without any state to refresh.
        await withLock(`${dep.paths.output}.autobuild.lock`, async () => {
            if (targets.every((target) => isBuilt(dep, target))) return;
            logger.info(`crossbind: building ${dep.export.type} dependency "${name}" - it has no prebuilt from this ${roleOfPackage(dep).runtime} for this target yet…`);
            const scoped = await loadConfig(dep.paths.project);
            scoped.targets = config.targets;
            buildLib(scoped, targetParams);
            if (extraTarget) buildLib(scoped, paramsOf(extraTarget));
        });
        // loadConfig resolved a never-built package's CMakeLists to the CLI's own, and isEnabled and the link read it.
        dep.paths.cmake = getAbsolutePath(dep.paths.project, getCMakeListsFilePath(dep.paths.output));
        dep.paths.cmakeDir = getParentPath(dep.paths.cmake);
    }
    if (missing.length > 0) config.dependencyParameters = calculateDependencyParameters(config);

    // The build above is the fix; this is the guard behind it. assertDependsBuilt only runs while
    // the cmake link is being configured, so a cached native build skips the check and a missing
    // package of a language reaches the app anyway - measured on wasm as a clean BUILD=0 whose module
    // then failed 22 of 43 conformance features at init. Here the answer is known either way.
    const unresolved = missing.filter((dep) => targets.some((target) => !isBuilt(dep, target)));
    if (unresolved.length > 0) {
        const [first] = unresolved;
        const names = unresolved.map((dep) => `"${dep.general.name}"`).join(', ');
        throw new Error(`crossbind: ${first.export.type} ${unresolved.length > 1 ? 'dependencies' : 'dependency'} ${names} still `
            + `${unresolved.length > 1 ? 'have' : 'has'} no prebuilt built from the current ${roleOfPackage(first).runtime} for ${targets.map((t) => t.path).join(', ')} `
            + 'after building. Linking without it produces a module that builds clean and dies at init.');
    }
}

export function getDependenciesStamp(config) {
    return computeDependenciesStamp(config.allDependencies);
}
