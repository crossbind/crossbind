import spatialite from '@crossbind/extension-spatialite/crossbind.extension.js';

export default {
    general: { name: 'spatialiteapps' },
    extensions: [spatialite()],
    paths: { config: import.meta.url },
};
