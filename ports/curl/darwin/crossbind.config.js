import mergeConfig from '@crossbind/port-curl/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
