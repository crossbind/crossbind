import sqlite3 from '@crossbind/extension-sqlite3/crossbind.extension.js';

export default {
    general: { name: 'sqliteapps' },
    extensions: [sqlite3()],
    paths: { config: import.meta.url },
};
