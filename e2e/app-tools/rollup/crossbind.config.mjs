export default {
    general: {
        name: 'crossbind-e2e-app-rollup',
    },
    target: {
        runtimeEnv: 'app',
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
