import { isLocalRunner } from '../run/runner.js';

// The host sdk of a RUNNER=local build: env override first, then persistent ~/.crossbind/config.json; null when
// unset, and under the other runners, whose builds use the sdk in the image.
export function resolveWasiSdkPath(system, env = process.env) {
    if (!isLocalRunner(system, env)) return null;
    return env.CROSSBIND_WASI_SDK_PATH || system?.WASI_SDK_PATH || null;
}

// Recipes read the wasi-sdk location from the environment (lazily, in getBuildParams), so it names
// the sdk the build uses: the host's under RUNNER=local, none (the image's) under the other runners.
export function exportWasiSdkPath(system, env = process.env) {
    const sdk = resolveWasiSdkPath(system, env);
    if (sdk) env.CROSSBIND_WASI_SDK_PATH = sdk;
    else delete env.CROSSBIND_WASI_SDK_PATH;
}
