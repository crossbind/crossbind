import { firstPlatform, jobsFor, web } from './targets.js';
import { setDependencyPaths } from './dependencyPaths.js';
import { targetPathOf } from '../utils/targets.js';
import { imageVariables } from '../utils/pullDockerImage.js';
import loadJson from '../utils/loadJson.js';
import writeJson from '../utils/writeJson.js';
import { languageConfig, languages, useLanguages } from '../utils/languages.js';
import languageApi from '../utils/languageApi.js';
import loadConfig from './loadConfig.js';
import refreshPackageSources from './refreshPackageSources.js';
import getDependFilePath from '../integration/getDependFilePath.js';
import resolveNativeImport from '../integration/resolveNativeImport.js';
import run, { cxxPreprocessorFor } from '../actions/run.js';

export async function loadProject() {
    // A bundler starts on the page's graph unless the command selected a platform.
    const platform = firstPlatform(process.argv.slice(2)) ?? (({ output, platforms }) => (
        [output].flat().includes(web.output) || (!output && platforms?.includes(web.platform)) ? web.platform : undefined
    ));
    const config = await loadConfig(undefined, undefined, { platform });
    useConfig(config);
    return config;
}

function servicesFor(project) {
    const config = () => languageConfig(project);
    const step = fn => (...args) => fn(config(), ...args);
    const caches = new WeakMap();
    const file = () => `${config().paths.cache}/cache.json`;
    function cache() {
        const current = config();
        if (!caches.has(current)) caches.set(current, loadJson(file()) || { hashes: {}, interfaces: {}, bridges: {} });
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
    if (!config.targets) {
        const targets = new Set(jobsFor(config.extensions).map(job => job.target));
        config.targets = Array.from(targets, target => ({
            ...target, path: targetPathOf(target), releasePath: targetPathOf({ ...target, buildType: 'release' }),
        }));
    }
    useLanguages(config, servicesFor(config));
    refreshPackageSources(config);
    for (const [key, variable] of Object.entries({ DOCKER_REGISTRY_MIRROR: 'CROSSBIND_REGISTRY_MIRROR', ...imageVariables })) {
        if (config.system[key] && !process.env[variable]) process.env[variable] = config.system[key];
    }
    setDependencyPaths(config);
    languages().forEach(language => language.scan(config));
}
