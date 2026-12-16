import { web } from '../config/targets.js';
import state from '../state/index.js';
import { projectOf } from '../state/loadConfig.js';
import { selectJobs } from '../config/jobs.js';
import { getFilteredBuildTargets } from '../actions/target.js';

const WEB = { platform: [web.target.platform], arch: [web.target.arch], runtime: [web.threading], output: [web.output] };

function familyOf(selection, filter = {}) {
    const params = { ...selection, buildType: ['release', 'debug'] };
    const release = getFilteredBuildTargets(params, { buildType: 'release', ...filter })?.[0];
    const debug = getFilteredBuildTargets(params, { buildType: 'debug', ...filter })?.[0];
    if (!release && !debug) return null;
    return { params, release: release ?? debug, debug: debug ?? release };
}

function webFiles(family) {
    if (!family) return null;
    for (const target of [family.release, family.debug]) {
        const base = state.config.general.name + '-' + target.path + '.' + target.output;
        Object.assign(target, {
            rawJsName: base + '.js', jsName: base + '.js', wasmName: base + '.wasm',
            dataName: base + '.data', dataTxtName: base + '.data.txt',
        });
    }
    return family;
}

export function webTargets() {
    const project = projectOf(state.config);
    if (!project) return familyOf(WEB);
    const jobs = selectJobs(project.config, { platforms: [web.platform], output: [web.output], buildType: ['release', 'debug'] }, project);
    const choose = (type) => {
        const job = jobs.find(({ buildType }) => buildType === type);
        return job && state.targets.find((target) => target.platform === job.target.platform && target.output === job.output
            && target.buildType === type && target.arch === job.arch && target.runtime === job.threading);
    };
    const release = choose('release');
    const debug = choose('debug');
    if (!release && !debug) return null;
    const params = { ...WEB, arch: [...new Set(jobs.map((job) => job.arch))], runtime: [...new Set(jobs.map((job) => job.threading))], buildType: ['release', 'debug'] };
    return webFiles({ params, release: release ?? debug, debug: debug ?? release });
}

export function hostTargets({ platform, arch, runtime, output }) {
    const family = familyOf({ platform: [platform], arch: [arch], runtime: [runtime], output: [output] }, { output });
    if (!family) return null;
    return { ...family, release: { ...family.release, hostPage: true }, debug: { ...family.debug, hostPage: true } };
}

export const NO_WEB_TARGET = `crossbind: crossbind.config.js leaves no ${web.arch} ${web.output} target to build the web app with.`;

// React Native's build for iOS or Android, which Xcode and Gradle link.
export const nativeTarget = (platform) => state.targets.find((target) => target.platform === platform);
