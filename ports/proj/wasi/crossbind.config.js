import mergeConfig from '@crossbind/port-proj/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
