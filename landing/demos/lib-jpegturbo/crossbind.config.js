import jpegturbo from '@crossbind/extension-jpegturbo/crossbind.extension.js';

export default {
    general: { name: 'jpegapps' },
    extensions: [jpegturbo()],
    paths: { config: import.meta.url },
};
