export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'z',
        alias: { package: '@crossbind/extension-zlib' },
    },
    export: {
        type: 'cmake',
        ...(newConfig.export || {}),
    },
    paths: {
        output: 'dist',
        ...(newConfig.paths || {}),
    },
    targetSpecs: [
        { platform: 'android', specs: { libType: 'static' } },
        ...(newConfig.targetSpecs || []),
    ],
});
