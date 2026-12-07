import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    export: {
        type: 'source',
    },
    extensions: [cpp()],
    paths: {
        config: import.meta.url,
    },
};
