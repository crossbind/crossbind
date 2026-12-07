import sqlite3 from '@crossbind/port-sqlite3/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'sqlite3direct' },
    extensions: [sqlite3()],
    paths: { config: import.meta.url },
};
