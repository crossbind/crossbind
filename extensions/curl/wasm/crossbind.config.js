import mergeConfig from '@crossbind/extension-curl/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
