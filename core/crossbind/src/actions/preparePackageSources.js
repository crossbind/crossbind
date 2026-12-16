import state, { setAllDependecyPaths } from '../state/index.js';
import refreshPackageSources from '../state/refreshPackageSources.js';
import installPackageSources from '../utils/packageSourceInstall.js';
import { declaredSources } from '../utils/packageSources.js';
import { releaseTargetOf, HOST_BUILT_PLATFORMS } from '../utils/targets.js';

// iOS and macOS build on a Mac alone: elsewhere the build leaves them out, and so does the staging.
const isBuiltHere = (target) => process.platform === 'darwin' || !HOST_BUILT_PLATFORMS.includes(target.platform);

// The packages of a project's sources are staged before any header is read: SWIG parses headers that
// include theirs, and an interface made without its includes stays that way until the header itself
// changes. Release trees only - a debug build links them like any prebuilt.
export default async function preparePackageSources(targets) {
    if (declaredSources(state.config).length === 0) return;
    // createBridgeFile reads every header for the first wasm target unless it is told otherwise, as it
    // is by Metro, which builds the React Native bridges for the platform's own target, and by a Node
    // build, which reads them for one of its own (nodeBridgeTarget).
    const bridgeTarget = targets.some((target) => target.platform === 'wasm') && state.targets.find((target) => target.platform === 'wasm');
    const releaseTargets = [...new Map([...targets, bridgeTarget].filter(Boolean).map((target) => [
        target.releasePath, releaseTargetOf(target),
    ])).values()].filter(isBuiltHere);
    await installPackageSources(state.config, releaseTargets);
    // Also when another process did the staging: this one may have loaded before the manifests existed.
    refreshPackageSources(state.config);
    setAllDependecyPaths();
}
