import expat from '@crossbind/extension-expat/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'expat-standalone-napi' },
    extensions: [
        expat(),
        cpp({ bindings: { headers: ['@crossbind/extension-expat'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
