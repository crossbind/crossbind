import lambda from './provider/index.mjs';

export default {
    name: 'crossbind-lambda',
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: 'lambda',
    extensions: [lambda()],
};
