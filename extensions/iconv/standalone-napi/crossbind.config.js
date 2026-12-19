import iconv from '@crossbind/extension-iconv';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'iconv-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        iconv(),
        cpp({ bindings: { headers: ['@crossbind/extension-iconv'] } }),
    ],
};
