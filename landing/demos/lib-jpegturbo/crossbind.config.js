import jpegturbo from '@crossbind/extension-jpegturbo';

export default {
    name: 'jpegapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [jpegturbo()],
};
