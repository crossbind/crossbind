import zlib from '@crossbind/extension-zlib';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'zlib-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        zlib(),
        cpp({ bindings: { headers: ['@crossbind/extension-zlib'] } }),
    ],
};
