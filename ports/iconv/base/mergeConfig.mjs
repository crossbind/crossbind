export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'iconv',
        alias: { package: '@crossbind/extension-iconv' },
    },
    export: {
        type: 'cmake',
        libName: ['iconv', 'charset'],
        ...(newConfig.export || {}),
    },
    paths: {
        output: 'dist',
        base: '../..',
        ...(newConfig.paths || {}),
    },
    targetSpecs: [
        { platform: 'wasm', specs: { ignoreLibName: ['charset'] } },
        ...(newConfig.targetSpecs || []),
    ],
});
