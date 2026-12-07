import spatialite from '@crossbind/port-spatialite/crossbind.extension.js';

export default {
    general: { name: 'spatialiteapps' },
    extensions: [spatialite()],
    paths: { config: import.meta.url },
};
