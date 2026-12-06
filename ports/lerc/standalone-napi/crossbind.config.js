import lerc from '@crossbind/port-lerc/crossbind.extension.js';

export default {
    general: { name: 'lerc-standalone-napi' },
    extensions: [lerc()],
    export: {
        bindings: { headers: ['@crossbind/port-lerc'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
