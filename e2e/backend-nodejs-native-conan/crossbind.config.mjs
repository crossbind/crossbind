import conan from '@crossbind/extension-conan/crossbind.extension.js';
import { name, packages } from './addon.mjs';

export default {
    general: {
        name,
    },
    extensions: [conan(packages)],
    paths: {
        config: import.meta.url,
        base: '../..',
        output: 'dist',
    },
};
