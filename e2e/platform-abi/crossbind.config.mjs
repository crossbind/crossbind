// The host loads the two producers at runtime. No embind or JS engine is involved.
export default {
    name: 'abi-probe',
    output: 'executable',
    platforms: ['host'],
    arch: process.arch,
    nativeDir: 'host',
};
