export default {
    general: {
        name: 'crossbind-e2e-app-esbuild',
    },
    target: {
        runtimeEnv: 'app',
    },
    // The command crossbind app build runs, as no integration finds esbuild's or Bun's script by a config file.
    app: {
        build: ['node', 'build.mjs'],
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
    },
};
