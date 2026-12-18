import geos from '@crossbind/extension-geos/crossbind.extension.js';

export default {
    general: { name: 'geosapps' },
    extensions: [geos()],
    paths: { config: import.meta.url },
};
