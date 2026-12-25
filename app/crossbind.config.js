import msix from '@crossbind/extension-msix';
import app from '@crossbind/extension-app';
import appStore from '@crossbind/extension-app-store';
import clipboard from '@crossbind/extension-clipboard';
import googlePlay from '@crossbind/extension-google-play';
import microsoftStore from '@crossbind/extension-microsoft-store';
import nativeUI from '@crossbind/extension-native-ui';
import preview from '@crossbind/extension-preview';
import { TEST_CLOUD, TEST_ID } from './e2e/test-build.mjs';
import { HAS_PROJECTS } from './projects-switch.mjs';
import { APP_NAME } from './src/name.js';

// The crossbind app: Learn and the Playground, which run the samples it carries, and the previews of the account it
// signs in to, against crossbind cloud's production service. It carries the clipboard for the projects it opens and
// lists the devices they are asked for, and the camera for Learn's camera step, with the texts the system shows before
// the app asks first. A build without Projects (projects-switch.mjs) has the account and its compiles alone, and lists
// the camera alone.
// A test build, for the app's own run, is an app of its own with the run's stand-in for the cloud (e2e/test-build.mjs).
const isTestBuild = process.env.CROSSBIND_APP_E2E === '1';
const CAMERA = `Learn’s camera step takes one picture, and a project you open in ${APP_NAME} may use the camera. ${APP_NAME} asks you first.`;
const PERMISSIONS = {
    camera: CAMERA,
    microphone: `A project you open in ${APP_NAME} may use the microphone. ${APP_NAME} asks you again for each project.`,
    location: `A project you open in ${APP_NAME} may use your location. ${APP_NAME} asks you again for each project.`,
};

export default {
    name: 'crossbind-lab',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    without: ['dmg', 'nsis', 'zip'],
    extensions: [
        msix(),
        appStore(),
        googlePlay(),
        // The app's Product identity in Partner Center.
        microsoftStore({
            name: 'BugraSARI.crossbindLab',
            publisher: 'CN=1D816DED-F8A9-4FF1-81B7-0A74B52F25D6',
            publisherDisplayName: 'Bugra SARI',
        }),
        app({
            // The system's encryption alone: on Apple's platforms its HTTPS, the keychain, and CommonCrypto's
            // HMAC-SHA256 and SHA-256 (extensions/preview/native/apple.mm); no algorithm of its own and no library of
            // one, in the host or a sample.
            encryption: false,
            id: isTestBuild ? TEST_ID : 'dev.crossbind.lab',
            name: APP_NAME,
            category: 'developer-tools',
            icon: 'icon.png',
            // The page's own background in each theme, behind a phone's system bars and on its launch screen.
            window: { width: 1100, height: 760, backgroundColor: { light: '#ffffff', dark: '#22262e' } },
            permissions: HAS_PROJECTS ? PERMISSIONS : { camera: CAMERA },
            macos: { sandbox: true },
            // The stores update the app; a Linux one comes from GitHub's releases as a Debian package or a tarball.
        }),
        preview({ ...(isTestBuild ? TEST_CLOUD : {}), projects: HAS_PROJECTS }),
        clipboard(),
        // The page keeps no history of its own, and a preview's window never goes back to the app's page.
        nativeUI({ historySwipe: false }),
    ],
};
