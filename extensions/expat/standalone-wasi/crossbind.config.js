import expat from '@crossbind/extension-expat';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [expat({ features: ['tools'] })],
};
