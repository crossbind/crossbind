import zlib from '@crossbind/port-zlib/crossbind.extension.js';

export default {
    general: { name: 'zlibapps' },
    extensions: [zlib()],
    paths: { config: import.meta.url },
};
