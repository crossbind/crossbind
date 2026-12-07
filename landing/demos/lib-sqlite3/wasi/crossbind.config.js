import sqlite3 from '@crossbind/port-sqlite3/crossbind.extension.js';

export default {
    general: { name: 'sqlite-tool' },
    extensions: [sqlite3()],
    paths: { config: import.meta.url },
};
