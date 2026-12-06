import tiff from '@crossbind/port-tiff/crossbind.extension.js';

export default {
    general: { name: 'tiff-standalone-napi' },
    extensions: [tiff()],
    export: {
        bindings: { headers: ['@crossbind/port-tiff'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
