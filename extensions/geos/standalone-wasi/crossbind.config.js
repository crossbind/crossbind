import geos from '@crossbind/extension-geos';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [geos({ features: ['tools'] })],
};
