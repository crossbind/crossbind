import vercel from './provider.mjs';

export default {
    name: 'crossbind-vercel',
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: 'vercel',
    extensions: [vercel()],
};
