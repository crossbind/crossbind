import mergeConfig from '@crossbind/port-spatialite/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
