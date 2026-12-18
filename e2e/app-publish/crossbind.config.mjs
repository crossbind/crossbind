import app from '@crossbind/extension-app';
import appStore from '@crossbind/extension-app-store';
import googlePlay from '@crossbind/extension-google-play';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-app-publish',
    output: 'app',
    platforms: ['ios', 'android'],
    outDir: 'release',
    stores: ['app-store', 'google-play'],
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
};
