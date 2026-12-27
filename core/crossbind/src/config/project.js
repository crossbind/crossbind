import { firstPlatform, jobsFor, pagePlatform, resolvePlatform } from './targets.js';
import { setDependencyPaths } from './dependencyPaths.js';
import { targetPathOf } from '../utils/targets.js';
import { imageVariables } from '../utils/pullDockerImage.js';
import loadJson from '../utils/loadJson.js';
import writeJson from '../utils/writeJson.js';
import { languageConfig, languages, useLanguages } from '../utils/languages.js';
import languageApi from '../utils/languageApi.js';
import loadConfig, { projectOf } from './loadConfig.js';
import refreshPackageSources from './refreshPackageSources.js';
import getDependFilePath from '../integration/getDependFilePath.js';
import resolveNativeImport from '../integration/resolveNativeImport.js';
import run, { cxxPreprocessorFor } from '../actions/run.js';
import { bindingFor } from '../actions/libraryFlags.js';

// What a command works on, on the platform it names or the project's first.
export async function loadProject() {
    const config = await loadConfig(undefined, undefined, { platform: firstPlatform(process.argv.slice(2)) });
    useConfig(config);
    return config;
}

// What a bundler works on: the graph of its page's platform, and that of each other platform it bundles for in the same
// process, where the project is for it. A library has a package of its own on every platform.
export async function loadBundlerProject(platforms = []) {
    const page = await loadConfig(undefined, undefined, { platform: pagePlatform() });
    const { config: source, platform: own } = projectOf(page);
    const named = source.platforms?.map(resolvePlatform) ?? platforms;
    const beside = new Map();
    for (const platform of platforms.filter((name) => name !== own && named.includes(name))) {
        beside.set(platform, await loadConfig(page.paths.project, undefined, { platform, source }));
    }
    const graphs = [...beside.values(), page];
    // A tool asks which files are a language's before it names a target.
    const extensions = new Map(graphs.flatMap((graph) => graph.extensions).map((extension) => [extension.name, extension]));
    useLanguages({ ...page, extensions: [...extensions.values()] }, servicesFor(page));
    graphs.forEach(prepareGraph);
    return { page, beside };
}

function servicesFor(project) {
    const config = () => languageConfig(project);
    const step = fn => (...args) => fn(config(), ...args);
    const caches = new Map();
    const file = () => `${config().paths.cache}/cache.json`;
    function cache() {
        const current = file();
        if (!caches.has(current)) caches.set(current, loadJson(current) || { hashes: {}, interfaces: {}, bridges: {} });
        return caches.get(current);
    }
    return languageApi({
        config,
        targets: () => config().targets,
        cache,
        saveCache: () => writeJson(file(), cache()),
        steps: {
            getDependFilePath: step(getDependFilePath),
            resolveNativeImport: step(resolveNativeImport),
            run: step(run),
            cxxPreprocessorFor: step(cxxPreprocessorFor),
        },
    });
}

export function useConfig(config) {
    useLanguages(config, servicesFor(config));
    prepareGraph(config);
}

// One file of types serves every target, so a target whose calls give promises decides for all of them. The project's own
// functions give a target's link options, so they are asked once types are written, not before the build.
function decideTypes(config) {
    const given = config.dts;
    let types;
    Object.defineProperty(config, 'dts', {
        enumerable: true,
        get() {
            types ??= typesOf(config, given);
            return types;
        },
    });
}

function typesOf(config, given) {
    const promises = config.targets.map(target => bindingFor(config, target)?.promises).find(Boolean);
    if (promises && projectOf(config)?.config.dts === 'sync') {
        throw new Error(`crossbind: dts is 'sync' in crossbind.config.js, but with ${promises} every call gives a promise. Remove dts, or set it to 'promise'.`);
    }
    return promises ? 'promise' : given;
}

function prepareGraph(config) {
    if (!config.targets) {
        const targets = new Set(jobsFor(config.extensions).map(job => job.target));
        config.targets = Array.from(targets, target => ({
            ...target, path: targetPathOf(target), releasePath: targetPathOf({ ...target, buildType: 'release' }),
        }));
        decideTypes(config);
    }
    refreshPackageSources(config);
    for (const [key, variable] of Object.entries({ DOCKER_REGISTRY_MIRROR: 'CROSSBIND_REGISTRY_MIRROR', ...imageVariables })) {
        if (config.system[key] && !process.env[variable]) process.env[variable] = config.system[key];
    }
    setDependencyPaths(config);
    languages().forEach(language => language.scan(config));
}
