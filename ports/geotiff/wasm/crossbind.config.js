import mergeConfig from '@crossbind/port-geotiff/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
