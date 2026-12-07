import iconv from '@crossbind/port-iconv/crossbind.extension.js';

export default {
    general: { name: 'iconvapps' },
    extensions: [iconv()],
    paths: { config: import.meta.url },
};
