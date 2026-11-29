export default {
    general: {
        name: 'crossbind-e2e-app-next',
    },
    target: {
        runtimeEnv: 'app',
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
