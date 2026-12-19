import app from '@crossbind/extension-app';
import served from './extensions/served/crossbind.extension.js';
import { SERVED } from './e2e/steps.mjs';

export default {
    name: 'crossbind-e2e-app-page-requests',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    without: ['dmg', 'deb', 'tar-gz', 'nsis', 'zip'],
    extensions: [
        // The host's own page-dialogs and page-permissions, whose dialogs show this name, which e2e/run.mjs finds them
        // by.
        app({
            name: 'crossbind page requests',
            // e2e/run.mjs opens the app from its folder, which an installer would only add to.
        }),
        served({ label: SERVED.label }),
    ],
};
