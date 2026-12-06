import expat from '@crossbind/port-expat/crossbind.extension.js';

export default {
    general: { name: 'expat-standalone-napi' },
    extensions: [expat()],
    export: {
        bindings: { headers: ['@crossbind/port-expat'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
