import proj from '@crossbind/extension-proj/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'proj-standalone-napi' },
    extensions: [
        proj(),
        cpp({ bindings: { headers: ['@crossbind/extension-proj'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
