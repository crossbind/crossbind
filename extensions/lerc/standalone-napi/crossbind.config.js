import lerc from '@crossbind/extension-lerc';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'lerc-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        lerc(),
        cpp({ bindings: { headers: ['@crossbind/extension-lerc'] } }),
    ],
};
