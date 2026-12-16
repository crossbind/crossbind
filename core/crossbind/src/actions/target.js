import state from '../state/index.js';
import { filterTargetSpecs } from '../utils/targets.js';

export function getBuildTargets(targetParams) {
    // A lookup that names no runtime environment finds the targets that have none: the archives' alone.
    const { platform, arch, runtime, buildType, output = [] } = targetParams;
    return state.targets.filter(t => (
        (!t.platform || platform.includes(t.platform))
        && (!t.arch || arch.includes(t.arch))
        && (!t.runtime || runtime.includes(t.runtime))
        && (!t.buildType || buildType.includes(t.buildType))
        && (!t.output || output.includes(t.output))
    ));
}

export function getFilteredBuildTargets(targetParams, targetFilter) {
    const buildTargets = getBuildTargets(targetParams);
    return buildTargets.filter(t => (
        (!targetFilter.platform || t.platform === targetFilter.platform)
        && (!targetFilter.arch || t.arch === targetFilter.arch)
        && (!targetFilter.runtime || t.runtime === targetFilter.runtime)
        && (!targetFilter.buildType || t.buildType === targetFilter.buildType)
        && (!targetFilter.output || t.output === targetFilter.output)
    ));
}

export function getFilteredTargetSpec(targetSpecs, target) {
    return filterTargetSpecs(targetSpecs, target);
}
