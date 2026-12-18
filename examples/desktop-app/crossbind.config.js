import matrix from '@crossbind/example-lib-prebuilt-matrix';
import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-desktop-app',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app({ id: 'dev.crossbind.example.desktopapp' }), cpp(), matrix()],
};
