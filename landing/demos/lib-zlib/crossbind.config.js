import zlib from '@crossbind/extension-zlib/crossbind.extension.js';

export default {
    general: { name: 'zlibapps' },
    extensions: [zlib()],
    paths: { config: import.meta.url },
};
