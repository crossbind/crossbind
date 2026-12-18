import { installedPlatforms, publicPlatform } from '../config/platformNames.js';
import { releaseTargetOf } from './targets.js';

// Prefer machines that every host can build. Public names break ties, then the requested architecture comes first.
const order = target => {
    const name = publicPlatform(target.platform);
    return (installedPlatforms().get(name)?.platform.image ? '0' : '1') + name;
};
export const bridgeTargetOrder = targets => [...targets].sort((a, b) => order(a).localeCompare(order(b)));

// A macOS host without Docker builds no linux addon, so the targets of the runtime environment it does not
// build are candidates too: a linux package installed beside it gives the same bridges a linux build made.
export const bridgeTargets = (buildTargets, allTargets) => bridgeTargetOrder([
    ...buildTargets,
    ...allTargets.filter((target) => !buildTargets.includes(target)
        && buildTargets.some((built) => built.output === target.output)),
]);

// A Node build reads the app's headers for the first of its own targets, in its release form, since Conan
// packages are staged for release targets only.
export const nodeBridgeTarget = (targets) => releaseTargetOf(bridgeTargetOrder(targets)[0]);
