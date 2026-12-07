import conan from '@crossbind/extension-conan/crossbind.extension.js';
import { name, packages } from './addon.mjs';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name,
    },
    extensions: [cpp(), conan(packages)],
    paths: {
        config: import.meta.url,
        base: '../..',
        output: 'dist',
    },
};
