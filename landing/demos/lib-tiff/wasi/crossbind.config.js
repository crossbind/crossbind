import tiff from '@crossbind/extension-tiff/crossbind.extension.js';

export default {
    general: { name: 'tiff-tool' },
    extensions: [tiff()],
    paths: { config: import.meta.url },
};
