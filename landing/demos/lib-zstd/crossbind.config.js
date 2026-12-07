import zstd from '@crossbind/port-zstd/crossbind.extension.js';

export default {
    general: { name: 'zstdapps' },
    extensions: [zstd()],
    paths: { config: import.meta.url },
};
