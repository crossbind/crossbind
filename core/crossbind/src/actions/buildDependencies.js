import fs from 'node:fs';
import { checkLibraries } from '../config/library.js';
import { buildPlatform } from '../config/targets.js';
import { targetSpecs } from '../config/settings.js';
import state, { setAllDependecyPaths } from '../state/index.js';
import loadConfig from '../state/loadConfig.js';
import loadJson from '../utils/loadJson.js';
import writeJson from '../utils/writeJson.js';
import logger from '../utils/logger.js';
import { getBuildTargets } from './target.js';
import buildExternal from './buildExternal.js';
import buildLib from './buildLib.js';
import createXCFramework from './createXCFramework.js';
import { mergeBuildOverride, getOverrideKey } from '../utils/overrideDependency.js';
import {
    isCached, getRebuildDeps, orderByDependencies, computeDependenciesStamp,
} from '../utils/dependencyRebuild.js';
import withLock from '../kit/lock.js';
import preparePackageSources from './preparePackageSources.js';
import getAbsolutePath from '../utils/getAbsolutePath.js';
import getCMakeListsFilePath from '../utils/getCMakeListsFilePath.js';
import getParentPath from '../utils/getParentPath.js';
import calculateDependencyParameters from '../state/calculateDependencyParameters.js';
import { languageOfPackage, languages } from '../utils/languages.js';
import { roleOf } from '../utils/languageRoles.js';

export default async function buildDependencies({ targetParams, rebuildOption }) {
    // Before the early returns below: this is the one async step every build path awaits, and the
    // languages' sync work downstream, as cargo's, reads what it resolves. A project with nothing to rebuild still
    // needs it, as Rust's sysroot.
    for (const language of languages()) await roleOf(language).prepare(getBuildTargets(targetParams));
    await preparePackageSources(getBuildTargets(targetParams));
    await buildMissingLanguagePackages(getBuildTargets(targetParams), targetParams);

    const rebuildDeps = getRebuildDeps(state.config.allDependencies, rebuildOption);
    if (state.config.allDependencies.some(dep => dep.library)) {
        for (const target of getBuildTargets(targetParams)) checkLibraries(state.config, target, rebuildDeps);
    }
    if (rebuildDeps.length === 0) return;

    const targets = getBuildTargets(targetParams);
    if (targets.length === 0) return;
    const hasIos = targets.some((t) => t.platform === 'ios');

    const appConfig = state.config;
    const ordered = orderByDependencies(rebuildDeps);

    for (const dep of ordered) {
        const name = dep.general.name;
        const depsDir = `${appConfig.paths.cache}/deps/${name}`;
        if (dep.library) {
            const platform = buildPlatform(dep.library.platform);
            if (!targets.some(t => t.platform === platform)) continue;
            await withLock(`${depsDir}.lock`, () => buildLibrary(dep, appConfig, depsDir, { ...targetParams, platform: [platform] }));
            dep.paths.output = depsDir + '/dist';
            dep.paths.cmakeDir = dep.paths.output + '/prebuilt';
            dep.paths.cmake = dep.paths.cmakeDir + '/CMakeLists.txt';
            appConfig.dependencyParameters = calculateDependencyParameters(appConfig);
            setAllDependecyPaths();
            continue;
        }
        const key = getOverrideKey(dep);

        const isUsable = await withLock(`${depsDir}.lock`, async () => {
            if (isCached(depsDir, targets, key, dep, hasIos)) {
                logger.info(`crossbind: dependency "${name}" rebuild up to date (cached).`);
                return true;
            }
            return rebuildDependency({
                dep, name, depsDir, key, targetParams, hasIos, appConfig,
            });
        });
        if (!isUsable) continue;

        dep.paths.output = `${depsDir}/dist`;
        if (hasIos) dep.paths.project = depsDir;
        setAllDependecyPaths();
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
        ...dep, paths, system: app.system, extensions: app.extensions, channels: app.channels,
        library: { ...dep.library, links: undefined }, dependencies: dep.allDependencies,
        declaredOptions: app.declaredOptions, allDependencyPaths: app.allDependencyPaths,
    };
    scoped.targetSpecs = targetSpecs(scoped.library, { library: true, platform: params.platform[0], owner: scoped });
    scoped.dependencyParameters = calculateDependencyParameters(scoped, app);
    state.config = scoped;
    try {
        if (scoped.library.recipe) await buildExternal(params);
        else buildLib(params);
    } finally {
        state.config = app;
    }
}

const isWasm = (target) => target.platform === 'wasm';
const paramsOf = (target) => ({
    platform: [target.platform], arch: [target.arch], runtime: [target.runtime], buildType: [target.buildType], runtimeEnv: [target.runtimeEnv],
});

// A language's package, as a cargo package, carries every target in ONE package, so unlike a platform-split port there
// is no "this sibling isn't for this target" case: a missing prebuilt means it was never built.
// Nothing else builds these packages - buildDependencies only rebuilds deps that carry a source
// recipe, and such a package carries none - so an app with a plugin used to need a manual
// pre-build step nobody had written down. Worse, only the cmake link asserts the dependency is
// there: on wasm a missing one silently drops out and the module builds clean, then dies at init.
// Build it here instead, in the dependency's own package, where its prebuilt belongs.
async function buildMissingLanguagePackages(buildTargets, targetParams) {
    if (buildTargets.length === 0) return;
    const appConfig = state.config;
    const packages = (appConfig.allDependencies ?? []).filter((dep) => dep !== appConfig && languageOfPackage(dep));
    if (packages.length === 0) return;
    const roleOfPackage = (dep) => roleOf(languageOfPackage(dep));
    // Bridges read every header for the first wasm target (see preparePackageSources), which an app configured for
    // another wasm runtime does not build: there a dependency built for the app's runtime alone counts as half built.
    const bridgeTarget = buildTargets.some(isWasm) ? state.targets.find(isWasm) : undefined;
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
            const prev = state.config;
            state.config = scoped;
            try {
                buildLib(targetParams);
                if (extraTarget) buildLib(paramsOf(extraTarget));
            } finally {
                state.config = prev;
            }
        });
        // loadConfig resolved a never-built package's CMakeLists to the CLI's own, and isEnabled and the link read it.
        dep.paths.cmake = getAbsolutePath(dep.paths.project, getCMakeListsFilePath(dep.paths.output));
        dep.paths.cmakeDir = getParentPath(dep.paths.cmake);
    }
    if (missing.length > 0) appConfig.dependencyParameters = calculateDependencyParameters(appConfig);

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

async function rebuildDependency({
    dep, name, depsDir, key, targetParams, hasIos, appConfig,
}) {
    const scoped = await loadConfig(dep.paths.project);
    if (!scoped.build?.withBuildConfig) {
        logger.info(`crossbind: dependency "${name}" has no source build recipe (crossbind.build); using prebuilt.`);
        return false;
    }

    const override = dep.overrideBuild;
    if (override) {
        scoped.build = mergeBuildOverride(scoped.build, override);
        if (override.nativeVersion) {
            scoped.package = { ...scoped.package, nativeVersion: override.nativeVersion };
        }
        if (override.targetSpecs) scoped.targetSpecs = [...(scoped.targetSpecs || []), ...override.targetSpecs];
        if (override.export) scoped.export = { ...scoped.export, ...override.export };
    }

    // All build I/O must stay under the app base (Docker mount) — never the dep's own node_modules.
    // output = depsDir/dist (libs) and project = depsDir (xcframework) mirror a normal package layout
    // so createXCFramework's project->output relative path resolves; paths.project stays the dep pkg
    // dir for the recipe's copyToSource asset reads.
    scoped.paths.base = appConfig.paths.base;
    scoped.paths.output = `${depsDir}/dist`;
    scoped.paths.build = `${depsDir}/build`;
    scoped.paths.cache = depsDir;
    scoped.allDependencyPaths = appConfig.allDependencyPaths;

    const stale = loadJson(`${depsDir}/.crossbind-rebuild.json`)?.key !== key;
    if (stale) fs.rmSync(depsDir, { recursive: true, force: true });
    fs.mkdirSync(depsDir, { recursive: true });

    logger.info(`crossbind: rebuilding dependency "${name}" from source (v${scoped.package.nativeVersion})…`);
    const prev = state.config;
    state.config = scoped;
    try {
        await buildExternal(targetParams, { skipXcframework: hasIos });
        if (hasIos) {
            createXCFramework({
                paths: { project: depsDir, output: `${depsDir}/dist` },
                export: { libName: dep.export.libName },
                targetParams,
            });
        }
    } finally {
        state.config = prev;
    }

    writeJson(`${depsDir}/.crossbind-rebuild.json`, { key });
    return true;
}

export function getDependenciesStamp() {
    return computeDependenciesStamp(state.config.allDependencies, state.config.paths.cache);
}
