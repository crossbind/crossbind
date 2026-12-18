import app from '@crossbind/extension-app';
import clipboard from '@crossbind/extension-clipboard';

// A page of JavaScript alone, which e2e/app-projects/e2e/run.mjs opens as a preview in the fixture's app: it lists an
// extension the crossbind app carries, whose page module imports crossbind/app.
export default {
    name: 'crossbind-e2e-app-preview',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    extensions: [app(), clipboard()],
};
