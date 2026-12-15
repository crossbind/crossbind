import jpegturbo from '@crossbind/extension-jpegturbo';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [jpegturbo({ features: ['tools'] })],
};
