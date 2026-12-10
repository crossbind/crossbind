import mergeConfig from '@crossbind/extension-openssl/mergeConfig.mjs';

// Links what package.json names, the -wasi library variant's set; only the recipe (crossbind.build.js) differs.
export default mergeConfig({
    paths: { config: import.meta.url },
    // req and ca read the openssl.cnf the package ships: the path compiled in is where the build ran.
    targetSpecs: [{
        platform: 'wasi',
        specs: { data: { ssl: 'ssl' }, env: { OPENSSL_CONF: '_CROSSBIND_DATA_PATH_/ssl/openssl.cnf' } },
    }],
});
