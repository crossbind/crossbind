import geotiff from '@crossbind/extension-geotiff';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'geotiff-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        geotiff(),
        cpp({ bindings: { headers: ['@crossbind/extension-geotiff', '@crossbind/extension-tiff'] } }),
    ],
};
