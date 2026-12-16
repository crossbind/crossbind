import proj from '@crossbind/extension-proj';

export default {
    name: 'proj-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [proj()],
    // The program and the proj.db it reads land in dist/.
};
