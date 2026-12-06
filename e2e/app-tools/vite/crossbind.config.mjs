export default {
    general: {
        name: 'crossbind-e2e-app-vite',
    },
    target: {
        runtimeEnv: 'app',
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
