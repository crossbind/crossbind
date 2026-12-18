import zstd from '@crossbind/extension-zstd/crossbind.extension.js';

export default {
    general: { name: 'zstd-tool' },
    extensions: [zstd()],
    paths: { config: import.meta.url },
};
