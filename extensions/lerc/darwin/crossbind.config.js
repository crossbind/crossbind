import mergeConfig from '@crossbind/extension-lerc/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
