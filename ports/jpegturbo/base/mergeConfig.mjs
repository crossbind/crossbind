export default (newConfig = {}) => ({
    ...newConfig,
    general: {
        name: 'jpeg',
        alias: { package: '@crossbind/extension-jpegturbo' },
    },
    export: {
        type: 'cmake',
        libName: ['jpeg', 'turbojpeg'],
        ...(newConfig.export || {}),
    },
    paths: {
        output: 'dist',
        base: '../..',
        ...(newConfig.paths || {}),
    },
});
