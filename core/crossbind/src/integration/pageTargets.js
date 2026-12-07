import state from '../state/index.js';
import { getFilteredBuildTargets, getTargetParams } from '../actions/target.js';

// The build of a page a browser opens: single-threaded unless crossbind.config.js sets target.runtime to 'mt'.
const WEB = { platform: ['wasm'], arch: ['wasm32'], runtime: ['st'], runtimeEnv: ['browser'] };

export function familyOf(params, filter = {}) {
    const release = getFilteredBuildTargets(params, { buildType: 'release', ...filter })?.[0];
    const debug = getFilteredBuildTargets(params, { buildType: 'debug', ...filter })?.[0];
    if (!release && !debug) return null;
    return { params, release: release ?? debug, debug: debug ?? release };
}

export function webTargets() {
    return familyOf(getTargetParams(WEB, true));
}

export const NO_WEB_TARGET = 'crossbind: crossbind.config.js leaves no wasm32 browser target to build the web app with.';

// React Native's build for iOS or Android, which Xcode and Gradle link.
export const nativeTarget = (platform) => state.targets.find((target) => target.platform === platform);
