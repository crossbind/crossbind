export default {
    slug: 'app/page',
    title: 'Page and device',
    description: 'How the app shows its page, what it reaches of the device, devices it runs on, and Hermes.',
    lede: 'The settings of `app()` for the page the app shows and the device it runs on.',
    blocks: [
        { type: 'h2', id: 'the-page', text: 'The page' },
        {
            type: 'p',
            text: '`initNative()` and the imports from headers and crates work as in a web build with `useWorker` ([Threads and workers](/guide/threads/)):',
        },
        {
            type: 'ul',
            items: [
                'Every call, `new` and property read returns a promise.',
                'An object stays in the app\'s process; the page holds a handle, which the garbage collector releases. A page that replaces the page, a reload among them, frees what the previous one held.',
                'Vectors arrive as arrays, and a plain array passed for a vector parameter becomes one.',
                'Enum values keep their identity.',
                'An error keeps its own fields, such as `code`.',
                'A JavaScript function passed to the module runs in the page when native code calls it, later and without an answer ([Events and callbacks](/reference/js/app/#events-and-callbacks)).',
            ],
        },
        {
            type: 'p',
            text: '`initNative({ env })` sets environment variables in the app\'s process. The build\'s env is the app\'s own, and a variable the process already has keeps its value.',
        },
        { type: 'h3', id: 'how-the-page-behaves', text: 'How the page behaves' },
        {
            type: 'p',
            text: 'The page behaves as an app\'s own view, not as a web page, through the extension `page-feel`: it does not zoom, a window that fits stays put at its edges, text is selected only where its user edits it, a long press or a right click opens no menu on the rest, an image or a link is not dragged out, and a tap leaves no grey flash and no `:hover` behind, whose styles show as pressed while the finger is down. A Windows app has no status bar, autofill, swipe navigation or browser keys. A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser\'s keys.',
        },
        {
            type: 'p',
            text: 'Its styles lose to any rule of the app\'s, as `.article { -webkit-user-select: text; user-select: text; }` selects text in an article again, and an app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom. `without: [\'page-feel\']` leaves all of it out.',
        },

        { type: 'h2', id: 'the-device', text: 'The device' },
        {
            type: 'p',
            text: '`device` from `@crossbind/extension-app/page` tells the page where the app runs, before the page\'s own scripts run, so the page reads it as it starts, without `initNative()`. It stays the same through the app\'s run, and is frozen.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { device } from '@crossbind/extension-app/page';

if (device.formFactor === 'phone') mountPhoneLayout();`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`platform`',
                    text: 'The platform the app is built for: `macos`, `windows`, `linux`, `ios` or `android`.',
                },
                { name: '`arch`', text: 'The arch the app\'s process runs as: `arm64` or `x64`.' },
                {
                    name: '`formFactor`',
                    text: 'What the device is to its user as the app starts: `phone`; `tablet`, an iPad or an Android device whose screen\'s shorter side has 600dp, as Android\'s own `sw600dp` resources take it; `tv`, an Android TV or Google TV; or `desktop`, a computer, a Chromebook, or a Mac that runs an iPhone or iPad app.',
                },
                {
                    name: '`os`',
                    text: '`{ name, version }` of the system, as its maker numbers it: `iOS` or `iPadOS` and `18.4`, `Android` and `15` with `apiLevel` `35`, `macOS` and `26.1`, `Windows` and `10.0.26100`, or a Linux distribution\'s from `/etc/os-release`, as `Ubuntu` and `24.04`, else `Linux` and the kernel\'s release.',
                },
                {
                    name: '`isVirtual`',
                    text: 'Whether the iOS Simulator or an Android emulator runs the app.',
                },
            ],
        },
        {
            type: 'p',
            text: 'Read `formFactor` for what differs by the kind of device, such as a phone\'s tab bar, and lay the page out by its window\'s size with CSS, as on the web: a foldable or a Chromebook keeps the `formFactor` it started with when it unfolds or resizes. Reading `device` outside an app throws, as the rest of `@crossbind/extension-app/page` does.',
        },
        {
            type: 'p',
            text: 'The page also has the platform at build time: the integration of the tool that builds it sets `process.env.CROSSBIND_PLATFORM` to the platform `-p` names, else this machine\'s desktop, so a build leaves out the code of the other platforms. The page reads it as written, as the build replaces just that, and a page has no `process` of its own. The page\'s types have it with `/// <reference types="@crossbind/extension-app/app" />`, with `@types/node` or without.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: 'if (process.env.CROSSBIND_PLATFORM === \'ios\') registerSwipeBack();',
        },

        { type: 'h2', id: 'devices', text: 'Devices' },
        {
            type: 'p',
            text: 'The page reaches the camera, the microphone and the location through the web\'s own APIs, `getUserMedia()` and `navigator.geolocation`, for those `app({ permissions })` lists, each with the reason for it:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    permissions: {
        camera: 'To scan barcodes',
        microphone: 'To record voice notes',
        location: 'To find the nearest store',
    },
}),`,
        },
        {
            type: 'p',
            text: 'In an app of `app({ languages })`, a reason may be an object with a text for each of its languages, as `{ en: \'To scan barcodes\', tr: \'Barkod taramak için\' }`; one that leaves a language out stops the build.',
        },
        {
            type: 'p',
            text: 'The build writes them where each platform reads them: the reasons into the Info.plist of a macOS or iOS app, the devices into the entitlements a macOS app\'s signature claims and into an Android app\'s manifest. The page gets a device it asks for once the system\'s user gives it: macOS and iOS ask the first time, with the reason, and so does Android, without it; on Windows and Linux the page gets it at once. Without its reason, WebKit gives a macOS page no camera or microphone at all.',
        },
        {
            type: 'p',
            text: 'The webview asks nothing of its own, and on any platform the page gets nothing else it asks to use but the autoplay and the sensors Windows\' WebView2 gives without asking: no device the list leaves out, no notifications, no MIDI, no downloads of several files at once on Windows, no iOS device\'s motion, and nothing for a frame of another origin on Android, which lets the page hold one. It reads the clipboard on its user\'s gesture alone, as in a browser. The host\'s extension `page-permissions` answers the page, whose role an extension may take (see [The page\'s requests](/reference/extension-api/page/#the-page-s-requests)).',
        },
        {
            type: 'p',
            text: 'macOS asks for the app that opened on its own, from the Finder, the Dock or `open`. An app a terminal or an editor starts, as `crossbind app dev` does, is theirs to macOS, which asks for their permission instead. WebKit gives a macOS page no location of its own, so the host\'s extension `page-location` answers the top frame\'s `navigator.geolocation` from CoreLocation, which asks with the reason; a frame inside the page gets none there.',
        },

        { type: 'h2', id: 'hermes', text: 'Hermes' },
        {
            type: 'p',
            text: 'The host runs React Native\'s Hermes, release `250829098.0.17`, on every platform. For macOS and iOS the first build downloads the release for Apple platforms from Maven Central into `~/.crossbind/cache/hermes/` and checks it against the sha256 crossbind pins. Android, Linux and Windows apps take it from the image they build in. The android-app image carries the same release\'s `hermes-android` AAR, whose headers the host compiles against and whose `libhermesvm.so` Gradle packages, and the release\'s `hermesc`, which compiles the host bundle.',
        },
        {
            type: 'p',
            text: 'Linux has no published Hermes, so the linux image carries the same release built from its source, pinned by sha256, for x64 and arm64. A Linux host builds in that image with its static libc++, against the WebKitGTK 4.1 headers and libraries of Ubuntu 22.04\'s packages, which the image carries too, each checked against the sha256 crossbind pins (`tooling/docker/webkitgtk-sysroot.txt`); the app itself runs on the system\'s WebKitGTK.',
        },
        {
            type: 'p',
            text: 'Windows has none for llvm-mingw either, so the windows image carries the same release built from its source with llvm-mingw, for x64 and arm64, and the headers of Microsoft\'s WebView2 SDK, release `1.0.4258.31`, both pinned by sha256. A Windows host builds in that image into one executable, with llvm-mingw\'s libc++ and the mingw-w64 runtime linked in and no DLL beside it: webview/webview loads the system\'s WebView2 Runtime itself.',
        },
        {
            type: 'p',
            text: '`crossbind licenses -o app` lists what the app carries beside its packages: crossbind\'s runtime, Hermes, JSI\'s `jsi.cpp` from the same release and webview/webview, each with its version, its sha256 and its license text; with `--platform linux`, the Hermes source and the libc++ a Linux app links; with `--platform windows`, the Hermes source, the WebView2 SDK and the llvm-mingw and mingw-w64 runtimes a Windows app links, and the NSIS its setup program carries; with `--platform ios`, no webview/webview, which an iOS app does not use; with `--platform android`, Hermes\' AAR, the fbjni and androidx.webkit Gradle adds and the NDK\'s libc++ the app carries. The runtimes a Linux or Windows app links have the texts and versions its build copies out of the image; the NDK\'s libc++ has the version of the NDK\'s clang, and it, fbjni and androidx.webkit the texts @crossbind/extension-app keeps, as each is a file of its own in the app. `--notices` writes them to a file to ship with the app.',
        },
    ],
};
