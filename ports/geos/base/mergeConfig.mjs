export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'geos',
        alias: { package: '@crossbind/port-geos' },
    },
    export: {
        type: 'cmake',
        libName: ['geos', 'geos_c'],
        ...(newConfig.export || {}),
    },
    paths: {
        output: 'dist',
        base: '../..',
        ...(newConfig.paths || {}),
    },
});
