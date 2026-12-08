import mergeConfig from '@crossbind/extension-gdal/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
