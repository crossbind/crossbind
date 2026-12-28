import { resolve } from 'node:path';
import cocos from '@crossbind/extension-cocos';
import { files, name } from './install.mjs';

export default {
    name: 'cocos-probe',
    platforms: ['macos'],
    arch: process.arch,
    output: 'cocos',
    extensions: [cocos({ root: resolve(import.meta.dirname, '..'), name, files })],
};
