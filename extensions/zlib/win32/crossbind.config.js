import mergeConfig from '@crossbind/extension-zlib/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
