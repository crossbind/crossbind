import unreal from './provider/index.mjs';

export default {
    name: 'unreal-probe',
    platforms: ['windows'],
    arch: 'x64',
    output: 'unreal',
    extensions: [unreal()],
};
