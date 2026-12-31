import androidTV from '@crossbind/extension-android-tv';
import msix from '@crossbind/extension-msix';
import app from '@crossbind/extension-app';
import appStore from '@crossbind/extension-app-store';
import clipboard from '@crossbind/extension-clipboard';
import godot from '@crossbind/extension-godot/app';
import googlePlay from '@crossbind/extension-google-play';
import metaHorizonStore from '@crossbind/extension-meta-horizon-store';
import microsoftStore from '@crossbind/extension-microsoft-store';
import nativeUI from '@crossbind/extension-native-ui';
import openxr from '@crossbind/extension-openxr/app';
import preview from '@crossbind/extension-preview';
import quest from '@crossbind/extension-quest';
import snap from '@crossbind/extension-snap';
import snapStore from '@crossbind/extension-snap-store';
import updater from '@crossbind/extension-updater';
import { TEST_CLOUD, TEST_ID, TEST_UPDATES } from './e2e/test-build.mjs';
import { HAS_GODOT, HAS_PROJECTS } from './projects-switch.mjs';
import { APP_NAME } from './src/name.js';
import { CODES, systemText } from './system-texts.mjs';

// The crossbind app: Learn and the Playground, which run the samples it carries, and the previews of the account it
// signs in to, against crossbind cloud's production service. It carries the clipboard for the projects it opens and
// lists the devices they are asked for, and the camera for Learn's camera step, with the texts the system shows before
// the app asks first. A build without Projects (projects-switch.mjs) has the account and its compiles alone, and lists
// the camera alone.
// A test build, for the app's own run, is an app of its own with the run's stand-in for the cloud (e2e/test-build.mjs).
const isTestBuild = process.env.CROSSBIND_APP_E2E === '1';
// Where the app finds a new page of its own between two versions in the stores (README's Page updates).
const UPDATES = { pageUrl: 'https://updates.crossbind.dev/lab/{platform}-{native}.page-update', publicKey: 'Q+eovk7Y4fvdubk6+kkQ3ba7rgdFUbbFTG0mfSW7wOE=' };
const PERMISSIONS = Object.fromEntries((HAS_PROJECTS ? ['camera', 'microphone', 'location'] : ['camera']).map((name) => [name, systemText(name)]));

export default {
    name: 'crossbind-lab',
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
    without: ['dmg', 'nsis', 'zip'],
    extensions: ({ platform }) => [
        msix(),
        // Learn's camera step and the projects it opens; the user connects each.
        snap({ plugs: ['camera', 'audio-record'] }),
        snapStore(),
        appStore(),
        googlePlay(),
        metaHorizonStore({ appId: '1532809923247703', ageGroup: 'TEENS_AND_ADULTS' }),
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
            languages: CODES,
            permissions: PERMISSIONS,
            macos: { sandbox: true },
            // The stores update the app, the Snap Store a Linux one; its Debian package and tarball are for GitHub's releases.
        }),
        preview({ ...(isTestBuild ? TEST_CLOUD : {}), projects: HAS_PROJECTS, localNetwork: systemText('localNetwork') }),
        updater(isTestBuild ? TEST_UPDATES : UPDATES),
        clipboard(),
        // The page keeps no history of its own, and a preview's window never goes back to the app's page.
        nativeUI({ historySwipe: false }),
        // The same APK opens a panel on Quest and the usual page on phones. A TV has a package of its own, -o android-tv.
        // Entering VR is an explicit action in the panel.
        ...(platform === 'android' ? [
            androidTV({ banner: 'tv-banner.png' }),
            quest({ hybrid: true }),
            openxr({ handTracking: true, passthrough: true, preview: HAS_PROJECTS }),
            // A test build opens games flat, as an emulator has no headset.
            ...(HAS_GODOT ? [godot({ preview: HAS_PROJECTS, vr: !isTestBuild })] : []),
        ] : []),
    ],
};
