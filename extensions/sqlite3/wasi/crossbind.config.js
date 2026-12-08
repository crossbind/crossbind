import mergeConfig from '@crossbind/extension-sqlite3/mergeConfig.mjs';

export default mergeConfig({
    paths: { config: import.meta.url },
});
