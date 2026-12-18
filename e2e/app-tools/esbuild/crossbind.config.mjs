import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';
import { hostHold } from '../hold.mjs';

export default {
    name: 'crossbind-e2e-app-esbuild',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    compileFlags: hostHold,
    page: ['node', 'build.mjs'],
    extensions: [app(), cpp()],
};
