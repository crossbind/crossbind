import tiff from '@crossbind/extension-tiff';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'tiff-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        tiff(),
        cpp({ bindings: { headers: ['@crossbind/extension-tiff'] } }),
    ],
};
