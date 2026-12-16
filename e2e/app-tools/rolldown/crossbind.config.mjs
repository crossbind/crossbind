import app from '@crossbind/extension-app';
import cpp from '@crossbind/extension-cpp';
import { hostHold } from '../hold.mjs';

export default {
    name: 'crossbind-e2e-app-rolldown',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    compileFlags: hostHold,
    extensions: [app(), cpp()],
};
