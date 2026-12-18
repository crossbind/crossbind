import expat from '@crossbind/extension-expat/crossbind.extension.js';

export default {
    general: { name: 'expatapps' },
    extensions: [expat()],
    paths: { config: import.meta.url },
};
