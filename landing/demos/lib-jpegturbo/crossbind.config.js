import jpegturbo from '@crossbind/port-jpegturbo/crossbind.extension.js';

export default {
    general: { name: 'jpegapps' },
    extensions: [jpegturbo()],
    paths: { config: import.meta.url },
};
