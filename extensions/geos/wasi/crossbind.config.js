import mergeConfig from '@crossbind/extension-geos/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
