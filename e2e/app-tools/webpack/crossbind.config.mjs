export default {
    general: {
        name: 'crossbind-e2e-app-webpack',
    },
    target: {
        runtimeEnv: 'app',
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
