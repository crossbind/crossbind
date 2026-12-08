import mergeConfig from '@crossbind/extension-gdal/mergeConfig.mjs';

// gdal-wasi's links, as package.json names them, with BUILD_APPS flipped in crossbind.build.js: upstream produces
// bin/gdal.
export default mergeConfig({
    paths: { config: import.meta.url },
});
