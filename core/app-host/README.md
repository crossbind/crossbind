# @crossbind/core-app-host
**crossbind app host**  
Runs the crossbind embind runtime in Hermes inside a desktop app whose page is the system webview, so the bindings
that serve WebAssembly on the web run natively in an app, behind the same page code.

<a href="https://www.npmjs.com/package/@crossbind/core-app-host">
    <img alt="NPM version" src="https://img.shields.io/npm/v/@crossbind/core-app-host/beta?style=for-the-badge" />
</a>
<a href="https://github.com/crossbind/crossbind/blob/main/LICENSE">
    <img alt="License" src="https://img.shields.io/github/license/crossbind/crossbind?style=for-the-badge" />
</a>

## Use

Add it next to `crossbind`, with `crossbind()` among the Vite config's plugins, and mark the project as an app in `crossbind.config.js`
(`target: { runtimeEnv: 'app' }`):

```bash
pnpm add -D crossbind@beta @crossbind/core-app-host@beta
pnpm crossbind app dev                   # the app on the dev server
pnpm crossbind app build                 # dist/<name>.app on macOS, dist/<name>-linux-<arch>/ on Linux
pnpm crossbind app build -p linux        # dist/<name>-linux-x64/ and -arm64/, on a Mac as well
pnpm crossbind app build -p windows      # dist/<name>-win32-x64/ and -arm64/, on a Mac or Linux as well
pnpm crossbind app build -p ios          # dist/<name>-ios/, an Xcode project
pnpm crossbind app build -p android      # dist/<name>-android.apk, and its Gradle project
```

crossbind resolves this package from your project; you never import it yourself. See the
[app reference](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) for the page's contract, security
defaults and current limits (macOS, Linux, Windows, iOS and Android for now).

## Contents

- `cpp/` — the host's CMake project: Hermes on a thread of its own, the page's messages and `crossbind://` requests
  (`src/host_core.cpp`), what every app does around its webview (`src/app.cpp`), and the window, channels and
  navigation rule of macOS (`src/darwin/`), iOS (`src/ios/` with the WKWebView channels of `src/darwin/`, built as a
  static library for the app's Xcode project), Linux (`src/linux/`, WebKitGTK) and Windows (`src/windows/`, WebView2).
  An Android host (`src/android/jni.cpp`) is a shared library behind JNI.
- `android/` — the Gradle project an Android app is written into: its one activity (`CrossbindActivity.java`, the
  WebView, its message port and navigation rule), the `Extension.java` an extension's Java implements, which the
  activity calls for its native code, the manifest, and Gradle 9.8.1's wrapper (Apache-2.0), as `gradle wrapper`
  writes it; `gradle-wrapper.jar` matches the sha256 Gradle publishes for the release.
- `js/host.js` — what runs in Hermes: the embind runtime and the side of the protocol that answers the page.
- `js/page.js` — what the page loads as `crossbind.js`: `initNative()` over the page's channel, `js/channel.js`: the
  webview's messages, or on Android its message port, the calls of `crossbind/app`, and a request left waiting for what
  the host pushes: the events of the app's C++ and the calls of the functions the page passed.
- `js/served-page.js` — `crossbind/app` for the page of an origin an extension serves, over the same channel, which an
  app's build puts beside the host's bytecode and the host answers at `/__crossbind/app.js`.
- `js/app.js`, `app.d.ts` — `crossbind/app` as a page imports it and its types: `crossbind/app/core`'s functions, with what
  each of crossbind's own extensions gives the page in its `page.js`. Beside `package.json`'s dependencies, they alone name
  those extensions; an app's bundler plugin routes `crossbind/app` here.
- `cpp/include/crossbind/app.h` — the host's functions for an app's own code: the app's folders, quitting and opening
  anew, and events for the page.
  `src/app_api.cpp` answers them and adds the page's `crossbind/app` functions to the registry of
  `cpp/include/crossbind/extension.h` (`src/extension.cpp`), which answers the page's calls with JSON values; each
  platform's `app_api` does the work, and a macOS app's `menu` the menus it starts with;
  `src/reopen.cpp` opens the app anew after `app.relaunch()` and an update; `src/launch.cpp` reads a desktop app's
  launch, whose links, as every link the system opens an app with, `src/app_api.cpp` hands to the owner of their scheme.
- The repository's `extensions/` — the host's own extensions, each a package this one has as its dependency, all through
  `<crossbind/app.h>` and `<crossbind/extension.h>` alone. Every app has `dialog/`, which shows the file and message
  dialogs on each platform; `menu/`, which shows the page's menus, a desktop app's tray icon and the system's
  notifications, a Linux app's tray and notifications over D-Bus and a Windows app's notifications as balloons of its
  tray's icon; `page-dialogs/`, which shows the page's `alert()`, `confirm()` and `prompt()` as the system's dialogs,
  `page-permissions/`, which answers what the page asks to use from `app.permissions`, and `page-files/`, which shows
  the picker of a macOS or Android page's file input, each of which `src/page_requests.h` hands its requests; and
  `shell/`, which opens addresses and files outside the app, shows files in the file manager and moves them to the
  trash, where the page may reach them. Every desktop app has `power/`, which tells the page when the
  system goes to sleep and wakes: through NSWorkspace on macOS, logind on Linux and the window's messages on Windows,
  from the time the window opens. An app that lists `app.urlSchemes`, or a phone's `app.links`, has `links/`, which
  holds their links for the page as the event `open-url`, and one that opens files has `files/`, which holds those no
  extension owns as the event `open-files`. A desktop app that `app.singleInstance` keeps to one instance
  alone has `instance/`, which hands a later launch to the instance that runs: through a lock and a socket on macOS and
  Linux (`posix.cpp`), a mutex and a message window on Windows (`windows.cpp`). A desktop app with `app.updater` alone
  has `updater/`, which checks and installs its updates, each platform's file downloading them. A macOS app whose `app.permissions` lists the location has
  `page-location/`, which answers the page's `navigator.geolocation` from CoreLocation, as WKWebView gives a macOS page
  none, once `page-permissions` allows it. Every app has `page-navigation/`, which takes the page's navigations beyond
  the app's origins, and `page-downloads/`, which saves its downloads, and every desktop app `page-drops/`, which hands
  the page the files its user drops on it. Every app has `page-feel/`, which has the page behave as an app's own view.
  An Android app has `back/`, which holds Back for a page that takes it with `back.take()`, by a callback of its own on
  the activity's dispatcher over the host's, and leaves Back to the host while none holds it. An
  Apple app that lists `app.activityTypes` has `activities/`, which holds
  their user activities for the page as the event `user-activity` and makes the page's one current, and a phone's that
  lists `app.shortcutItems` has `shortcuts/`, which holds the taps of their quick actions as the event `shortcut-item`.
- `third_party/webview/` — webview/webview (MIT), vendored at a pinned commit; provenance and the local patches are in
  its README.
- `third_party/jsi/` — JSI's `jsi.cpp` (MIT) from the Hermes release the host links, and on Android its headers.
- `third_party/webview2/` — the license of the WebView2 SDK (BSD-3-Clause), whose headers crossbind's windows image
  carries for a Windows host.

Hermes itself (MIT) is React Native's published build: on macOS and iOS downloaded once into `~/.crossbind/cache/hermes/`
and checked against the sha256 crossbind pins, and on Android carried by crossbind's android-app image. Linux and
Windows have no published build, so crossbind's linux and windows images carry the same release built from its pinned
source.

## License

MIT
