import toy from './toy/crossbind.extension.js';

// A project that lists a language of its own folder: toy, a made-up language of int functions (toy/).
export default {
    general: {
        name: 'crossbind-e2e-language-toy',
    },
    extensions: [toy()],
    paths: {
        config: import.meta.url,
        // The repository: a container sees crossbind's adapter and the conformance kit.
        base: '../..',
        output: 'dist',
    },
};
