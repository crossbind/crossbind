import extensionsCatalog from '../../../generated/extensions-catalog.js';
import { CREATE_COMMAND, EXTENSIONS_URL, REPO_URL } from '../../data.js';
import { fill } from '../../i18n/index.js';
import { RELEASE } from '../../release.js';

const suffix = RELEASE.distTagSuffix;
const NPM_KEYWORD_SEARCH = 'https://www.npmjs.com/search?q=keywords%3Acrossbind-extension';

// crossbind's own extensions npm serves on the site's channel, as scripts/site/build-extensions-catalog.mjs finds them,
// and where the others are.
export const extensionBlocks = (extensions) => {
    const published = extensions.filter((extension) => extension.version);
    return [
        { type: 'h2', id: 'extensions', text: 'Extensions' },
        {
            type: 'p',
            text: "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.",
        },
        ...(published.length > 0
            ? [{ type: 'ul', items: published.map(({ name, summary }) => fill('[{name}](https://www.npmjs.com/package/{name}): {summary}', { name, summary }, ['summary'])) }]
            : []),
        {
            type: 'p',
            text: fill("Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.", { search: NPM_KEYWORD_SEARCH, create: CREATE_COMMAND, catalog: EXTENSIONS_URL }),
        },
    ];
};

export default {
    slug: 'apps',
    title: 'Apps',
    // The page's name in its sidebar group.
    label: 'Overview',
    description: 'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.',
    lede: 'crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app\'s own process, with no Node.js and no browser engine of its own.',
    blocks: [
        { type: 'h2', id: 'setup', text: 'Setup' },
        { type: 'p', text: 'Start from the template:' },
        { type: 'code', file: 'shell', code: `${CREATE_COMMAND} my-app Desktop App` },
        { type: 'p', text: 'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:' },
        {
            type: 'code',
            file: 'shell',
            code: `npm install -D crossbind${suffix} @crossbind/extension-app${suffix}`,
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';

export default {
    name: 'my-app',
    extensions: [app()],
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
};`,
        },
        {
            type: 'p',
            text: "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.",
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { initNative, Native } from './native/native.h';

await initNative();
document.querySelector('#result').textContent = await Native.sample();`,
        },
        {
            type: 'p',
            text: 'Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app\'s process while the page holds its handle, and an error keeps its own fields, such as `code`.',
        },

        { type: 'h2', id: 'develop', text: 'Develop and build' },
        {
            type: 'entries',
            items: [
                {
                    name: '`crossbind app dev`',
                    text: "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.",
                },
                { name: '`crossbind build`', text: 'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.' },
                { name: '`crossbind build -p linux`', text: 'The Linux app for x64 and arm64, from a Mac too.' },
                { name: '`crossbind build -p windows`', text: 'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.' },
                { name: '`crossbind app dev -p ios`', text: 'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.' },
                {
                    name: '`crossbind app dev -p ios -a device`',
                    text: "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.",
                },
                { name: '`crossbind build -p ios`', text: "Writes the app's Xcode project, `release/<name>-ios/`." },
                { name: '`crossbind app dev -p android`', text: 'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.' },
                { name: '`crossbind build -p android`', text: "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key." },
                { name: '`crossbind build -p android -o android-tv`', text: "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions." },
                { name: '`crossbind app open`', text: "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal." },
            ],
        },
        {
            type: 'p',
            text: 'The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode\'s command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind\'s Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.',
        },
        {
            type: 'p',
            text: 'An Android app reaches the device through this machine\'s `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio\'s. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.',
        },

        {
            type: 'p',
            text: "To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.",
        },

        { type: 'h2', id: 'functions', text: 'What the app does for the page' },
        {
            type: 'p',
            text: 'The page imports the app\'s own functions from `@crossbind/extension-app/page`, and the app\'s C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { app, dialog } from '@crossbind/extension-app/page';

const file = await dialog.save({ defaultName: 'report.csv' });
if (file) await Native.exportReport(file);
const { data, cache, logs } = await app.paths();`,
        },
        {
            type: 'ul',
            items: [
                '**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app\'s own data, cache and log folders.',
                '**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system\'s version, as the page starts.',
                '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.',
                '**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app\'s C++ emits.',
                '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.',
                '**Devices:** the camera, the microphone and the location reach the page through the web\'s own APIs, once `app({ permissions })` gives the reason for each.',
            ],
        },
        { type: 'p', text: `The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.` },
        ...extensionBlocks(extensionsCatalog.extensions),

        { type: 'h2', id: 'config', text: 'Configuration' },
        { type: 'p', text: 'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';

export default {
    name: 'my-app',
    extensions: [
        app({
            name: 'My App',
            id: 'com.example.myapp',
            icon: 'icon.png',
            window: { width: 1024, height: 768, minWidth: 640, minHeight: 480 },
        }),
    ],
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
};`,
        },
        {
            type: 'entries',
            items: [
                { name: '`name`', text: "The name the app shows: its window's title, its menus, the label under its icon.", default: '`name`' },
                { name: '`id`', text: 'The bundle id on Apple platforms, the application id on Android.', default: '`dev.crossbind.<name>`' },
                { name: '`icon`', text: "A square PNG, best at 1024 × 1024, made into each platform's icon." },
                {
                    name: '`window`',
                    text: "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.",
                },
                { name: '`category`, `copyright`', text: 'The category macOS and Linux menus list the app under, and the line its About panel shows.' },
                { name: '`urlSchemes`', text: 'The schemes whose links open the app.' },
                { name: '`permissions`', text: 'The reason the app gives for the camera, the microphone and the location.' },
                { name: '`team`', text: 'The Apple team that signs an iOS app.' },
            ],
        },
        {
            type: 'p',
            text: "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.",
        },

        { type: 'h2', id: 'distribute', text: 'Distribute' },
        {
            type: 'p',
            text: '`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store\'s testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app\'s installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:',
        },
        {
            type: 'ul',
            items: [
                '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.',
                '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.',
                '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.',
                '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.',
                "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.",
                '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.',
            ],
        },
        {
            type: 'p',
            text: 'Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind\'s.',
        },

        { type: 'h2', id: 'size', text: 'Size' },
        {
            type: 'p',
            text: 'No browser engine ships inside, so an app stays small: see [the sample app\'s sizes](/guide/performance/#size).',
        },

        { type: 'h2', id: 'limits', text: 'Limits' },
        {
            type: 'ul',
            items: [
                '**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js\'s static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js\'s dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site\'s origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app\'s functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).',
                '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.',
                '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.',
                `**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.`,
            ],
        },
        {
            type: 'p',
            text: `[examples/desktop-app](${REPO_URL}/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.`,
        },
    ],
};
