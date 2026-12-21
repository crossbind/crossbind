import tiff from '@crossbind/extension-tiff';

export default {
    name: 'tiffapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [tiff()],
};
