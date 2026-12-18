import geotiff from '@crossbind/extension-geotiff/crossbind.extension.js';

export default {
    general: { name: 'geotiffapps' },
    extensions: [geotiff()],
    paths: { config: import.meta.url },
};
