export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'spatialite',
        alias: { package: '@crossbind/extension-spatialite' },
    },
    export: {
        type: 'cmake',
        ...(newConfig.export || {}),
    },
    paths: {
        output: 'dist',
        base: '../..',
        ...(newConfig.paths || {}),
    },
});
