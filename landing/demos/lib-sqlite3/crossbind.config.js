import sqlite3 from '@crossbind/extension-sqlite3';

export default {
    name: 'sqliteapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [sqlite3()],
};
