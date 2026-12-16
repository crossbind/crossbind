import curl from '@crossbind/extension-curl';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'curl-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        curl(),
        cpp({ bindings: { headers: ['@crossbind/extension-curl'] } }),
    ],
};
