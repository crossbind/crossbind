import spatialite from '@crossbind/extension-spatialite';

export default {
    name: 'spatialite-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [spatialite()],
    // The program and PROJ's data folder land in dist/, next to each other.
};
