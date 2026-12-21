import spatialite from '@crossbind/extension-spatialite';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'spatialite-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        spatialite(),
        cpp({ bindings: { headers: ['@crossbind/extension-spatialite', '@crossbind/extension-sqlite3'] } }),
    ],
};
