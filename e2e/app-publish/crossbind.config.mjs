import app from '@crossbind/extension-app/crossbind.extension.js';
import appStore from '@crossbind/extension-app-store/crossbind.extension.js';
import googlePlay from '@crossbind/extension-google-play/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-app-publish',
    },
    target: {
        runtimeEnv: 'app',
    },
    extensions: [
        // The test app both stores have, which test-app-publish.yml publishes to Google Play's internal track and to
        // TestFlight. Its package.json version is the one the stores have.
        app({
            id: 'dev.crossbind.storetest',
            name: 'crossbind test',
            icon: 'icon.png',
            encryption: false,
            team: '7ZZLDWBUVT',
        }),
        cpp(),
        appStore(),
        googlePlay(),
    ],
    paths: {
        config: import.meta.url,
        base: '../..',
    },
};
