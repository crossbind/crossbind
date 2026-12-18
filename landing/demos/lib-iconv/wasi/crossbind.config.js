import iconv from '@crossbind/extension-iconv';

export default {
    name: 'iconv-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [iconv()],
};
