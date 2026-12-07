import proj from '@crossbind/port-proj/crossbind.extension.js';

export default {
    general: { name: 'projapps' },
    extensions: [proj()],
    paths: { config: import.meta.url },
};
