import geos from '@crossbind/port-geos/crossbind.extension.js';

export default {
    general: { name: 'geos-standalone-napi' },
    extensions: [geos()],
    export: {
        bindings: { headers: ['@crossbind/port-geos'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
