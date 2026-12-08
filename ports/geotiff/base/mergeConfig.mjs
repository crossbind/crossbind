export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'geotiff',
        alias: { package: '@crossbind/extension-geotiff' },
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
