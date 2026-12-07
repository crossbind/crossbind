import { releaseTargetOf } from './targets.js';

// The bridges come from one target's headers and macros. A linux target goes first, since every host
// builds one, so a package comes out the same on any machine.
const BRIDGE_PLATFORM_ORDER = ['linux', 'linuxmusl', 'win32', 'darwin'];
const bridgeRank = ({ platform }) => {
    const rank = BRIDGE_PLATFORM_ORDER.indexOf(platform);
    return rank < 0 ? BRIDGE_PLATFORM_ORDER.length : rank;
};
export const bridgeTargetOrder = (targets) => [...targets].sort((a, b) => bridgeRank(a) - bridgeRank(b));

// A macOS host without Docker builds no linux addon, so the targets of the runtime environment it does not
// build are candidates too: a linux package installed beside it gives the same bridges a linux build made.
export const bridgeTargets = (buildTargets, allTargets) => bridgeTargetOrder([
    ...buildTargets,
    ...allTargets.filter((target) => target.platform !== 'wasm' && !buildTargets.includes(target)
        && buildTargets.some((built) => built.runtimeEnv === target.runtimeEnv)),
]);

// A Node build reads the app's headers for the first of its own targets, in its release form, since Conan
// packages are staged for release targets only.
export const nodeBridgeTarget = (targets) => releaseTargetOf(bridgeTargetOrder(targets)[0]);
