import jpegturbo from '@crossbind/port-jpegturbo/crossbind.extension.js';

export default {
    general: { name: 'jpeg-tool' },
    extensions: [jpegturbo()],
    paths: { config: import.meta.url },
};
