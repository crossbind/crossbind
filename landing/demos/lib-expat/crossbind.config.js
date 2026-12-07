import expat from '@crossbind/port-expat/crossbind.extension.js';

export default {
    general: { name: 'expatapps' },
    extensions: [expat()],
    paths: { config: import.meta.url },
};
