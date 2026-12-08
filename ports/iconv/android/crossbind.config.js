import mergeConfig from '@crossbind/extension-iconv/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
