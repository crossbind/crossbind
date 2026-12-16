import lerc from '@crossbind/extension-lerc';

export default {
    name: 'lerc-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [lerc()],
};
