import proj from '@crossbind/extension-proj';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'proj-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        proj(),
        cpp({ bindings: { headers: ['@crossbind/extension-proj'] } }),
    ],
};
