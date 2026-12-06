import zstd from '@crossbind/port-zstd/crossbind.extension.js';

export default {
    general: { name: 'zstd-standalone-napi' },
    extensions: [zstd()],
    export: {
        bindings: { headers: ['@crossbind/port-zstd'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
