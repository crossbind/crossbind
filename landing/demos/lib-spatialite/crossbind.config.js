import spatialite from '@crossbind/extension-spatialite';

export default {
    name: 'spatialiteapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [spatialite()],
};
