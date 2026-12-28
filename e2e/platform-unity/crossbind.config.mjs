import { probe } from './run.mjs';

export default {
    name: 'unity-probe',
    platforms: ['macos'],
    arch: process.arch,
    output: 'unity',
    extensions: [probe],
};
