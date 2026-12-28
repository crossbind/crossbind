import defold from '../output.mjs';

export default {
    platforms: ['macos'],
    arch: 'arm64',
    output: 'defold',
    extensions: [defold(import.meta.dirname)],
};
