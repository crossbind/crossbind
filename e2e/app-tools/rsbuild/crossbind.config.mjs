import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-app-rsbuild',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app(), cpp()],
};
