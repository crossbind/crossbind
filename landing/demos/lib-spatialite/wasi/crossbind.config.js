import spatialite from '@crossbind/extension-spatialite/crossbind.extension.js';

export default {
    general: { name: 'spatialite-tool' },
    extensions: [spatialite()],
    // The program and PROJ's data folder land in dist/, next to each other.
    paths: { config: import.meta.url, output: 'dist' },
};
