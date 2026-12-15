import sqlite3 from '@crossbind/extension-sqlite3';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [sqlite3({ features: ['tools'] })],
};
