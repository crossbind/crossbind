import cpp from '../../../extensions/cpp/index.js';
import freebsd from './freebsd.mjs';

export default {
    platforms: ['freebsd'],
    arch: 'x64',
    output: ['executable', 'node-addon'],
    outDir: '../dist',
    extensions: [freebsd(), cpp()],
};
