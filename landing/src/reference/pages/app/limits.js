export default {
    slug: 'app/limits',
    title: 'Limits',
    description: 'What a crossbind app cannot do today.',
    lede: 'What an app cannot do today, on each system.',
    blocks: [
        {
            type: 'ul',
            items: [
                'macOS 11 or later, built on macOS.',
                'Linux: a glibc system with WebKitGTK 4.1, release 2.40 or later (`libwebkit2gtk-4.1-0` on Debian and Ubuntu). A Linux app builds in crossbind\'s linux image, so it needs Docker (`RUNNER=docker` or `docker-exec`), on a Mac as well.',
                'Windows, x64 and arm64, with the WebView2 Runtime, which Windows 11 includes. A Windows app builds in crossbind\'s windows image, so it needs Docker (`RUNNER=docker` or `docker-exec`), on a Mac or a Linux machine as well.',
                'iOS 15.1 or later, arm64 only: devices, and the Simulator of an Apple silicon Mac. It builds on macOS with Xcode. During development an iOS app runs in the Simulator, or with `-a device` on an iPhone or iPad on iOS 17 or later.',
                'Android 12 (API 31) or later, the level crossbind\'s Android libraries build against, with Android System WebView 116 or later, the first that passes byte arrays as ArrayBuffer messages; an older WebView gets a message that names the version it needs, and an **Update** button where the device has Google Play. arm64-v8a and x86_64. Its [package for TVs](/reference/config/crossbind-config/#android-tv) runs on armeabi-v7a too, where the TV\'s WebView is as new. An Android app builds on macOS and Linux. Its one activity shows the page under the system bars\' insets.',
                'Vite, Rsbuild, Rspack, webpack, Next\'s static export, Rollup, Rolldown, esbuild and Bun only.',
            ],
        },
        { type: 'p', text: 'Where the platforms differ:' },
        {
            type: 'ul',
            items: [
                'A desktop page\'s read of the clipboard without a gesture gets nothing on Windows, macOS and Linux.',
                'A Wayland compositor places windows itself, so `x`, `y` and `alwaysOnTop` are `ignored` there, as [`open()`](/reference/app/window/#windows) says. With WebKitGTK before 2.44 a window that opened full screen leaves it when an element does.',
                'Linux takes the location from GeoClue, which the system has to run. Before iOS 27, WebKit asks for the location through a selector Apple does not publish, which only an app that lists the location answers.',
                'A download the page starts saves where its user picks on macOS, iOS and Android when it is a `Blob` or a `data:` URL the page holds. On macOS and iOS an `<a download>` link to one of the app\'s own files saves nothing yet, so the page fetches the file and saves it as a `Blob`; Android saves it. Of several downloads a page starts at once WebKit keeps the last, as each replaces the one before; started one after another, each saves in turn. WebView2 and WebKitGTK handle downloads themselves on Windows and Linux.',
                'Android\'s WebView hands the app neither a download link\'s name nor its bytes. So the host keeps, in the page\'s top frame, the `Blob` behind each `blob:` URL and each download link\'s name as it is followed, which a page\'s CSP does not hinder, and holds the download in memory while its user picks where it goes. A download that is no link of the page\'s takes its name from its address. The save picker gets the type of the name\'s extension, or none Android knows, so `report.csv` stays `report.csv` rather than becoming `report.csv.txt` by the `text/plain` WebView guesses from its bytes. A name without an extension takes WebView\'s type.',
            ],
        },
        { type: 'p', text: 'Not checked yet, by hand or in CI:' },
        {
            type: 'ul',
            items: [
                'macOS: signing with a real Developer ID and notarizing (the app runs in the hardened runtime, whose library validation a Developer ID passes when the app and its framework carry the same team); `shell.openExternal` opening an address and `shell.openPath` opening a file; a clipboard read on a click, which waits on WebKit\'s Paste menu; a position reaching the page; a download other than a `Blob`; the system\'s sleep; the tray icon clicked, a notification shown, and the system\'s question for notifications.',
                'Linux: the file dialogs, `shell.openExternal`, `shell.openPath`, `shell.revealInFolder` and `app.quit`; `device` and `titleBar: \'hidden\'`; downloads; a clipboard read on a click, which waits on WebKitGTK\'s request; the system\'s sleep; the app\'s icon, and the tray icon and a notification in a real KDE or GNOME desktop.',
                'Windows: building or developing an app on a Windows machine; signing with a cloud\'s key service; the setup program installing the WebView2 Runtime on a system without it; an update by a setup program of the same signer; full screen and the window\'s place, limits and background beyond what the conformance runs check; devices; the file and message dialogs, `shell.openExternal`, `shell.openPath`, `shell.revealInFolder` and `app.quit`; `device` and `titleBar: \'hidden\'`; downloads; a link the system opens; a minimized window coming back to the front for a second instance; the app\'s icon, and the tray icon and a notification in a real Windows desktop.',
                'iOS: an iPad itself, beyond the iPad Simulator; the question iOS asks before a link opens the app; App Store review of an app that lists the location for iOS before 27.',
                'Everywhere: the events of C++ beyond macOS, and moving a file to the trash on a drive or mount without one.',
            ],
        },
    ],
};
