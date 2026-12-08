import mergeConfig from '@crossbind/extension-openssl/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
