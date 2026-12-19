import openssl from '@crossbind/extension-openssl';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'openssl-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        openssl(),
        cpp({ bindings: { headers: ['@crossbind/extension-openssl'] } }),
    ],
};
