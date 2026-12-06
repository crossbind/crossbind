import mergeConfig from '@crossbind/port-gdal/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
