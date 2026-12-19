import matrix from '@crossbind/example-lib-prebuilt-matrix';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-web-react-vite',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [cpp(), matrix()],
};
