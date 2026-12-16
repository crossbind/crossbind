import sqlite3 from '@crossbind/extension-sqlite3';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'sqlite3-standalone-napi',
    output: 'node-addon',
    platforms: ['macos', 'linux', 'linuxmusl', 'windows'],
    extensions: [
        sqlite3(),
        cpp({ bindings: { headers: ['@crossbind/extension-sqlite3'] } }),
    ],
};
