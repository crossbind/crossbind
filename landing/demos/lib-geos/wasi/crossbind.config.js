import geos from '@crossbind/extension-geos/crossbind.extension.js';

export default {
    general: { name: 'geos-tool' },
    extensions: [geos()],
    paths: { config: import.meta.url },
};
