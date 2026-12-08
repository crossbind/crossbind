import zlib from '@crossbind/extension-zlib/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-cli-native',
    },
    extensions: [zlib()],
    paths: {
        config: import.meta.url,
        base: '../..',
        output: 'dist',
    },
};
