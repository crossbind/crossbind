import spatialite from '@crossbind/extension-spatialite/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'spatialitedirect' },
    extensions: [spatialite()],
    paths: { config: import.meta.url },
};
