import mergeConfig from '@crossbind/extension-geotiff/mergeConfig.mjs';

// Links what package.json names, the -wasi library variant's set; only the recipe (crossbind.build.js) differs.
export default mergeConfig({
    paths: { config: import.meta.url },
});
