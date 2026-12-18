import sqlite3 from '@crossbind/extension-sqlite3';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'sqlite3direct',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [sqlite3()],
};
