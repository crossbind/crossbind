import iconv from '@crossbind/extension-iconv/crossbind.extension.js';

export default {
    general: { name: 'iconv-tool' },
    extensions: [iconv()],
    paths: { config: import.meta.url },
};
