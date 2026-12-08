import sqlite3 from '@crossbind/extension-sqlite3/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'sqlite3-standalone-napi' },
    extensions: [
        sqlite3(),
        cpp({ bindings: { headers: ['@crossbind/extension-sqlite3'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
