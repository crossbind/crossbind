import curl from '@crossbind/extension-curl';

export default {
    name: 'url-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [curl()],
};
