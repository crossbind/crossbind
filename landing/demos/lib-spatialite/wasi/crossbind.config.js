import spatialite from '@crossbind/extension-spatialite';

export default {
    name: 'spatialite-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [spatialite()],
};
