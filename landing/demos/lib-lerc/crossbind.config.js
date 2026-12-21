import lerc from '@crossbind/extension-lerc';

export default {
    name: 'lercapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [lerc()],
};
