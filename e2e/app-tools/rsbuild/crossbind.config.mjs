export default {
    general: {
        name: 'crossbind-e2e-app-rsbuild',
    },
    target: {
        runtimeEnv: 'app',
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
