import gdal from '@crossbind/extension-gdal';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'gdal-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        gdal(),
        cpp({ bindings: { headers: ['@crossbind/extension-gdal'] } }),
    ],
};
