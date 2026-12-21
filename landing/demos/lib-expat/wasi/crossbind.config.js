import expat from '@crossbind/extension-expat';

export default {
    name: 'xml-stats',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [expat()],
};
