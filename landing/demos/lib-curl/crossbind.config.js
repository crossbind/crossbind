import curl from '@crossbind/extension-curl';

export default {
    name: 'curlapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [curl()],
};
