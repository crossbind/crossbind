export default {
    slug: 'app/ios-and-android',
    title: 'iOS and Android',
    description: 'The settings of an app on iOS and Android, and its upload key.',
    lede: 'The settings of `app()` that only iOS or Android reads.',
    blocks: [
        { type: 'h2', id: 'ios', text: 'iOS' },
        {
            type: 'p',
            text: 'An iOS app is an Xcode project crossbind writes anew on every build, with the app prebuilt in it, so there is nothing in it to edit: what would change it comes from `crossbind.config.js`.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    id: 'com.example.myapp', // the bundle id; dev.crossbind.<name> without it
    team: 'ABCDE12345',      // the Apple team that signs the app; XCODE_DEVELOPMENT_TEAM of ~/.crossbind/config.json without it
    encryption: false,       // whether the app uses encryption that export rules do not exempt
    privacy: { fileTimestamp: ['C617.1'] }, // Apple's reasons for the required reason API the app calls
    ios: { multipleWindows: true, appGroup: 'group.com.example.myapp' }, // an iPad's windows, and the App Group
}),`,
        },
        {
            type: 'p',
            text: '`app({ ios: { multipleWindows } })` lets an iPad\'s user open more windows of the app, as the system\'s New Window does, which shows the app\'s first page, and its page open more with `windows.open()` ([Windows](/reference/app/window/#windows)). Each window is a scene of the app\'s, which iOS sizes and places itself, and may let go of in the background and restore later with the page it showed, as a new page of the same path. An iPhone shows one window of an app, whatever the key says.',
        },
        {
            type: 'p',
            text: 'A video the page marks `playsinline` plays in the page, as the iPhone\'s browser plays it; one without the attribute plays full screen in the system\'s player, over the app.',
        },
        {
            type: 'p',
            text: '`app({ ios: { appGroup } })` names the App Group the app shares with the app extensions its extensions add, as a widget ([iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions)), `group.` and the app\'s id without it. The app and each target that asks for it take it in their entitlements, the app\'s native code finds its folder as `crossbind::app::paths().group` and the page as `app.paths()`\' `group`; an app whose targets ask for none has none.',
        },
        {
            type: 'p',
            text: 'Open `dist/<name>-ios/<name>.xcodeproj` in Xcode to run the app on a device or to archive it for TestFlight and the App Store, or let `crossbind upload app-store -p ios` archive and upload it (see [Stores](/reference/app/stores/)); Xcode signs it for the team. The version is the project\'s `package.json` version without its prerelease part, as Apple takes numbers alone, and so is the build number, unless `CROSSBIND_APP_BUILD_NUMBER` gives one, a whole number, as CI does. A build for the Simulator needs no team: `xcodebuild -project dist/<name>-ios/<name>.xcodeproj -sdk iphonesimulator build`. The host and the project\'s own code keep their debug information, from which an archive\'s dSYM gives crash reports their files and lines; the app ships without it.',
        },
        {
            type: 'p',
            text: '`crossbind app dev -p ios -a device` opens the app on an iPhone or iPad as it develops, on iOS 17 or later. The first time on a device:',
        },
        {
            type: 'ul',
            items: [
                'Connect it with a cable and unlock it. crossbind pairs it with this Mac, which takes a tap on Trust on the phone and its passcode.',
                'Turn on its Developer Mode, in Settings › Privacy & Security › Developer Mode, which restarts it. The setting appears once the phone has paired with a Mac.',
                'Sign in to Xcode, under Settings › Accounts, with an account of the app\'s team. A free Apple Account will do: its Personal Team signs for its own devices, 3 of them, with profiles that last 7 days, which each build renews. The phone opens such a team\'s first app once Settings › General › VPN & Device Management trusts its developer. Without `app({ team })` or `XCODE_DEVELOPMENT_TEAM`, the error names the teams Xcode is signed in to.',
                'Xcode registers the device and the app\'s id with the team as it builds. An id belongs to the team that registered it first, which for `dev.crossbind.<name>` may be another developer\'s: `app({ id })` then gives the app an id of its own.',
            ],
        },
        {
            type: 'p',
            text: 'The page loads from the phone\'s own `http://localhost:<port>/`, as an Android device\'s does through `adb reverse`: the debug app listens there, on IPv4 and IPv6, at the dev server\'s port, and carries every connection, byte for byte, to the dev server on this Mac, so Vite\'s hot updates pass as well. WebKit compiles the JavaScript and wasm of a page from `localhost` and makes it a secure context; a page from this Mac\'s address on the network ran without its compiler, about thirty times slower on an iPhone, and without OPFS, `crypto.subtle` or the clipboard.',
        },
        {
            type: 'p',
            text: 'The app reaches the dev server at this Mac\'s address on the network the cable makes between them, with no Wi-Fi; a phone paired over the network reaches it on the local network both are on. The dev server listens on that one address, and Vite\'s own `--host <address>` picks another, though no link-local IPv6 one, which names an interface of this Mac. A `.local` name reaches nothing from the app.',
        },
        {
            type: 'p',
            text: 'The first time, iOS asks on the phone whether the app may use the local network, with the reason the development build\'s Info.plist gives (`NSLocalNetworkUsageDescription`); a release build has none of it. Until the phone allows it, the app reaches the dev server no more than from another network: the terminal says so, and the page loads once the dev server answers. Settings › Privacy & Security › Local Network allows it later. Where another app on the phone listens on the dev server\'s port, the app ends saying so, and Vite\'s `--port` picks another. The app closes that port while it is in the background and opens it again as it comes back, as iOS may take it from an app it suspends.',
        },
        {
            type: 'p',
            text: '`app({ encryption })` tells App Store Connect whether the app uses encryption that export rules do not exempt, as the Info.plist\'s `ITSAppUsesNonExemptEncryption`; without it, App Store Connect asks for every build before TestFlight takes it. Set it to `false` when the app uses no encryption, or only what is exempt, as the system\'s HTTPS, and to `true` when it uses its own. It is a legal statement, so crossbind sets none by itself.',
        },
        {
            type: 'p',
            text: 'App Store Connect refuses an app that calls Apple\'s required reason API without its reasons (ITMS-91053). The host and Hermes call none, but six of crossbind\'s libraries do, through `stat` and its kin: curl, GDAL, OpenSSL, PROJ, SQLite and libtiff. `app({ privacy })` gives the reasons, each category with Apple\'s codes from [Describing use of required reason API](https://developer.apple.com/documentation/bundleresources/describing-use-of-required-reason-api), and the build writes them as the app\'s privacy manifest, `PrivacyInfo.xcprivacy`. The categories are `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards` and `userDefaults`. A release build reads what the archives the app links reference, and names each library that references a category `app({ privacy })` gives no reason for. The linker may leave some of it out of the app: the conformance app\'s Rust references `stat`, `lstat`, `fstat` and `fstatat`, and the app calls `fstat` alone. `crossbind upload app-store -p ios` reads what the archived app calls instead, and stops on a category without its reason. The scan finds C functions, as `stat` and `mach_absolute_time`, but not Objective-C selectors, as `systemUptime`.',
        },

        { type: 'h2', id: 'android', text: 'Android' },
        {
            type: 'p',
            text: 'An Android app is a Gradle project crossbind writes anew on every build, with the host prebuilt in it for arm64-v8a and x86_64, and in a TV\'s package for armeabi-v7a too, so there is nothing in it to edit either.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    id: 'com.example.myapp', // the application id; dev.crossbind.<name> without it, with _ for each -
}),`,
        },
        {
            type: 'p',
            text: '`crossbind build -p android` packages it in crossbind\'s android-app image, with no network: the release APK, `dist/<name>-android.apk`, and with an upload key also the bundle Google Play takes, `dist/<name>-android.aab`. Without one, the APK is signed with this machine\'s debug key, which installs it for testing (`adb install`), and the build says so. The Gradle project stays in `dist/<name>-android/`, which Android Studio opens too. The version name is the project\'s `package.json` version; the version code is made from its numbers, major × 1,000,000 + minor × 1,000 + patch, so the prereleases of one version share it, unless `CROSSBIND_APP_BUILD_NUMBER` gives one, a whole number up to 2,100,000,000, as CI does.',
        },
        {
            type: 'p',
            text: 'A release ships its libraries stripped, the packages\' shared libraries too, so no debug information reaches a phone. It keeps them as linked in `dist/<name>-android/symbols/<abi>/`, and zipped as `dist/<name>-android-symbols.zip`, the native debug symbols Google Play takes. `crossbind upload` uploads the zip with the bundle, so a crash in Play Console shows function names. Hermes and fbjni come stripped from their releases, so their frames stay addresses.',
        },
        {
            type: 'p',
            text: 'When the system ends the page\'s renderer, as it does to reclaim memory, mostly while the app is in the background, or the renderer crashes, Android would end the app; the host makes its activity anew instead, whose page starts again at the app\'s first page and frees what the page before held, while the app\'s process goes on. In the background that waits until its user comes back to the app, and no page loads meanwhile. A renderer that ends again within a minute ends the app, so that a page whose load ends its renderer does not start again without end.',
        },
    ],
};
