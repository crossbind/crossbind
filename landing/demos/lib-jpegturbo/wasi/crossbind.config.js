import jpegturbo from '@crossbind/extension-jpegturbo/crossbind.extension.js';

export default {
    general: { name: 'jpeg-tool' },
    extensions: [jpegturbo()],
    paths: { config: import.meta.url },
};
