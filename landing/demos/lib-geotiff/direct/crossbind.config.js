import geotiff from '@crossbind/extension-geotiff/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'geotiffdirect' },
    extensions: [geotiff()],
    paths: { config: import.meta.url },
};
