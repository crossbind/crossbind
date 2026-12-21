import geos from '@crossbind/extension-geos';

export default {
    name: 'geos-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [geos()],
};
