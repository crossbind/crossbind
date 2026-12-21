import proj from '@crossbind/extension-proj';

export default {
    name: 'projapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [proj()],
};
