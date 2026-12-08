import mergeConfig from '@crossbind/extension-spatialite/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
