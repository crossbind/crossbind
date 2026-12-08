import mergeConfig from '@crossbind/extension-jpegturbo/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
