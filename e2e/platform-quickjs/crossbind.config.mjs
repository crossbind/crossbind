import quickjs from './provider/index.mjs';

export default {
    name: 'crossbind-quickjs',
    platforms: ['host'],
    arch: process.arch,
    nativeDir: 'native',
    output: 'quickjs',
    extensions: ({ platform }) => [quickjs(platform)],
};
