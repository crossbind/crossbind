import conan from '@crossbind/extension-conan';
import { name, packages } from './addon.mjs';
import cpp from '@crossbind/extension-cpp';

export default {
    name,
    output: 'node-addon',
    platforms: ['host'],
    extensions: [cpp(), conan(packages)],
};
