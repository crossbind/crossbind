import conan from '@crossbind/extension-conan';
import { name, packages } from './addon.mjs';
import cpp from '@crossbind/extension-cpp';
import zlib from '@crossbind/extension-zlib';

export default {
    name,
    output: 'node-addon',
    platforms: ['host'],
    extensions: [cpp(), zlib(), conan(packages)],
};
