import iconv from '@crossbind/extension-iconv/crossbind.extension.js';

export default {
    general: { name: 'iconvapps' },
    extensions: [iconv()],
    paths: { config: import.meta.url },
};
