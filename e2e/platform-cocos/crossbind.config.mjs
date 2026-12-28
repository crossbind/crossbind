import cocos from './provider/index.mjs';

export default {
    name: 'cocos-probe',
    platforms: ['macos'],
    arch: process.arch,
    output: 'cocos',
    extensions: [cocos()],
};
