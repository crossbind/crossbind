import matrix from '@crossbind/example-lib-prebuilt-matrix';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-desktop-electron',
    output: 'node-addon',
    platforms: ['host'],
    extensions: [cpp(), matrix()],
};
