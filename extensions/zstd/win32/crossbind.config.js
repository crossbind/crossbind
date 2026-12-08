import mergeConfig from '@crossbind/extension-zstd/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
