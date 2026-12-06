import spatialite from '@crossbind/port-spatialite/crossbind.extension.js';

export default {
    general: { name: 'spatialite-standalone-napi' },
    extensions: [spatialite()],
    export: {
        // A spatialite connection is a sqlite3 one, opened and queried through sqlite3's own API.
        bindings: { headers: ['@crossbind/port-spatialite', '@crossbind/port-sqlite3'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
