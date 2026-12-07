import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-app-next',
    },
    target: {
        runtimeEnv: 'app',
    },
    extensions: [cpp()],
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
