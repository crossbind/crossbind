import expat from '@crossbind/extension-expat';

export default {
    name: 'expatapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [expat()],
};
