import proj from '@crossbind/extension-proj/crossbind.extension.js';

export default {
    general: { name: 'proj-tool' },
    extensions: [proj()],
    // The program and the proj.db it reads land in dist/.
    paths: { config: import.meta.url, output: 'dist' },
};
