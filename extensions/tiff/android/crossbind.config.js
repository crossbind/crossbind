import mergeConfig from '@crossbind/extension-tiff/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
