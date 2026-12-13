// The platforms a row runs on, in the filter's order. An extension's are an app's (scripts/site/build-extension-pages.mjs).
export const PLATFORMS = [
    { id: 'web', label: 'Web' },
    { id: 'node', label: 'Node.js' },
    { id: 'ios', label: 'iOS' },
    { id: 'android', label: 'Android' },
    { id: 'macos', label: 'macOS' },
    { id: 'linux', label: 'Linux' },
    { id: 'windows', label: 'Windows' },
    { id: 'wasi', label: 'WASI' },
];

// A library's npm targets, by the platforms each runs on; a target that is a command-line tool is on none.
const TARGET_PLATFORMS = {
    wasm: ['web', 'node'],
    'standalone-napi': ['node'],
    ios: ['ios'],
    android: ['android'],
    darwin: ['macos'],
    linux: ['linux'],
    linuxmusl: ['linux'],
    win32: ['windows'],
    wasi: ['wasi'],
};

export const platformsOfTargets = (targets) =>
    PLATFORMS.map(({ id }) => id).filter((id) => targets.some((target) => TARGET_PLATFORMS[target]?.includes(id)));
