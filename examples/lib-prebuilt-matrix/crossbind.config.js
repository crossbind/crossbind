import cpp from '@crossbind/extension-cpp';

export default {
    platforms: ['wasm', 'wasi', 'android', 'ios', 'macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [cpp({ types: true })],
};
