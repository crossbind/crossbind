import state from '../state/index.js';
import { projectOf } from '../state/loadConfig.js';
import { selectJobs } from '../config/jobs.js';
import { getFilteredBuildTargets, getTargetParams } from '../actions/target.js';

// The build of a page a browser opens: single-threaded unless crossbind.config.js sets target.runtime to 'mt'.
const WEB = { platform: ['wasm'], arch: ['wasm32'], runtime: ['st'], runtimeEnv: ['browser'] };

export function familyOf(params, filter = {}) {
    const release = getFilteredBuildTargets(params, { buildType: 'release', ...filter })?.[0];
    const debug = getFilteredBuildTargets(params, { buildType: 'debug', ...filter })?.[0];
    if (!release && !debug) return null;
    return { params, release: release ?? debug, debug: debug ?? release };
}

function webFiles(family) {
    if (!family) return null;
    for (const target of [family.release, family.debug]) {
        const base = state.config.general.name + '-' + target.path + '.' + target.runtimeEnv;
        Object.assign(target, {
            rawJsName: base + '.js', jsName: base + '.js', wasmName: base + '.wasm',
            dataName: base + '.data', dataTxtName: base + '.data.txt',
        });
    }
    return family;
}

export function webTargets() {
    const project = projectOf(state.config);
    if (!project) return familyOf(getTargetParams(WEB, true));
    const jobs = selectJobs(project.config, { platforms: ['wasm'], output: ['browser'], buildType: ['release', 'debug'] }, project);
    const choose = (type) => {
        const job = jobs.find(({ buildType }) => buildType === type);
        return job && state.targets.find((target) => target.platform === 'wasm' && target.runtimeEnv === 'browser'
            && target.buildType === type && target.arch === job.arch && target.runtime === job.threading);
    };
    const release = choose('release');
    const debug = choose('debug');
    if (!release && !debug) return null;
    const params = { ...WEB, arch: [...new Set(jobs.map((job) => job.arch))], runtime: [...new Set(jobs.map((job) => job.threading))], buildType: ['release', 'debug'] };
    return webFiles({ params, release: release ?? debug, debug: debug ?? release });
}

export const hostTargets = ({ platform, arch }) => familyOf(getTargetParams({
    platform: [platform], arch: [arch], runtime: ['mt'], runtimeEnv: ['app'],
}, true), { runtimeEnv: 'app' });

export const NO_WEB_TARGET = 'crossbind: crossbind.config.js leaves no wasm32 browser target to build the web app with.';

// React Native's build for iOS or Android, which Xcode and Gradle link.
export const nativeTarget = (platform) => state.targets.find((target) => target.platform === platform);
