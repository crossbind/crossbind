import proj from '@crossbind/port-proj/crossbind.extension.js';

export default {
    general: { name: 'proj-standalone-napi' },
    extensions: [proj()],
    export: {
        bindings: { headers: ['@crossbind/port-proj'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
