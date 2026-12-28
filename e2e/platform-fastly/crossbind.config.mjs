import fastly from './provider/index.mjs';

export default {
    name: 'crossbind-fastly',
    platforms: ['fastly'],
    arch: 'wasm32',
    output: ['fastly-cpp', 'fastly-rust'],
    extensions: [fastly()],
};
