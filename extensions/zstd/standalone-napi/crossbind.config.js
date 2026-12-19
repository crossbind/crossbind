import zstd from '@crossbind/extension-zstd';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'zstd-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        zstd(),
        cpp({ bindings: { headers: ['@crossbind/extension-zstd'] } }),
    ],
};
