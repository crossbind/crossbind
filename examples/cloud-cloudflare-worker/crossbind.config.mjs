import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-cloud-cloudflare-worker',
    output: 'edge',
    platforms: ['wasm'],
    extensions: [cpp()],
};
