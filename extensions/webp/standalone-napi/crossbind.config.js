import webp from '@crossbind/extension-webp';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'webp-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        webp(),
        cpp({ bindings: { headers: ['@crossbind/extension-webp'] } }),
    ],
};
