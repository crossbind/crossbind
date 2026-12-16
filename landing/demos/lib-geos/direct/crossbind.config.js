import geos from '@crossbind/extension-geos';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'geosdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [geos()],
};
