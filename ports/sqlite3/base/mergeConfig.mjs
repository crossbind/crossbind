export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'sqlite3',
        alias: { package: '@crossbind/extension-sqlite3' },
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
