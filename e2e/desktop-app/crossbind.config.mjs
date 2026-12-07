import { conformanceCpp } from '@crossbind/conformance/config.mjs';
import embindRustDemo from '@crossbind/embind-rust-demo/crossbind.extension.js';
import conformanceRust from '@crossbind/conformance-rust/crossbind.extension.js';
import app from '@crossbind/extension-app/crossbind.extension.js';
import clipboard from '@crossbind/extension-clipboard/crossbind.extension.js';
import probe, { probeMirror } from './extensions/probe/crossbind.extension.js';
import pageDialogs from './extensions/page-dialogs/crossbind.extension.js';
import pageDownloads from './extensions/page-downloads/crossbind.extension.js';
import pageNavigation from './extensions/page-navigation/crossbind.extension.js';
import pagePermissions from './extensions/page-permissions/crossbind.extension.js';
import { ACTIVITIES, SHORTCUTS } from './e2e/launch.mjs';
import { UPDATER } from './e2e/updates.mjs';
import cargo from '@crossbind/extension-cargo/crossbind.extension.js';
import activities from '@crossbind/extension-activities/crossbind.extension.js';
import instance from '@crossbind/extension-instance/crossbind.extension.js';
import shell from '@crossbind/extension-shell/crossbind.extension.js';
import shortcuts from '@crossbind/extension-shortcuts/crossbind.extension.js';
import updater from '@crossbind/extension-updater/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-desktop-app',
    },
    target: {
        runtimeEnv: 'app',
    },
    // src/main.js checks the page reads back what it writes to the clipboard, and through the probe what the shell
    // reaches for the page and for the app's own code, and that the links of the probe's scheme reach the probe alone.
    // e2e/publish.mjs publishes through the probe's store and the mirror after it, and e2e/run.mjs reads what the
    // probe's installer writes beside a desktop app. The page's dialogs, what it asks to use and its downloads reach the
    // app's own page-dialogs, page-permissions and page-downloads, which answer at once, where the host's would ask the
    // run's machine's user, and its navigations beyond the app's origins the app's own page-navigation, which refuses
    // them. Its page-permissions comes before the probe, whose Java hears each resume page-permissions' fails on.
    extensions: [
        // The window is smaller than every runner's display, which would hold the window to less; src/main.js checks
        // the page has it. The page has no background of its own, for backgroundColor to show behind it.
        app({
            window: { width: 800, height: 600, maxWidth: 1000, maxHeight: 700, backgroundColor: '#d4e6f6' },
            // src/main.js checks the app carries it, as the probe reads it.
            files: ['e2e/carried.txt'],
            // e2e/run.mjs checks the app has it.
            icon: 'icon.png',
            // e2e/run.mjs checks the app carries them where the system shows them.
            copyright: '© 2026 crossbind e2e',
            category: 'developer-tools',
            // Every installer, the probe's too, and a Windows app's MSIX package handed out, signed with the build's
            // key, which e2e/run.mjs --msix opens.
            installers: ['dmg', 'deb', 'tar-gz', 'nsis', 'zip', 'msix', 'probe'],
            // e2e/run.mjs launches a desktop app with a link of it, and again with another, which src/main.js gets.
            urlSchemes: ['crossbind-e2e'],
            // src/main.js opens a second window of an iPad's, a scene of the app's.
            ios: { multipleWindows: true },
            // e2e/run.mjs launches a desktop app with files of it, and opens an Android app on one, which src/main.js
            // gets, and opens an Android app with a link of example.com/e2e.
            fileTypes: [{ name: 'crossbind e2e', extensions: ['cbe2e'], mimeTypes: ['application/x-crossbind-e2e'] }],
            links: ['example.com/e2e'],
            // src/main.js checks the page has the camera and the microphone.
            permissions: {
                camera: 'To check the page reaches the camera',
                microphone: 'To check the page reaches the microphone',
                location: 'To check the page reaches the location',
            },
        }),
        // The conformance kit's headers need a prelude and an ignored declaration on every leg.
        cpp({ ...conformanceCpp, paths: { header: ['../conformance/native'] } }),
        embindRustDemo(),
        conformanceRust(),
        clipboard(),
        pagePermissions(),
        // The probe hands an Apple app's delegate an activity of it, which src/main.js gets; the page's comes first.
        activities({ types: [ACTIVITIES.page] }),
        // The probe taps it on a phone's icon, as the system does, which src/main.js gets; the page's comes first.
        shortcuts({ items: [{ type: SHORTCUTS.page, title: 'New note', subtitle: 'From e2e', icon: 'compose' }] }),
        probe(),
        probeMirror(),
        pageDialogs(),
        pageDownloads(),
        pageNavigation(),
        // The crates src/main.js imports as `cargo:<crate>`, bridged from their own sources.
        cargo({
            uuid: { version: '1', features: ['v4'] },
            semver: '1',
            regex: '1',
            'xxhash-rust': { version: '0.8', features: ['xxh3', 'xxh64', 'xxh32'] },
            'argon2-rust': '1.1',
            'lzma-rust2': '0.16',
        }),
        // src/main.js checks the page opens files in the data folder alone.
        shell({ openPath: ['data'] }),
        // e2e/run.mjs serves the updates src/main.js checks a desktop app for.
        updater(UPDATER),
        // e2e/run.mjs launches a desktop app again, which hands src/main.js the launch.
        instance({ single: true }),
    ],
    paths: {
        config: import.meta.url,
        base: '../..',
    },
};
