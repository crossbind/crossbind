import mergeConfig from '@crossbind/extension-proj/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
