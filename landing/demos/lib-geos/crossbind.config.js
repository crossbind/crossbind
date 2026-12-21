import geos from '@crossbind/extension-geos';

export default {
    name: 'geosapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [geos()],
};
