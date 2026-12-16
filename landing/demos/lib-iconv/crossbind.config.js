import iconv from '@crossbind/extension-iconv';

export default {
    name: 'iconvapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [iconv()],
};
