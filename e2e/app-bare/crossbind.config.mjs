import { createRequire } from 'node:module';
import app from '@crossbind/extension-app/crossbind.extension.js';

const OWN_PACKAGE = '@crossbind/extension-';
const { dependencies } = createRequire(import.meta.url)('@crossbind/extension-app/package.json');

export default {
    general: {
        name: 'crossbind-e2e-app-bare',
    },
    target: {
        runtimeEnv: 'app',
    },
    extensions: [app()],
    // Every one of crossbind's own, whichever a later host brings: a plain app must not lean on what one links.
    without: Object.keys(dependencies).filter((name) => name.startsWith(OWN_PACKAGE)).map((name) => name.slice(OWN_PACKAGE.length)),
    paths: {
        config: import.meta.url,
        base: '../..',
    },
};
