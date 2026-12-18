import curl from '@crossbind/extension-curl/crossbind.extension.js';

export default {
    general: { name: 'curlapps' },
    extensions: [curl()],
    paths: { config: import.meta.url },
};
