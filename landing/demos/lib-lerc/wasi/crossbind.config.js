import lerc from '@crossbind/port-lerc/crossbind.extension.js';

export default {
    general: { name: 'lerc-tool' },
    extensions: [lerc()],
    paths: { config: import.meta.url },
};
