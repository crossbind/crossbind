import sqlite3 from '@crossbind/port-sqlite3/crossbind.extension.js';

export default {
    general: { name: 'sqlite3-standalone-napi' },
    extensions: [sqlite3()],
    export: {
        bindings: { headers: ['@crossbind/port-sqlite3'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
