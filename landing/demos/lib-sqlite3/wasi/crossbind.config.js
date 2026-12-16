import sqlite3 from '@crossbind/extension-sqlite3';

export default {
    name: 'sqlite-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [sqlite3()],
};
