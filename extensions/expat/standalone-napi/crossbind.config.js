import expat from '@crossbind/extension-expat';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'expat-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        expat(),
        cpp({ bindings: { headers: ['@crossbind/extension-expat'] } }),
    ],
};
