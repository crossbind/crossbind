import jpegturbo from '@crossbind/port-jpegturbo/crossbind.extension.js';

export default {
    general: { name: 'jpegturbo-standalone-napi' },
    extensions: [jpegturbo()],
    export: {
        bindings: { headers: ['@crossbind/port-jpegturbo'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
