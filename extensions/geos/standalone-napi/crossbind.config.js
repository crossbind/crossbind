import geos from '@crossbind/extension-geos';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'geos-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        geos(),
        cpp({ bindings: { headers: ['@crossbind/extension-geos'] } }),
    ],
};
