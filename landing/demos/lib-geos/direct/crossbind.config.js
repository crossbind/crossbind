import geos from '@crossbind/extension-geos/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'geosdirect' },
    extensions: [geos()],
    paths: { config: import.meta.url },
};
