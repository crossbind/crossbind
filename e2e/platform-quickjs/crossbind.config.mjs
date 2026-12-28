import quickjs from '@crossbind/extension-quickjs';

export default {
    name: 'crossbind-quickjs',
    platforms: ['host'],
    arch: process.arch,
    nativeDir: 'native',
    output: 'quickjs',
    extensions: [quickjs({ header: 'native/api.hpp', rust: 'functions.rs' })],
};
