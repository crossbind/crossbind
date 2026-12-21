import jpegturbo from '@crossbind/extension-jpegturbo';

export default {
    name: 'jpeg-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [jpegturbo()],
};
