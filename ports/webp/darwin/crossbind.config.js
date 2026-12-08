import mergeConfig from '@crossbind/extension-webp/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
