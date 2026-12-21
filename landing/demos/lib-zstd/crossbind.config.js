import zstd from '@crossbind/extension-zstd';

export default {
    name: 'zstdapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [zstd()],
};
