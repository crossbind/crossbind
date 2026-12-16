import { buildPlatform, matrix } from '../config/targets.js';
import { platforms } from '../config/platforms.js';

export const TARGETS = [...new Set(matrix.map(job => job.target))];
export const PLATFORMS = [...new Set(TARGETS.map(target => target.platform))];

export const HOST_BUILT_PLATFORMS = [...platforms.values()].filter(item => item.platform.host).map(item => buildPlatform(item.name));


// The runtime environment names the binary a build makes; on android and ios React Native links
// the archives, and the app is the one binary.
export const runtimeEnvsOf = (platform) => [
    ...new Set(TARGETS.filter((target) => target.platform === platform && target.runtimeEnv).map((target) => target.runtimeEnv)),
];

export function targetPathOf(target) {
    return `${target.platform}-${target.arch}-${target.runtime}-${target.buildType}`;
}

// The release build of a target, whose prebuilts a debug build of it falls back to.
export const releaseTargetOf = (target) => ({ ...target, buildType: 'release', path: target.releasePath });

export function filterTargetSpecs(targetSpecs, target) {
    return targetSpecs?.filter(t => (
        (!t.platform || t.platform === target.platform)
        && (!t.arch || t.arch === target.arch)
        && (!t.runtime || t.runtime === target.runtime)
        && (!t.buildType || t.buildType === target.buildType)
        && (!t.runtimeEnv || t.runtimeEnv === target.runtimeEnv)
    ))?.map(t => (typeof t?.specs === 'function' ? t.specs(target) : t?.specs))?.filter(t => t) || [];
}
