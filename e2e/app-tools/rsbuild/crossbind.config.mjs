import app from '@crossbind/extension-app/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-app-rsbuild',
    },
    target: {
        runtimeEnv: 'app',
    },
    extensions: [app(), cpp()],
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
