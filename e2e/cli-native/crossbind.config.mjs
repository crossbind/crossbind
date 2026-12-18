import zlib from '@crossbind/extension-zlib';

export default {
    name: 'crossbind-e2e-cli-native',
    output: 'executable',
    platforms: ['host'],
    extensions: [zlib()],
};
