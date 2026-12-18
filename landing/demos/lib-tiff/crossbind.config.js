import tiff from '@crossbind/extension-tiff/crossbind.extension.js';

export default {
    general: { name: 'tiffapps' },
    extensions: [tiff()],
    paths: { config: import.meta.url },
};
