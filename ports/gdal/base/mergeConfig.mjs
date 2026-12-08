export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'gdal',
        alias: { package: '@crossbind/extension-gdal' },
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
    targetSpecs: [
        {
            specs: {
                data: { 'share/gdal': 'gdal' },
                env: {
                    GDAL_DATA: '_CROSSBIND_DATA_PATH_/gdal',
                    DXF_FEATURE_LIMIT_PER_BLOCK: '-1',
                    GDAL_ENABLE_DEPRECATED_DRIVER_GTM: 'YES',
                    CPL_LOG_ERRORS: 'ON',
                },
            },
        },
        {
            platform: 'wasm',
            specs: {
                env: {
                    GDAL_NUM_THREADS: (state, target) => (target.runtime === 'st' ? '0' : '1'),
                },
            },
        },
        {
            platform: 'wasi',
            specs: {
                env: { GDAL_CACHEMAX: '64' },
            },
        },
        // GDAL reads XML through the libxml2 of Apple's SDKs, which the iOS pod links too.
        { platform: 'darwin', specs: { binary: { addonFlags: ['-lxml2'] } } },
        { platform: 'ios', specs: { binary: { addonFlags: ['-lxml2'] } } },
        // Process memory queries on Windows.
        { platform: 'win32', specs: { binary: { addonFlags: ['-lpsapi'] } } },
        ...(newConfig.targetSpecs || []),
    ],
});
