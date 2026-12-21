import spatialite from '@crossbind/extension-spatialite';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'spatialitedirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [spatialite()],
};
