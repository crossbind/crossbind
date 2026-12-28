import unity from './provider/index.mjs';

export default {
    name: 'unity-probe',
    platforms: ['macos'],
    arch: process.arch,
    output: 'unity',
    extensions: [unity()],
};
