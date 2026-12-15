import { archiveOf } from '../config/library.js';
import fs from 'node:fs';
import { firstPlatform, jobsFor, publicPlatform } from '../config/targets.js';
import loadJson from '../utils/loadJson.js';
import writeJson from '../utils/writeJson.js';
import {
    TARGETS, targetPathOf, nodeAddonNamesOf, nativeCommandNamesOf, wasiNamesOf, appNamesOf,
} from '../utils/targets.js';
import { connectLanguages, languages, useLanguages } from '../utils/languages.js';
import languageApi from '../utils/languageApi.js';
import { exportWasiSdkPath } from '../utils/wasiToolchain.js';
import loadConfig, { assertBinarySelection } from './loadConfig.js';
import { configChangesOf } from '../utils/configChanges.js';
import refreshPackageSources from './refreshPackageSources.js';
import xcframeworkSliceOf from '../utils/xcframeworkSlice.js';
import getDependFilePath from '../integration/getDependFilePath.js';
import resolveNativeImport from '../integration/resolveNativeImport.js';
import run, { cxxPreprocessorFor } from '../actions/run.js';

const cacheDir = `${process.cwd()}/.crossbind`;

const state = {
    targets: TARGETS.map((target) => ({ ...target })),
    config: null,
    cache: {
        hashes: {},
        interfaces: {},
        bridges: {},
    },
};

// Each language's code takes crossbind's services, the project's config as it stands among them.
const languageServices = languageApi({
    config: () => state.config,
    targets: () => state.targets,
    cache: () => state.cache,
    saveCache: () => saveCache(),
    steps: {
        getDependFilePath, resolveNativeImport, run, cxxPreprocessorFor,
    },
});
connectLanguages(languageServices);

await initProcessState();

async function initProcessState() {
    state.cache = loadCacheState();
    // A bundler reads state directly, without a CLI selection. Start with the page's graph.
    const platform = firstPlatform(process.argv.slice(2)) ?? (({ output, platforms }) => (
        [output].flat().includes('browser') || (!output && platforms?.includes('wasm')) ? 'wasm' : undefined
    ));
    useConfig(await loadConfig(undefined, undefined, { changes: configChangesOf(), platform }));
}

// Each platform can have a different list of extensions in one invocation.
export function useConfig(config) {
    state.config = config;
    if (config.extensions?.some(item => item.platform || item.outputs) || state.customPlatforms) {
        state.customPlatforms = config.extensions?.some(item => item.platform || item.outputs);
        const targets = new Set(jobsFor(config.extensions).map(job => job.target));
        state.targets = [...targets].map(target => ({ ...target }));
    }
    useLanguages(state.config);
    assertBinarySelection(state.config);
    refreshPackageSources(state.config);
    exportWasiSdkPath(state.config.system);
    // Same idea for the docker image overrides: pullDockerImage.js resolves them from the
    // environment alone, so it stays free of a state import (and of the cycle that would create).
    Object.entries({
        DOCKER_REGISTRY_MIRROR: 'CROSSBIND_REGISTRY_MIRROR',
        DOCKER_IMAGE_WEB: 'CROSSBIND_IMAGE_WEB',
        DOCKER_IMAGE_ANDROID: 'CROSSBIND_IMAGE_ANDROID',
        DOCKER_IMAGE_ANDROID_APP: 'CROSSBIND_IMAGE_ANDROID_APP',
        DOCKER_IMAGE_LINUX: 'CROSSBIND_IMAGE_LINUX',
        DOCKER_IMAGE_WINDOWS: 'CROSSBIND_IMAGE_WINDOWS',
    }).forEach(([key, envKey]) => {
        if (state.config.system[key] && !process.env[envKey]) {
            process.env[envKey] = state.config.system[key];
        }
    });

    state.targets.forEach((target) => {
        target.path = targetPathOf(target);
        target.releasePath = targetPathOf({ ...target, buildType: 'release' });
        if (target.runtimeEnv && target.platform === 'wasm') {
            target.rawJsName = `${state.config.general.name}-${target.path}.${target.runtimeEnv}.js`;
            target.jsName = `${state.config.general.name}-${target.path}.${target.runtimeEnv}.js`;
            target.wasmName = `${state.config.general.name}-${target.path}.${target.runtimeEnv}.wasm`;
            target.dataName = `${state.config.general.name}-${target.path}.${target.runtimeEnv}.data`;
            target.dataTxtName = `${state.config.general.name}-${target.path}.${target.runtimeEnv}.data.txt`;
        }
        if (target.platform === 'wasi') {
            Object.assign(target, wasiNamesOf(target, state.config.general.name));
        }
        if (target.runtimeEnv === 'node' && target.platform !== 'wasm') {
            Object.assign(target, nodeAddonNamesOf(target, state.config.general.name));
        }
        if (target.runtimeEnv === 'native') {
            Object.assign(target, nativeCommandNamesOf(target, state.config.general.name));
        }
        if (target.runtimeEnv === 'app') {
            Object.assign(target, appNamesOf(target, state.config.general.name));
        }
    });

    setAllDependecyPaths();

    // What a language's imports need on disk BEFORE any bundler starts, as Rust's cargo-crate markers (rust/marks.js).
    languages().forEach((language) => language.scan(state.config));

    if (state.config.build?.setState) {
        state.config.build.setState(state);
    }
}

function loadCacheState() {
    const stateFilePath = `${cacheDir}/cache.json`;
    return loadJson(stateFilePath) || state.cache;
}

export function setAllDependecyPaths() {
    state.config.allDependencyPaths = {};
    state.targets.forEach((target) => {
        state.config.allDependencyPaths[target.path] = { cmake: {} };
        const owners = new Map();
        state.config.allDependencies.forEach((d) => {
            if (d.library) {
                if (publicPlatform(target.platform) !== d.library.platform) return;
                const { dir, libs } = archiveOf(d, target);
                state.config.allDependencyPaths[target.path].cmake[d.general.name] = `${d.paths.output}/prebuilt`;
                for (const [name, lib] of Object.entries(libs)) {
                    state.config.allDependencyPaths[target.path][name] = { root: dir, header: dir + '/include', libPath: dir + '/lib', lib, bin: dir + '/bin' };
                }
                return;
            }
            state.config.allDependencyPaths[target.path].cmake[d.general.name] = `${d.paths.output}/prebuilt`;
            // A package source's recipe can name a library on another platform only (libpng is png16 on Windows).
            const libNames = d.general.packageSource
                ? d.export.libName.filter((name) => [target.path, target.releasePath]
                    .some((targetPath) => fs.existsSync(`${d.paths.output}/prebuilt/${targetPath}/lib/lib${name}.a`)))
                : d.export.libName;
            libNames.forEach((name) => {
                // A project can list a port's packages for several platforms, which share the library's name: the one
                // that serves the target keeps the entry.
                const owner = owners.get(name);
                if (owner && owner !== d && d.functions?.isEnabled?.(target) === false) return;
                owners.set(name, d);
                state.config.allDependencyPaths[target.path][name] = {
                    root: `${d.paths.output}/prebuilt/${target.path}`,
                };
                const entryArray = d?.targetSpecs?.filter(t => (
                    (!t.platform || t.platform === target.platform)
                    && (!t.arch || t.arch === target.arch)
                    && (!t.runtime || t.runtime === target.runtime)
                    && (!t.buildType || t.buildType === target.buildType)
                )).map(t => t?.specs);
                const platformConfig = Object.assign({}, ...entryArray);
                const isDynamicLib = target.platform === 'android' && platformConfig.libType !== 'static';
                const dep = state.config.allDependencyPaths[target.path][name];
                if (target.platform === 'ios') {
                    const xcRoot = xcframeworkSliceOf(d.paths.project, name, target);
                    dep.header = `${xcRoot}/Headers`;
                    dep.libPath = xcRoot;
                    dep.lib = `${dep.libPath}/lib${name}.a`;
                    dep.bin = `${dep.root}/bin`;
                } else {
                    dep.header = `${dep.root}/include`;
                    dep.libPath = `${dep.root}/lib`;
                    dep.lib = `${dep.libPath}/lib${name}.${isDynamicLib ? 'so' : 'a'}`;
                    dep.bin = `${dep.root}/bin`;
                }
            });
        });
    });
}

export function saveCache() {
    writeJson(`${cacheDir}/cache.json`, state.cache);
}

export default state;
