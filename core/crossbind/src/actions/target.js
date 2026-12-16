import state from '../state/index.js';
import { filterTargetSpecs } from '../utils/targets.js';

const platforms = [...new Set(state.targets.map(target => target.platform).filter(t => t))];
const archs = [...new Set(state.targets.map(target => target.arch).filter(t => t))];
const runtimes = [...new Set(state.targets.map(target => target.runtime).filter(t => t))];
const buildTypes = [...new Set(state.targets.map(target => target.buildType).filter(t => t))];
const outputNames = [...new Set(state.targets.map(target => target.output).filter(t => t))];

export function getTargetParams(givenTargetParams = {}, noParamCheck = false) {
    const { platform, arch, runtime, buildType, output } = givenTargetParams;
    if (!noParamCheck && (
        (state.config.target.platform && platform && !platform.includes(state.config.target.platform))
        || (state.config.target.arch && arch && !arch.includes(state.config.target.arch))
        || (state.config.target.runtime && runtime && !runtime.includes(state.config.target.runtime))
        || (state.config.target.buildType && buildType && !buildType.includes(state.config.target.buildType))
        || (state.config.target.output && output && !output.includes(state.config.target.output))
    )) {
        throw new Error('Invalid target parameters');
    }
    return {
        platform: state.config.target.platform ? [state.config.target.platform] : platform || platforms,
        arch: state.config.target.arch ? [state.config.target.arch] : arch || archs,
        runtime: state.config.target.runtime ? [state.config.target.runtime] : runtime || runtimes,
        buildType: state.config.target.buildType ? [state.config.target.buildType] : buildType || buildTypes,
        output: state.config.target.output ? [state.config.target.output] : output || outputNames,
    };
}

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
