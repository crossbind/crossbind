export default {
    general: {
        name: 'crossbind-e2e-app-rspack',
    },
    target: {
        runtimeEnv: 'app',
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
