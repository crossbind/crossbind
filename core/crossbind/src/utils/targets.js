import { buildPlatform, matrix } from '../config/targets.js';
import { platforms } from '../config/platforms.js';

export const TARGETS = [...new Set(matrix.map(job => job.target))];
export const PLATFORMS = [...new Set(TARGETS.map(target => target.platform))];

export const HOST_BUILT_PLATFORMS = [...platforms.values()].filter(item => item.platform.host).map(item => buildPlatform(item.name));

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
        && (!t.output || t.output === target.output)
    ))?.map(t => (typeof t?.specs === 'function' ? t.specs(target) : t?.specs))?.filter(t => t) || [];
}
