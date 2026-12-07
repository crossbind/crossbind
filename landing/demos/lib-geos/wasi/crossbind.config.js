import geos from '@crossbind/port-geos/crossbind.extension.js';

export default {
    general: { name: 'geos-tool' },
    extensions: [geos()],
    paths: { config: import.meta.url },
};
