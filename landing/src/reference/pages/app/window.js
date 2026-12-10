export default {
    slug: 'app/window',
    title: 'Identity and window',
    description: 'The app\'s name, identity, window, windows, icon and what the app holds.',
    lede: 'The settings of `app()` that name an app and shape its window: its identity, its window and other windows, its icon, and what it carries.',
    blocks: [
        { type: 'h2', id: 'settings', text: 'Every setting' },
        {
            type: 'entries',
            items: [
                {
                    name: '`id`',
                    text: 'The bundle id of a macOS or iOS app and the application id of an Android app, which takes no hyphens.',
                    default: '`dev.crossbind.<general.name>`, on Android with an underscore for each hyphen',
                },
                {
                    name: '`team`',
                    text: 'The Apple team that signs an iOS app ([iOS](/reference/app/ios-and-android/#ios)).',
                    default: '`XCODE_DEVELOPMENT_TEAM` of `~/.crossbind/config.json`',
                },
                {
                    name: '`name`',
                    text: 'The name the app shows: its window\'s title, its macOS menus, its Windows file description and the label under its icon on iOS and Android. Text without a quotation mark, a backslash or a control character ([The window](#the-window)).',
                    default: '`general.name`',
                },
                {
                    name: '`copyright`',
                    text: 'The line a macOS app\'s About panel and a Windows executable\'s details show, text as `name` is.',
                    default: 'none',
                },
                {
                    name: '`category`',
                    text: 'One of Apple\'s app categories, as `public.app-category.<category>` names them: macOS shows the app under it, and a Linux menu under the freedesktop category closest to it ([The window](#the-window)).',
                    default: 'none',
                },
                {
                    name: '`window`',
                    text: 'The desktop window: the size of its page, its limits, whether it resizes and opens full screen, and its background color ([The window](#the-window)).',
                },
                {
                    name: '`build`',
                    text: 'The program and its arguments that build the page where no integration finds the tool by its config file, as `[\'node\', \'build.mjs\']` or `[\'bun\', \'build.bun.mjs\']`. It comes before any tool\'s config ([The tool](/reference/cli/app/#tool)).',
                    default: 'none',
                },
                {
                    name: '`urlSchemes`',
                    text: 'The schemes whose links open the app, as `myapp://…` ([Links](/reference/app/links/#links)).',
                    default: '`[]`',
                },
                {
                    name: '`fileTypes`',
                    text: 'The types of files the app opens ([Files](/reference/app/links/#files)).',
                    default: '`[]`',
                },
                {
                    name: '`links`',
                    text: 'The https links of the app\'s sites that open it on iOS and Android ([The app\'s sites](/reference/app/links/#the-app-s-sites)).',
                    default: '`[]`',
                },
                {
                    name: '`activityTypes`',
                    text: 'The user activities an iOS or macOS app continues, as Handoff does ([User activities](/reference/app/links/#user-activities)).',
                    default: '`[]`',
                },
                {
                    name: '`shortcutItems`',
                    text: 'The quick actions a long press of an iOS or Android app\'s icon shows ([Quick actions](/reference/app/links/#quick-actions)).',
                    default: '`[]`',
                },
                {
                    name: '`permissions`',
                    text: 'The devices the page may use through `getUserMedia()` and `navigator.geolocation`, each with the reason iOS shows when it asks ([Devices](/reference/app/page/#devices)).',
                    default: '`{}`',
                },
                {
                    name: '`navigation`',
                    text: 'The origins beyond the app\'s own whose pages load in the app, as `{ load: [\'https://docs.example.com\'] }`; any other link opens in the browser ([Security](/reference/app/security/)).',
                    default: '`{ load: [] }`',
                },
                {
                    name: '`encryption`',
                    text: 'Whether an iOS app uses encryption that export rules do not exempt: `false` for none or only the system\'s, as HTTPS, and `true` for its own. A legal statement, so it has no default ([iOS](/reference/app/ios-and-android/#ios)).',
                },
                {
                    name: '`privacy`',
                    text: 'Apple\'s reasons for the required reason API an iOS app calls, by category: `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards` and `userDefaults` ([iOS](/reference/app/ios-and-android/#ios)).',
                    default: '`{}`',
                },
                {
                    name: '`ios`',
                    text: '`multipleWindows`, whether an iPad\'s user and the page open more windows, and `appGroup`, the App Group the app shares with the app extensions its extensions add ([iOS](/reference/app/ios-and-android/#ios)).',
                    default: '`{ multipleWindows: false }`, and the App Group `group.<id>`',
                },
                {
                    name: '`macos`',
                    text: '`sandbox`, whether a macOS app runs in the App Sandbox, which the Mac App Store takes alone ([The App Sandbox](/reference/app/installers/#the-app-sandbox)).',
                    default: '`{ sandbox: false }`',
                },
                {
                    name: '`files`',
                    text: 'The project\'s files and folders the app carries for its own native code, read-only ([What the app holds](#what-the-app-holds)).',
                    default: '`[]`',
                },
                {
                    name: '`icon`',
                    text: 'A square PNG, at best 1024 × 1024, from which the build makes each platform\'s icon ([The icon](#the-icon)).',
                    default: 'the system\'s',
                },
                {
                    name: '`installers`',
                    text: 'The installers a desktop build makes: of crossbind\'s, `dmg`, `deb`, `tar-gz`, `nsis`, `zip` and `msix`, and of its extensions\'. A name that is no installer stops the build ([Installers](/reference/app/installers/#installers)).',
                    default: 'each of the platform\'s, but `msix`',
                },
                {
                    name: '`stores`',
                    text: 'The stores `crossbind app upload`, `release` and `store` go to, in order ([Stores](/reference/app/stores/)).',
                    default: 'the store that goes first for the platform',
                },
            ],
        },
        {
            type: 'p',
            text: 'An extension\'s settings are its call\'s, as `updater({ url, publicKey })`, `msix({ name, publisher, publisherDisplayName })`, `shell({ openPath })` and `instance({ single })`. A setting given to `app()` that neither crossbind nor an extension the config lists reads stops the build.',
        },

        { type: 'h2', id: 'the-window', text: 'The window' },
        {
            type: 'p',
            text: '`app({ name })` in `crossbind.config.js` is the name the app shows: its window\'s title, its macOS menus, its Windows file description and the label under its icon on iOS and Android; without it, the app shows `general.name`. A Windows app\'s executable also carries `package.json`\'s version, which Windows takes as up to four numbers from 0 to 65535 and a prerelease part, as 1.2.3-beta.1. `app({ copyright })` is the line a macOS app\'s About panel and a Windows executable\'s details show. `app({ category })`, one of Apple\'s app categories (`developer-tools`, `games`, `puzzle-games` and the rest of `public.app-category.*`), is the one macOS shows the app under, and a Linux menu shows it under the freedesktop main category closest to it: Development for `developer-tools`, Game for any of the games, Utility for those with none of their own. `app({ window })` sizes the desktop window, and colors what the app shows behind its page:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    name: 'My App',
    window: { width: 1024, height: 768, minWidth: 640, minHeight: 480, maxWidth: 1920, maxHeight: 1080, backgroundColor: '#1e1e1e' },
}),`,
        },
        {
            type: 'p',
            text: 'The sizes are the page\'s, in whole pixels up to 16384, whatever frame the window adds around it; a display too small for the window holds it to its own size. The window opens in the middle of the screen, at 1024 × 768 without `width` and `height`, resizes unless `resizable` is false, and shrinks and grows to any size without `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, which need a window that resizes. `fullscreen: true` opens it full screen, which macOS\'s View menu leaves; on Windows and Linux the app gives no way out of it. An option the build cannot honour stops it, naming the option.',
        },
        {
            type: 'p',
            text: '`titleBar: \'hidden\'` lays a macOS app\'s page under its title bar: the title and the bar\'s background go, and its buttons stay at the window\'s top left, over the page, which draws its own toolbar there and leaves them room. The page moves the window by an element of `data-crossbind-drag`, as a window without a frame does. Windows and Linux keep their title bar; `\'visible\'`, the default, keeps it on macOS as well.',
        },
        {
            type: 'p',
            text: '`backgroundColor`, as `#rrggbb`, is what the app shows until its page paints, and behind a page without a background of its own: in the window on the desktop, and from the launch screen on iOS and Android, where the system bars\' icons turn light on a dark color and dark on a light one. Without it, each platform shows its own. A page that follows the system\'s light and dark appearance gives two, `{ light: \'#f2f2f2\', dark: \'#1e1e1e\' }`: an iOS or Android app shows the one of the appearance the system has, from its launch screen on and as the system switches, and a desktop the light one.',
        },
        {
            type: 'p',
            text: 'On the desktop the page shows an element full screen with `element.requestFullscreen()`, as in a browser: the window fills the screen until the page leaves it. On Windows and Linux a menu bar the page set stays above the element.',
        },
        {
            type: 'p',
            text: 'A macOS app opens with the app, Edit, View and Window menus every Mac app has, so ⌘C, ⌘V, ⌘Z, ⌘A, ⌘W and ⌘Q reach it, and the page may set its own ([Menus](/reference/js/app/#menus)). The host\'s extensions answer the page\'s requests, and an extension may take their roles:',
        },
        {
            type: 'ul',
            items: [
                '`alert()`, `confirm()` and `prompt()` show as the system\'s own dialogs, titled with the app\'s name, and the page waits for their answer, as in a browser; a page of an origin an extension serves gets them titled with that origin\'s label, as a project\'s name, and they close as the origin ends; `beforeunload` never asks, and the page leaves at once. A file input shows the system\'s picker. The host\'s `page-dialogs` and `page-files` show them ([The page\'s requests](/reference/extension-api/page/#the-page-s-requests)).',
                'A download the page starts, such as an `<a download>` link, asks where to save: in a save panel on macOS, in the system\'s export sheet on iOS and in its save picker on Android. On Linux it goes to the user\'s Downloads folder, and on Windows WebView2 shows its own downloads. The host\'s `page-downloads` saves them ([Downloads](/reference/extension-api/page/#downloads)).',
            ],
        },
        {
            type: 'p',
            text: 'On Android, while the keyboard shows, Back takes it down first. Otherwise Back goes to the newest listener of the page\'s `back.take()` while one holds it ([The app\'s functions](/reference/js/app/#the-app-s-functions)); with none, it goes back in the page\'s history first, and leaves the app when there is none. Once an origin an extension served has ended, the app\'s page that shows holds none of that origin\'s history, behind or ahead of it, so Back on it leaves the app ([Origins](/reference/extension-api/routes/#origins)).',
        },
        {
            type: 'p',
            text: 'An app that cannot start, for want of the WebView2 Runtime or of a file it carries, writes why to its output; a desktop app its user opened says so in a message box as well.',
        },

        { type: 'h2', id: 'windows', text: 'More windows' },
        {
            type: 'p',
            text: 'A desktop page opens more windows of the app\'s own pages with `crossbind/app`\'s `windows`, as an iPad page does where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)), as [More windows](/guide/windows/#more) shows.',
        },
        {
            type: 'p',
            text: 'A window opens in front with the page at its `path`, `/` by default, which may carry a query and a hash, and with these options beside it, its own, as `app({ window })`\'s are the first window\'s:',
        },
        {
            type: 'ul',
            items: [
                '`title`, `app({ name })` by default.',
                '`width` and `height`, 1024 × 768 by default, `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, the page\'s, in whole pixels, with `resizable` and `fullscreen`, as `app({ window })` takes them; and `backgroundColor`, `app({ window })`\'s by default.',
                '`x` and `y` together, the place of the window\'s frame from the top left of the main screen, without which it opens in the middle of the screen.',
                '`alwaysOnTop`, which keeps it above the other apps\' windows.',
                '`frame: false`, which takes its title bar and its buttons away.',
                '`titleBar: \'hidden\'`, as `app({ window })` takes it: a macOS page under the title bar, whose buttons stay. Windows and Linux keep their title bar and list it in `ignored`, and a window without a frame, which has none, refuses it.',
                '`parent`, the id of a window it stays above, and minimizes and closes with; and `modal`, which with a parent makes it a sheet of the parent\'s on macOS, and on Windows and Linux a window its parent takes no input under until it closes.',
                '`name`, of the app\'s own: a name already open brings that window to the front, and opens no other.',
            ],
        },
        {
            type: 'p',
            text: '`open()` resolves with the window\'s `id` and the options its platform went without, `ignored`, as the window opens without them all the same: a Wayland compositor places a window and keeps it among the others itself, so `x`, `y` and `alwaysOnTop` go there; a macOS sheet stays where its parent shows it; and an iPad window takes its path, its title and its name alone. A path of another origin, an option it does not know, limits `app({ window })` would refuse and a modal window without a parent reject.',
        },
        {
            type: 'p',
            text: '`windows.set()` changes the page\'s own window, or the window of an id given first, and resolves with what it went without, as `open()` does, a Wayland window\'s `center` among them. It takes `title`, the sizes and limits, `x` and `y` or `center`, which moves the window to the middle of its screen, `resizable`, `alwaysOnTop` and `fullscreen`. The others take the id of a window, or none for the page\'s own:',
        },
        {
            type: 'ul',
            items: [
                '`close()` closes a window as its user does, which an extension may keep open;',
                '`focus()` brings one to the front, restored if it was minimized; a Wayland compositor without the xdg-activation protocol, as Weston, does this for no window;',
                '`minimize()` and `toggleMaximize()` do what they say.',
            ],
        },
        {
            type: 'p',
            text: '`windows.list()` gives the open windows, the oldest first, and `windows.current()` the page\'s own, each as `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`. Every page hears of each window that opens and closes, as the events `window-opened` and `window-closed` of `{ id, name }`. The app\'s native code reaches each function by name with an extension\'s `invoke`, as `invoke("windows.open", ...)`, and names a window by its id, as its own call comes from no page\'s window.',
        },
        {
            type: 'p',
            text: 'A window without a frame moves as its page lets it: its user drags it by an element of `data-crossbind-drag`, and a double click there maximizes or restores it, as on a title bar, but for a press on what takes one, as a button, a link or a field, or within an element of `data-crossbind-drag="false"`. `windows.startDrag()` moves it from the page\'s own mousedown of the primary button, while that is down. [A window without a frame](/guide/windows/#frameless) draws one.',
        },
        {
            type: 'p',
            text: 'Every window\'s page reaches the app\'s one module and its C++ state, but holds its objects alone: another page\'s handle reaches none of them, and a page that goes, as its window closes or it reloads, frees what it held. The pages talk to each other as pages of one origin do, through `BroadcastChannel` and the `storage` event of `localStorage`. `window.open()` and a link of `target="_blank"` open no window of the app\'s: one of the app\'s own pages opens nowhere, but on Android, whose WebView loads it in the page\'s place, and one of another origin goes to `page-navigation`, as [Security](/reference/app/security/) tells.',
        },
        {
            type: 'p',
            text: 'The app quits as its last window closes, on every desktop. iOS sizes, places and closes an app\'s windows itself: an iPhone shows one window of an app, so `windows.open()` rejects there; `set()` takes the title alone; `close()` of the last window rejects, asking no extension, one of a window in the background brings it to the front as it closes, as iOS lets a window in front alone go, and the app\'s window used last takes the front from one that closes, where iOS would show the Home Screen; and `minimize()`, `toggleMaximize()` and `startDrag()` reject. From iOS 17 the page of a window in the background runs on while the app does, as a desktop window\'s hidden page does. An Android app shows its activity\'s one, and rejects every function of `windows`.',
        },

        { type: 'h2', id: 'the-icon', text: 'The icon' },
        {
            type: 'p',
            text: '`app({ icon })` names a square PNG, at best 1024 × 1024, and the build makes each platform\'s icon from it:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    icon: 'icon.png',
}),`,
        },
        {
            type: 'ul',
            items: [
                'macOS: `icon.icns` in the bundle, 16 to 1024 pixels, which the Dock and Finder show as the PNG is: a Mac icon keeps a transparent margin of its own.',
                'Windows: the executable\'s icon, 16 to 256 pixels, which Explorer, the taskbar and the window show.',
                'Linux: the window\'s icon, 512 pixels, and the menu\'s, which the Debian package installs. GNOME on Wayland shows the menu\'s for the window too.',
                'iOS: one 1024 × 1024 image, its transparent parts white, from which Xcode makes every size and whose corners iOS rounds: the App Store takes no transparent icon.',
                'Android: an adaptive icon, the whole PNG, its margin too, in the middle two thirds of a white square, which the launcher shapes.',
            ],
        },
        {
            type: 'p',
            text: 'Without `app({ icon })` an app has the system\'s default icon. A path that names no square PNG stops the build. Each size is resampled from the PNG, so a small one blurs when enlarged.',
        },

        { type: 'h2', id: 'what-the-app-holds', text: 'What the app holds' },
        {
            type: 'code',
            file: 'text',
            code: `<name>.app/Contents/
├── Info.plist                    CFBundleIdentifier dev.crossbind.<name>
├── MacOS/<name>                  the window, the webview, Hermes and the bindings
├── Frameworks/hermesvm.framework
└── Resources/
    ├── icon.icns                 the icon, with app({ icon })
    ├── host.hbc                  the embind runtime and the protocol, as Hermes bytecode
    ├── page/                     what Vite built, served at crossbind://app/
    ├── data/                     the packages' data (CROSSBIND_DATA_PATH)
    ├── files/                    what app({ files }) lists, each in its place in the project
    └── ext/<name>/               what each extension's app.files lists, each in its place in the extension

<name>-linux-<arch>/
├── <name>                        the window, the webview, Hermes and the bindings, in one executable
└── resources/                    host.hbc, page/, data/, files/ and ext/, as on macOS, and icon.png with app({ icon })

<name>-win32-<arch>/              as on Linux, with <name>.exe, which carries the icon

<name>-ios/                       an Xcode project, written anew on every build
├── <name>.xcodeproj
├── main.m                        calls the app, which comes prebuilt
├── Info.plist
├── Assets.xcassets/              the icon, with app({ icon })
├── lib/iphoneos/, lib/iphonesimulator/
│                                 the host and the archives it links, for each SDK
├── Frameworks/hermesvm.xcframework
└── app/                          host.hbc, page/, data/, files/ and ext/, copied into the app's bundle

<name>-android/                   a Gradle project, written anew on every build
├── settings.gradle, build.gradle, gradlew and gradle/
│                                 the Android Gradle plugin and Gradle 9.8.1's wrapper
└── app/
    ├── build.gradle              the app's id, version and ABIs, and Hermes and androidx.webkit from Maven
    └── src/main/
        ├── AndroidManifest.xml
        ├── java/dev/crossbind/app/CrossbindActivity.java
        │                         the WebView, its message port and navigation rule
        ├── jniLibs/<abi>/        the host, JSI, the NDK's libc++ and the packages' shared libraries
        ├── res/mipmap-*/         the icon, with app({ icon })
        └── assets/app/           host.hbc, page/, data/, files/ and ext/, copied out to its files at first start

<name>-android.apk                the release APK Gradle makes of it, and <name>-android.aab with an upload key`,
        },
        {
            type: 'p',
            text: 'A Linux app links Hermes into its executable and runs on the system\'s WebKitGTK; a Windows app links it in too and runs on the system\'s WebView2. An Android release APK carries the libraries of both ABIs, of which Google Play delivers one, and a Java side that R8, off by default, would shrink. What a sample app weighs on each platform is on [Performance and size](/guide/performance/#size).',
        },
    ],
};
