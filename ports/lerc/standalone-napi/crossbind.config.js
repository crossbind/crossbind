import lerc from '@crossbind/extension-lerc/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'lerc-standalone-napi' },
    extensions: [
        lerc(),
        cpp({ bindings: { headers: ['@crossbind/extension-lerc'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
