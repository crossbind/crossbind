import jpegturbo from '@crossbind/extension-jpegturbo';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'jpegturbo-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        jpegturbo(),
        cpp({ bindings: { headers: ['@crossbind/extension-jpegturbo'] } }),
    ],
};
