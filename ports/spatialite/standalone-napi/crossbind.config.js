import spatialite from '@crossbind/port-spatialite/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'spatialite-standalone-napi' },
    extensions: [
        spatialite(),
        // A spatialite connection is a sqlite3 one, opened and queried through sqlite3's own API.
        cpp({ bindings: { headers: ['@crossbind/port-spatialite', '@crossbind/port-sqlite3'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
