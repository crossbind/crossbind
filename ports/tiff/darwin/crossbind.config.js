import mergeConfig from '@crossbind/port-tiff/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
