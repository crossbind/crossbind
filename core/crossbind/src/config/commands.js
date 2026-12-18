import { outputsOf, outputFor } from './outputs.js';
import { checkLibraries } from './library.js';
import fs from 'node:fs';
import upath from 'upath';
import loadConfig, { platformSupportOf, projectOf } from '../state/loadConfig.js';
import { current } from './extension.js';
import { libraryPackages } from '../utils/extensionGraph.js';
import { assertPlatforms } from '../utils/projectGraph.js';
import { platformFor, publicPlatform } from './platforms.js';
import { filterTargetSpecs } from '../utils/targets.js';
import { hostOf, noHost } from '../utils/appProject.js';
import { selectJobs } from './jobs.js';
import { buildPlatform } from './targets.js';

export const splitNames = (value, previous = []) => [...previous, ...value.split(',').map((item) => item.trim())];

export function linePlatforms(platform, env = process.env) {
    return platform ?? (env.CROSSBIND_PLATFORM ? splitNames(env.CROSSBIND_PLATFORM) : undefined);
}

function checkBuild(config, { output, platform, target }) {
    const { host } = platformFor(config, target).spec;
    if (host && publicPlatform(process.platform) !== host) {
        throw new Error(`crossbind: ${platform} needs ${host === 'macos' ? 'a Mac' : host}. Use -p to choose a platform this machine can build.`);
    }
    if (output === 'app' && !hostOf(config.extensions) && !config.extensions.some(one => one.outputs?.app)) throw noHost('crossbind build -o app builds an app');
    if (output === 'react-native' && !config.extensions.some(one => one.outputs?.['react-native'])) throw new Error('crossbind: build the React Native app with Xcode or Gradle. Use -o react-native-module for its native module.');
    checkLibraries(config, target);
    if (projectOf(config).config.nativeDir || config.library?.nativeDir) {
        for (const dir of config.paths.native) {
            if (!fs.statSync(dir, { throwIfNoEntry: false })?.isDirectory()) throw new Error(`crossbind: nativeDir directory ${dir} is missing.`);
        }
    }
    if (config.library) return;
    const [specs] = filterTargetSpecs(config.targetSpecs, target);
    for (const file of Object.keys(specs?.data ?? {})) {
        if (!fs.existsSync(upath.resolve(config.paths.project, file))) throw new Error(`crossbind: data file ${file} is missing from ${config.paths.project}.`);
    }
}

// Check every platform before starting the first tool. Keep the axes of each
// output together so combining two choices never creates a third, unasked job.
export async function prepare(config, options, { building = false } = {}) {
    const project = projectOf(config);
    const { output, threading, arch, buildType } = options;
    const platforms = linePlatforms(options.platform);
    const jobs = selectJobs(project.config, { output, arch, platforms, threading, buildType }, project);
    if (project.fixed && jobs.some((job) => job.platform !== project.fixed)) {
        throw new Error(`crossbind: this package builds only for ${project.fixed}. Leave out -p.`);
    }
    const configs = new Map();
    for (const platform of new Set(jobs.map((job) => job.platform))) {
        const loaded = platform === project.platform ? config : await loadConfig(config.paths.project, undefined, { platform, source: project.config });
        const support = platformSupportOf(loaded);
        for (const { descriptor, direct } of support) {
            if (!direct || !current(descriptor) || !descriptor.library || descriptor.library.prebuilt === false) continue;
            if (descriptor.platforms && !descriptor.platforms.includes(platform)) continue;
            const pkg = libraryPackages(descriptor)[buildPlatform(platform)];
            const declared = ['dependencies', 'devDependencies', 'optionalDependencies'].some((key) => Object.hasOwn(loaded.package?.[key] ?? {}, pkg));
            if (pkg && !declared) throw new Error(`crossbind: ${descriptor.name} needs ${pkg} in package.json for ${platform}. Run crossbind add with -p ${platform}.`);
        }
        assertPlatforms([buildPlatform(platform)], support, options.platform ? '-p' : platforms ? 'CROSSBIND_PLATFORM' : 'platforms');
        configs.set(platform, loaded);
    }
    if (building) jobs.forEach((job) => checkBuild(configs.get(job.platform), job));
    return jobs.map((job) => ({ ...job, config: configs.get(job.platform) }));
}

export function buildGroups(jobs) {
    const groups = new Map();
    for (const { config, output, target } of jobs) {
        const { platform, arch, runtime, runtimeEnv, buildType } = target;
        const key = [platform, output, runtime, buildType].join('/');
        if (!groups.has(key)) {
            const params = { platform: [platform], runtime: [runtime], arch: [], buildType: [buildType] };
            groups.set(key, { config, params, binaries: output && runtimeEnv ? [runtimeEnv] : [] });
        }
        groups.get(key).params.arch.push(arch);
    }
    // A loader is shared by build types. Give it both when they select
    // the same machines. Otherwise write the release entry last.
    const combined = new Map();
    for (const group of groups.values()) {
        const { platform, runtime, arch } = group.params;
        const sameMachines = [platform, group.binaries, runtime, arch].join('/');
        const previous = combined.get(sameMachines);
        if (previous) previous.params.buildType.push(...group.params.buildType);
        else combined.set(sameMachines, group);
    }
    const release = (group) => group.params.buildType.includes('release');
    return [...combined.values()].sort((a, b) => Number(release(a)) - Number(release(b)));
}

export async function licenseGroups(config, options) {
    const jobs = await prepare(config, options);
    const groups = new Map();
    const catalogs = new Map();
    for (const job of jobs) {
        const platform = job.target.platform;
        const runtimeEnv = job.output && job.output !== 'node' ? job.target.runtimeEnv : null;
        const key = `${platform}/${job.output ?? ''}`;
        if (!groups.has(key)) groups.set(key, { config: job.config, platform, runtimeEnv, outputs: [] });
        const { platform: name, arch, machine, buildType, threading, output } = job;
        const request = { platform: name, arch, machine, buildType, threading, output };
        if (!catalogs.has(job.config)) catalogs.set(job.config, outputsOf(job.config.extensions));
        const spec = outputFor(catalogs.get(job.config), request);
        if (spec?.bundled) groups.get(key).outputs.push({ spec, request });
    }
    return [...groups.values()];
}
