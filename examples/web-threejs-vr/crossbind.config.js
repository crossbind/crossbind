import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-web-threejs-vr',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [cpp()],
};
