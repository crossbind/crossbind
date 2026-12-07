import app from '@crossbind/extension-app/crossbind.extension.js';
import clipboard from '@crossbind/extension-clipboard/crossbind.extension.js';

// A page of JavaScript alone, which e2e/app-projects/e2e/run.mjs opens as a preview in the fixture's app: it lists an
// extension the crossbind app carries, whose page module imports crossbind/app.
export default {
    general: {
        name: 'crossbind-e2e-app-preview',
    },
    extensions: [app(), clipboard()],
    paths: {
        config: import.meta.url,
        base: '../..',
    },
};
