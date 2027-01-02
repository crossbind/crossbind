import hdf5 from '@crossbind/extension-hdf5';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'hdf5-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        hdf5(),
        cpp({ bindings: { headers: ['@crossbind/extension-hdf5'] } }),
    ],
};
