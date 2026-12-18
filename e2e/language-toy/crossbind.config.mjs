import toy from './toy/crossbind.extension.js';

// A project that lists a language of its own folder: toy, a made-up language of int functions (toy/).
export default {
    name: 'crossbind-e2e-language-toy',
    output: 'node',
    platforms: ['wasm'],
    extensions: [toy()],
};
