import iconv from '@crossbind/port-iconv/crossbind.extension.js';

export default {
    general: { name: 'iconv-tool' },
    extensions: [iconv()],
    paths: { config: import.meta.url },
};
