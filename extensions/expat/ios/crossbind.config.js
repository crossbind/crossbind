import mergeConfig from '@crossbind/extension-expat/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
