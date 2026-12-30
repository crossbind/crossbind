# crossbind

<!-- release-notes:start -->
<!-- Generated from releases/crossbind/<version>.md by scripts/release/render-changelog.mjs. Edit the note, then run `pnpm changelog`. -->

## 2.0.0-beta.96

An app from a store can take a new page from your own server, without a new version in the store. Godot games show your edits while they run, and a Quest app can enter VR from its window.

### Highlights

- An app from the App Store, Google Play or another store can now take a new page from your own server, without a new version in the store. `crossbind updater build` makes and signs the update, and `crossbind updater upload` puts it into a Cloudflare R2 bucket. If the new page does not work, the app goes back to the one before. [The guide](https://crossbind.dev/guide/updates/#page-updates) has the steps.
- `crossbind godot dev -p android` keeps a Godot game open on an Android device and shows each edit as you save it. Scripts, materials, shaders and textures change while the game goes on. After an edit in the C++ the game opens again, without another install.
- `quest({ hybrid: true })` with `openxr()` builds one Android app that opens in a window on Quest and [enters VR from a button](https://crossbind.dev/guide/virtual-reality/#hybrid).
- `XR.start({ layers })` shows up to four still panels in VR, with text in any script.
- Extension contract 14 lets an extension show another page in place of the app's own. Extensions written for contract 13 still build.

### Breaking changes

None.

### Migration notes

- To take this release in an existing project, run `npm update` or `pnpm update`.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.
- If your project pins exact versions, update `crossbind` and its `@crossbind/*` packages together. Extensions such as `app()` and `updater()` now use contract 14, which an older crossbind does not take.

### Fixes

- In a Windows app, `fetch()` now fails when the server cuts its answer short. Before, the app got a part of the file as if it were all of it.
- A Windows app that opened behind another window now hears that it came to the front, so `onActive` and the page's `active` event run.
- With `godot({ buildProfile })`, an edit in a game's C++ no longer compiles all of godot-cpp again.
- In a native VR app, `startSimulation()` now follows the headset's frames.
- A Node.js addon no longer keeps a small block of memory for each array buffer it hands to JavaScript. The ready-made Node.js packages get this fix in a later release.
- `crossbind key create` now names the command that prints a key for your backup, `crossbind key export`.
- An upload to the Meta Horizon Store now holds arm64 code alone, which makes it smaller.

### Known limitations

- Entering VR from a window and `crossbind godot dev` have run on Android emulators, but not on a real headset yet. Page updates have run on a real iPhone, but not on a real Android phone or in an app from a desktop store.
- `@crossbind/extension-meta-horizon-store` has sent one app and its updates so far, from a Mac. An upload from Windows or Linux has not been tried.
- In a WebAssembly build without threads that is linked with `-sJSPI`, a third call that waits for the same Rust `RwLock`, `Once`, `OnceLock` or `LazyLock` ends the module.
- In single-threaded WebAssembly, GDAL keeps a file it reads through `/vsicurl_streaming/` in memory as a whole.
- In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.
- A project with the `godot` output and PROJ or GDAL still stops when one build is for both macOS and Linux.

## 2.0.0-beta.95

A new package sends a Quest app to the Meta Horizon Store, to private testers first and then to Meta's review.

### Highlights

- `@crossbind/extension-meta-horizon-store` sends an Android app for Quest to the Meta Horizon Store. `crossbind upload meta-horizon-store` puts it on a private testing channel, and `crossbind release meta-horizon-store` copies the tested build to the store's own channel, with no new build.
- [The guide](https://crossbind.dev/guide/meta-horizon-store/) goes from your organization's verification to Meta's review, and `crossbind store meta-horizon-store` lists what is left to do for your app.

### Breaking changes

None.

### Migration notes

- To take the fixes in an existing project, run `npm update` or `pnpm update`.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.

### Fixes

- When `.crossbind` was deleted, a desktop build cannot replace the app it built before. The error now says so, and that you can move or delete the old app and build again.

### Known limitations

- `@crossbind/extension-meta-horizon-store` has sent one new app so far, from a Mac. An app's update, and an upload from Windows or Linux, have not been tried.
- In a WebAssembly build without threads that is linked with `-sJSPI`, a third call that waits for the same Rust `RwLock`, `Once`, `OnceLock` or `LazyLock` ends the module.
- In single-threaded WebAssembly, GDAL keeps a file it reads through `/vsicurl_streaming/` in memory as a whole.
- In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.
- A project with the `godot` output and PROJ or GDAL still stops when one build is for both macOS and Linux.

## 2.0.0-beta.94

C++ linked with -sJSPI can now wait in any call, without the _JSPI suffix. New packages bring crossbind to VR headsets, game engines, TVs, watches, serverless functions, browser extensions and the Snap Store.

### Highlights

- C++ linked with `-sJSPI` can now wait in any function, method, constructor or `delete()`, without the `_JSPI` suffix. Independent calls no longer wait for each other: GDAL reads six remote rasters in 0.5 s together, where one after another takes 2.5 s.
- `fs.opfs` now works in builds without threads that are linked with `-sJSPI`, so files persist in a page without COOP and COEP headers.
- `@crossbind/extension-xr` draws VR scenes in the browser, from JavaScript or React. `@crossbind/extension-openxr` builds them as native Android and Windows apps, and exports Godot games for Quest, Pico, Android XR and SteamVR. `@crossbind/extension-quest` opens an ordinary Android app in a window on Quest.
- Godot projects can now be exported for Windows, Linux, Android and iOS too, and as an app bundle for Google Play. `crossbind godot open -p android` opens the last build on a device, and `crossbind openxr simulator` opens a project on a Mac without a headset.
- New packages for games: Unity, Unreal Engine, Defold, Cocos Creator and Steam Deck.
- New packages for devices: Vision Pro, Apple TV, Apple Watch, Android TV, Wear OS, Samsung and LG TVs, HarmonyOS, Raspberry Pi and FreeBSD.
- New packages for servers and tools: AWS Lambda, Vercel, Fastly, QuickJS, VS Code, Figma, Obsidian, Photoshop, and extensions for Chrome, Firefox and Safari.
- `@crossbind/extension-snap` packs a Linux app as a snap, and `@crossbind/extension-snap-store` sends it to the Snap Store.
- `app({ languages: ['en', 'tr'] })` lists an app's languages for the system. The page reads and changes the language with `language` from `@crossbind/extension-app/page`, and a permission's reason can have a text for each language.
- `crossbind app open -p ios -a device` opens the last build on a connected iPhone or iPad. `crossbind app preview --web` shows an app with simulated iOS, Android, macOS, Windows and Linux controls in the browser.

### Breaking changes

- In a module linked with `-sJSPI`, every call now returns a promise in Node.js, on the edge and with `useWorker: false` too, as it does in a worker. `dts: 'sync'` beside `-sJSPI` fails the build.
- `CROSSBIND_REMOTE_URL` accepts `http://` only for `localhost`, `127.0.0.1` and `[::1]`. Any other server needs HTTPS.
- A remote or cloud build no longer sends private keys, signing files and other files named as credentials, such as `.pem` and `.key`.
- A new React Native CLI project no longer signs its Android release with a debug key. Existing projects stay as they are.

### Migration notes

- To take this release in an existing project, run `npm update` or `pnpm update`. The first build then downloads the toolchain images 1.0.28 and prepares Conan packages again.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.
- With `-sJSPI`, write `await` before each call, `new` and `delete()`. TypeScript finds the places, but plain JavaScript does not: `if (m.isValid())` without `await` is always true. Functions named `…_JSPI` keep working.
- If a remote build reads a public certificate, give the file a name that ends in `.crt`.
- In a new React Native CLI project, `npx react-native run-android --mode deviceTest` tries the build on a device until you add a release key.

### Fixes

- A call whose C++ throws to JavaScript no longer keeps its stack and its arguments. Before, some thousand failing calls could break a module's error messages.
- With `-sJSPI`, an object is no longer freed while one of its calls waits, and a callback that awaits C++ no longer locks up the call that waits for it.
- A constructor that takes a `std::function` or a `std::shared_ptr` to a const type now gets a binding that compiles.
- Debug builds with Conan packages such as `joltphysics` and `fmt` now link. `assert()` is off in them.
- The React Native and Node.js bindings check the bounds of a typed array before they read or copy it.
- In a React Native app on Android, classes and functions from a Rust library package are no longer undefined.
- `crossbind app open -p android --file` opens an APK that was copied out of its build's folder.
- iOS crash reports now show the lines of an app's native extensions.
- iOS no longer logs a warning about a missing `remote-notification` background mode in an app without push.
- On macOS 15, crossbind finds the teams of the accounts signed in to Xcode.
- With `@crossbind/extension-native-ui` on Android, texts in a right-to-left sheet start at the right side, and long tab titles are no longer cut off.
- `crossbind release google-play` releases a build from a track such as `wear:qa` to the production track of the same device type, not to the one for phones.
- A build with a version of Emscripten that crossbind does not know now stops and says so, instead of writing a loader with known faults.

### Known limitations

- Many of the new packages have not run on their final target yet: no headset other than Quest 3, no physical TV, watch, HarmonyOS device, Raspberry Pi or Steam Deck, no Unity, Unreal or Cocos editor, no Photoshop, Figma, Obsidian or Safari, and no live Lambda, Vercel or Fastly account. Test on yours before you ship.
- In a WebAssembly build without threads that is linked with `-sJSPI`, a third call that waits for the same Rust `RwLock`, `Once`, `OnceLock` or `LazyLock` ends the module.
- In single-threaded WebAssembly, GDAL keeps a file it reads through `/vsicurl_streaming/` in memory as a whole.
- In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.
- A project with the `godot` output and PROJ or GDAL still stops when one build is for both macOS and Linux.

## 2.0.0-beta.93

GDAL and WebP now work without threads, in WASI and in single-threaded WebAssembly. share() waits until its sheet has closed.

### Highlights

- GDAL and WebP now work where no thread can start, in WASI and in single-threaded WebAssembly. Before, `ogr2ogr` on some GeoPackage files, `gdalwarp -multi`, a cumulative viewshed, Zarr over the network, `/vsicurl_streaming/` and `cwebp -mt` failed or never finished there.
- `share()` of `@crossbind/extension-share` now resolves once its sheet has closed, so a page knows when the user is done. On Android, the app the user picks may open over yours. The call then resolves when they come back.
- Google Play no longer hides an app with `app({ permissions })` from devices that have no camera, microphone or location hardware.
- On iOS, a page with `viewport-fit=cover` fills the screen from the start. On versions before iOS 26.4, it used to stay as short as the safe area until the phone was turned.
- The ready-made Node addons, such as `@crossbind/extension-gdal-standalone-napi`, are smaller. On a Mac with Apple silicon, they shrank by 28 to 52%, and GDAL's went from 72.4 MB to 51.8 MB.

### Breaking changes

None.

### Migration notes

- To take the fixes in an existing project, run `npm update` or `pnpm update`.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.
- `share()` used to resolve as its sheet began to open. Code after `await share()` now runs later, once the sheet has closed. On iOS, the call fails after 5 seconds if the system opens no sheet, for example while another one is closing.
- You can remove `OGR2OGR_USE_ARROW_API=NO`, which GeoPackage files needed in single-threaded WebAssembly.

### Fixes

- An app with native code builds again after you change its name.
- On Android, the page no longer restarts when the user changes the system's font size. Its text takes the new size.
- On Android 13 and 14, the status bar and the navigation bar show the app's own background, not a color of the phone's theme.
- With `@crossbind/extension-native-ui`, the buttons of a sheet on Android no longer touch each other, and the first one stands out.
- When a file does not fit in the browser's storage, `autoMountFiles()` no longer leaves a half-written copy of it there.
- `crossbind release app-store` can release the iOS version while the macOS version is in review, and the other way round. The name, the categories and the other details the two share must be unchanged.
- `crossbind store microsoft-store` shows its steps in a project that does not have the app's identity yet.
- An empty setting in `~/.crossbind/config.json` counts as not set. An upload to Google Play used to stop at an empty key there.
- In a Vite project, the QR code of `crossbind app preview` stays on the screen.

### Known limitations

- In single-threaded WebAssembly, GDAL keeps a file it reads through `/vsicurl_streaming/` in memory as a whole.
- In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.
- A project with the `godot` output and PROJ or GDAL still stops when one build is for both macOS and Linux.

## 2.0.0-beta.92

Node addons come out much smaller. An app can share files, and create-crossbind asks for the app's id.

### Highlights

- The Node addons you build for release are much smaller. crossbind's own test addon shrank by 50 to 67% on its eight
  targets. An addon with GDAL went from 73.7 MB to 51.8 MB on macOS, and from 89.5 MB to 66.7 MB on Linux. The
  ready-made addons, such as `@crossbind/extension-gdal-standalone-napi`, are not part of this release.
- With `@crossbind/extension-share`, an app can share files: `share()` takes `files`, paths in the app's data and cache
  folders, with or without a text.
- With `@crossbind/extension-native-ui`, a row of `sheet.present()` and `list.open()` can have a `subtitle`. The filter
  of a sheet looks in it too.
- `create-crossbind` asks for the app's id when you pick an app's template from its menus, and suggests one made from
  your user name and the project's name. When the command line already names the template, it takes the suggestion and
  shows it.

### Breaking changes

None.

### Migration notes

- To take the fixes in an existing project, run `npm update` or `pnpm update`.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and
  `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.
- An app made with an earlier `create-crossbind` has an id that starts with `dev.crossbind`. Choose your own before you
  publish the app: the id cannot change once the app is in a store.
- A crash inside a release addon no longer shows the names of its native functions. A debug build still shows them.

### Fixes

- The build of a Node addon or an executable no longer stops after an update with pnpm or a new name for the project's
  folder. Before, you had to delete `.crossbind`.
- `crossbind build -p macos,linux` no longer stops with `duplicate output` for a Node addon or an executable that uses
  PROJ or GDAL.
- Ctrl+C in `crossbind app open` closes the app on Android too.
- `npm run lint` passes in a new React Vite or Expo project.
- `@crossbind/extension-gdal-wasm` holds the license texts of its giflib and libpng copies again. The beta.91 package
  went out without them.

### Known limitations

- In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.
- A project with the `godot` output and PROJ or GDAL still stops when one build is for both macOS and Linux.

## 2.0.0-beta.91

GDAL builds for iOS again and reads remote files on WebAssembly and WASI. Rebuilds are faster, and native-ui adds system tabs and page stacks.

### Highlights

- GDAL builds for iOS again. The beta.89 package for iOS came without its library, so every iOS build with GDAL stopped.
- GDAL reads remote files on WebAssembly and WASI again, with `/vsicurl/`, `/vsis3/` and its other network file systems.
  Since beta.89, such a read stopped with an error or never finished.
- Rebuilds are faster. After a C++ edit, a build in a toolchain container skips CMake's configure step unless one of its
  inputs has changed. A bundler uses the module that `crossbind build` has just linked instead of linking it again. In a
  small WebAssembly project on a Mac, the rebuild went from 7.7 s to 5.4 s, and the Vite build after it from 2.7 s to
  0.3 s.
- The browser loader of a release build is minified. In the same project it went from 145 KB to 65 KB.
- With `@crossbind/extension-native-ui`, a phone app can show the system's tabs without a top bar, and its page can end
  above the keyboard on iOS. `screenStack()` opens one page over another, and iOS's swipe or Android's Back closes it.
  The [reference](https://crossbind.dev/reference/js/native-ui/#mobile) has an example of each.

### Breaking changes

None.

### Migration notes

- To take the fixes in an existing project, run `npm update` or `pnpm update`.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and
  `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.

### Fixes

- A build no longer stops with `duplicate output` when two of its targets use the same library's data files. This
  happened with WebAssembly built with and without threads, and with a Node addon built for both Mac architectures.
- A WebAssembly project that leaves out a library with `without` builds again. A call into that library stops at run
  time with an error that names the function. To stop the build instead, add `-sERROR_ON_UNDEFINED_SYMBOLS=1` to
  `linkFlags`.
- An iOS app with `@crossbind/extension-native-ui` turns with the device. Before, part of the screen stayed black.
- On iOS, the extension's tab bar sits at the bottom of the screen, where the system's own does.

### Known limitations

In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.

## 2.0.0-beta.90

Fixes the desktop app, mobile services and Expo templates. Each bundler build now uses the libraries made for its own platform.

### Highlights

- Each bundler build now uses the libraries made for its own platform. Before, it used those of the project's first
  platform, so the web builds of the desktop app and Expo templates stopped at `'Matrix.h' file not found`.
- If you maintain an extension for a bundler, its
  [integration](https://crossbind.dev/reference/extension-api/languages/#integrations) can list in `platforms` the other
  platforms the tool bundles for in the same process, as Metro does for iOS and Android.

### Breaking changes

None.

### Migration notes

- To take the fixes in an existing project, run `npm update` or `pnpm update`.
- pnpm 11 and 12 skip a release that is less than a day old. To take this one sooner, list `crossbind` and
  `'@crossbind/*'` under `minimumReleaseAgeExclude` in the project's `pnpm-workspace.yaml`.
- In an Expo project made with beta.89, also run `npx expo install --fix`. It moves React Native to the version your
  Expo needs.
- If your Expo app also runs on the web and changes how a library is built, Metro now builds that library for the web
  once as it starts.
- A mobile services project made with beta.89 stops pnpm 11 and 12 at two install scripts. Decline them in its
  `pnpm-workspace.yaml`:

```yaml
allowBuilds:
    browser-tabs-lock: false
    core-js: false
```

### Fixes

- New mobile services projects now install with pnpm 11 and 12.
- iOS Simulator builds with Xcode 27 no longer stop at a Swift package with C or Objective-C code.
- New Expo projects build for Android again. They take their React Native version from the newest Expo template of their
  SDK.
- Android release builds with the Firestore, Intercom, PostHog or Stripe extension no longer stop at Gradle's checksum
  verification on a machine that has not built them before.
- A project whose `extensions` is a function now loads when its platforms have different outputs.

### Known limitations

In an Expo app with a Conan package, `expo export -p android` stops until you have built the app for Android once.

## 2.0.0-beta.89

Build native forms with JavaScript and try mobile services on iOS and Android. Extensions now require contract 13.

### Highlights

- Add `nativeUI()` alongside `app()` to open a native form from your page. The mobile services example shows how to
  integrate sign-in and in-app purchases.
- The prebuilt libraries include curl 8.24.0, libjpeg-turbo 3.2.2, PROJ 9.9.1 and SQLite 3.55.0. Builds use toolchain
  images 1.0.27.

### Breaking changes

The build rejects extensions that only support earlier contracts. The `crossbind/app` and `crossbind/app/core` entry
points are gone.

### Migration notes

- Upgrade `crossbind` and its extensions together. In `crossbind.config.js`, import each extension from its package
  root. In your page, import app functions from `@crossbind/extension-app/page`.
- If you maintain an extension, update its [descriptor](https://crossbind.dev/reference/extension-api/descriptor/) for
  `contract: 13` and set `root` to the absolute path of its directory.

### Fixes

License reports now find the upstream license text when a library has a separate source directory for each target.

### Known limitations

The SQLite shell on WASI cannot run `-runtests` because it cannot start child processes.

## 2.0.0-beta.88

C and C++ headers bind through @crossbind/extension-cpp and the app host is @crossbind/extension-app, each listed in extensions; every library package takes the extension- prefix; toolchain images 1.0.26.

### Highlights

- C and C++ headers bind through `cpp()`, from the new `@crossbind/extension-cpp`, a language a project lists as it
  lists Rust. A project with headers of its own lists it with where they are, `cpp({ paths: { header: ['include'] } })`.
  A library that ships headers brings it, with what SWIG needs to read them, for its own headers alone, so a project
  that imports only its libraries' headers adds nothing. Compiling C and C++ stays crossbind's.
- The app host is an extension, `app()` from `@crossbind/extension-app`, in the place of `@crossbind/core-app-host`.
  An app lists it in `extensions`, and its settings are the call's options, as
  `app({ name: 'My App', id: 'com.example.myapp' })`. `crossbind add @crossbind/extension-app@beta` installs it and
  lists `app()`. The page imports `crossbind/app` as before.
- Every package of a library takes the prefix of crossbind's other extensions: `@crossbind/port-gdal` is
  `@crossbind/extension-gdal`, with its platform packages, from `@crossbind/extension-gdal-wasm` to
  `@crossbind/extension-gdal-win32`, its standalone ones, `-standalone-napi` with an addon per platform and
  `-standalone-wasi`, and its iOS pod, `crossbind-extension-gdal`. `crossbind add` lists a library as `gdal()`, where
  it listed `portGdal()`, and the npm keyword of the libraries is `crossbind-library`.
- Extension contract 12 adds what a language whose files bind through a bridge gives, as cpp does, and the `host`
  role, which the app host takes. crossbind takes 11 and 12, and an extension written for 11 builds as it did.
- crossbind.dev/extensions/ lists the extensions others publish beside crossbind's own: those npm finds by the keyword
  `crossbind-extension` whose latest version takes `crossbind` as a peer dependency. `crossbind.category` in the
  package's `package.json` names the heading it goes under.
- On a Windows host, a build in a toolchain container writes each object inside the container and then copies it to
  the project, where the compiler wrote it over the file share Docker Desktop serves the project on. From a cold
  cache, web-react-vite's dev start went from 88 s to 42 s, and on a Mac from 7.2 s to 5.6 s.
- The toolchain images are 1.0.26, which a build pulls the first time: they no longer carry npm, which crossbind never
  runs in them, and are built on Debian's OpenSSL 3.5.10 with Node 26.14.0.

### Breaking changes

- A C or C++ setting at the top of `crossbind.config.js` stops the build, naming `cpp({ … })`: `paths.header`,
  `paths.module`, `ext.header`, `ext.module`, `types`, and `export`'s `bindings.headers`, `publicHeaders`,
  `headerPrelude`, `ignoredDeclarations`, `swigPreamble` and `swigInlineIncludes`. So does a header a project imports
  when it lists no cpp and none of its libraries brings it. `paths.bridge` is no longer read: a header's bridge is
  written in the build folder.
- Two languages that take one file ending stop the build, `.h` included.
- An `app` key in `crossbind.config.js` stops the build, naming `app({ … })`, and an app that lists no host stops,
  naming `crossbind add @crossbind/extension-app`.
- beta.87 is the last release of `@crossbind/core-app-host` and of every `@crossbind/port-*` package.

### Migration notes

```js
// before
import gdal from '@crossbind/port-gdal/crossbind.extension.js';

export default {
    extensions: [gdal()],
    paths: { header: ['include'] },
    app: { name: 'My App', id: 'com.example.myapp' },
};

// now
import gdal from '@crossbind/extension-gdal/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';
import app from '@crossbind/extension-app/crossbind.extension.js';

export default {
    extensions: [
        gdal(),
        cpp({ paths: { header: ['include'] } }),
        app({ name: 'My App', id: 'com.example.myapp' }),
    ],
};
```

- For each library, remove `@crossbind/port-gdal` and its platform packages from `package.json` and run
  `npx crossbind add @crossbind/extension-gdal@beta`, which installs it with the packages of the project's platforms
  and lists `gdal()`. A header imported from a library's package, as `@crossbind/port-zlib/zlib.h`, is imported from
  `@crossbind/extension-zlib/zlib.h`.
- A project with headers of its own runs `npx crossbind add @crossbind/extension-cpp@beta` and moves its settings into
  `cpp({ … })` under the same names: `paths`, `ext` and `types` as they were, and the six of `export` at the top of the
  call, as `cpp({ publicHeaders: ['zlib.h'] })`. A library gives its own from its descriptor,
  `extensions: () => [cpp({ … })]`.
- An app runs `npx crossbind add @crossbind/extension-app@beta`, which lists `app()`, moves what `app: { … }` held into
  the call, and removes `@crossbind/core-app-host` where `package.json` lists it.
- An extension that gives a language whose files bind through a bridge, or the `host` role, names `contract: 12`; the
  others keep `contract: 11`.

### Fixes

- The libraries' READMEs, which npm shows, add a library with `crossbind add` and list it in `extensions`: beta.87's
  still taught `dependencies`, which beta.87 refuses.
- webpack loads a SWIG module (`.i`) a page imports, as the other tools do.

### Known limitations

- `crossbind add` with an `@crossbind/` name and no version installs npm's `latest`, which for crossbind's extensions
  and libraries is still a placeholder with no code, and then stops: add `@beta`, as
  `npx crossbind add @crossbind/extension-cpp@beta`. The commands crossbind's messages name need it too.

## 2.0.0-beta.87

A project lists everything it builds with in extensions, libraries included, and each extension may bring others; crossbind doctor; app preview and license lists on every tool; Node 24.20.

### Highlights

- `extensions` in `crossbind.config.js` lists everything a project builds with: C and C++ libraries, the package
  sources conan and cargo, languages and an app's extensions. Each may bring the extensions it needs, and the project's
  list with what each brings is one graph.
- A library is an extension of the `library` role. Each of the 16 `@crossbind/port-*` families gives one in its own
  package, `@crossbind/port-gdal` for GDAL, which names its package for each platform.
  `crossbind add @crossbind/port-gdal` installs it with the packages of the platforms the project builds and lists it,
  in a library as in an app.
- Where the graph has one name twice, the higher version is taken, with a line that says so; two packages under one
  name stop the build unless the project lists one; a cycle stops with its path.
- A library's features are its optional parts: `gdal({ features: { jpeg2000: true, curl: false } })` turns them on and
  off. A prebuilt built otherwise builds from source, once. A feature the library's author left out can be given in
  `overrides`.
- A package source takes its packages as its call's parameters: `conan({ zlib: '1.3.2' })`, and
  `cargo({ uuid: { version: '1', features: ['v4'] } })` from the new `@crossbind/extension-cargo`. What a library or an
  extension declares merges with the project's, and the project decides where two disagree.
- Rust is an extension a project adds, `rust({ crate, vectors })`, and an extension a project lists may give a
  language, with the file endings it builds.
- `overrides` and `without` are keys of `crossbind.config.js`, read in the project being built alone. A library's
  override of a dependency stops the build npm runs before publishing it.
- `crossbind doctor` says what this machine and the project in the folder lack for crossbind's builds: Node, Docker,
  Xcode, CMake and the bridge tools, the config and each extension, and for an app its tool, adb and each installer.
  It changes nothing and exits 1 on a problem, so it runs in CI too. An extension adds its own checks with
  `doctor(api)`; conan's says whether the Conan on the `PATH` builds the project's packages.
- `crossbind app preview` runs on every tool: Vite, Rsbuild, webpack, Rspack, Next, Rollup, Rolldown, esbuild and Bun.
- A page lists the licenses of what it carries with `crossbind/licenses`, on every tool that builds it: Vite, Rollup,
  Rolldown, Rsbuild, Rspack, webpack, esbuild, Bun, and Next with `--webpack`. The list sits beside crossbind's glue,
  where the page finds it from any route, under a subfolder too.
- crossbind, create-crossbind, `@crossbind/bridge-tools` and the React Native CLI template need Node 24.20.0, where
  they needed Node 26.
- Extension contract 9 adds `doctor(api)`; 10 adds the library role, the language role for an extension a project lists
  and `api.parametersOf(name)`, another extension's parameters; 11 changes an integration's `api.licenses()`.

### Breaking changes

- `dependencies` and `packages` in `crossbind.config.js` and the file `crossbind.overrides.js` are no longer read: each
  stops the build and says what to write instead.
- crossbind no longer brings conan or rust. A project that takes packages from ConanCenter adds
  `@crossbind/extension-conan`; one with Rust sources adds `@crossbind/extension-rust`, and one with crates
  `@crossbind/extension-cargo`. A header imported by a scheme no listed extension takes, as `conan:zlib/zlib.h`
  without conan, stops the build and names the package to add. `export.type: 'cargo'` is no longer read.
  `@crossbind/core-embind-rust` is gone; the binding ABI it held is in crossbind.
- Seven options of `app` moved into the calls of the extensions that read them: `app.navigation` into
  `pageNavigation({ load })`, `app.openPath` into `shell({ openPath })`, `app.singleInstance` into
  `instance({ single })`, `app.updater` into `updater({ url, publicKey })`, `app.windows.msix` into
  `msix({ name, publisher, publisherDisplayName })`, `app.activityTypes` into `activities({ types })` and
  `app.shortcutItems` into `shortcuts({ items })`. `app.without` is now `without`. An option of `app` that neither
  crossbind nor a listed extension reads stops the build.
- The app host no longer brings the updater, user activities, shortcuts or the stores: an app adds those it uses. The
  page imports `updater` from `@crossbind/extension-updater/page` and `app.setUserActivity` from
  `@crossbind/extension-activities/page`, no longer from `crossbind/app`.
- `crossbind build` builds WASI only where `-p wasi` asks for it, and an extension that cannot build a platform asked
  for stops the build, saying which.
- crossbind takes extension contract 11 alone: an extension written for 1 to 10 stops the build, which names the package
  to update, and one a project writes itself names `contract: 11`, as every extension of this release does. An
  integration's `api.licenses(files, { dir })` takes the files the page's output holds, where it took Rollup's bundle,
  and an integration calls `api.packageEntries()` where it called `api.rustPackages()`.
- A Next page that imports `crossbind/licenses` builds with webpack: `next build` with Turbopack stops, naming
  `next build --webpack` and `crossbind app build --webpack`, and `next dev` runs as before. A React Native app that
  imports it stops at Metro.

### Migration notes

Each library moves from `dependencies` into `extensions`, and each package source's packages into its call:

```js
// before
import gdal from '@crossbind/port-gdal-wasm/crossbind.config.js';

export default {
    dependencies: [gdal],
    packages: { conan: { zlib: '1.3.2' } },
};

// now
import gdal from '@crossbind/port-gdal/crossbind.extension.js';
import conan from '@crossbind/extension-conan/crossbind.extension.js';

export default {
    extensions: [gdal(), conan({ zlib: '1.3.2' })],
};
```

- Remove `dependencies` and the imports of the platform configs it listed, then run `crossbind add` for each library,
  as `crossbind add @crossbind/port-gdal`: it installs the library and the packages of the project's platforms, and
  lists it in `extensions`.
- Move `packages.conan` into `conan({ … })` after `crossbind add @crossbind/extension-conan`, and `packages.cargo` into
  `cargo({ … })` after `crossbind add @crossbind/extension-cargo`, each crate as a version or as
  `{ version, features, defaultFeatures }`.
- Move what `crossbind.overrides.js` held into `crossbind.config.js` as `overrides: { zlib: { … } }` and
  `without: ['lerc']`.
- An app moves its seven options into their calls. For the updater, activities, shortcuts and a store, run
  `crossbind add` with its package first; to give the shell, instance, page navigation or MSIX options, install the
  extension with `crossbind add` and list it with them.
- A project with Rust sources runs `crossbind add @crossbind/extension-rust`.
- A script that built WASI with a plain `crossbind build` adds `-p wasi`.
- An extension the project writes itself names `contract: 11`.

### Fixes

- The templates' commands run with the project's package manager. The Worker's and the web templates' Playwright dev
  configs call their tool (`vite`, `rspack serve`, `wrangler dev`), where `pnpm run dev` made pnpm install over an npm
  project's `node_modules` and Playwright load two copies of `@playwright/test`. create-crossbind tells a pnpm user
  `pnpm exec expo prebuild`, as `npx` misses a pnpm project's commands on Windows. The React Native CLI template's e2e
  scripts use `npm run`, as Expo's do.
- A Rollup or Rolldown page routed with the History API asked for its license list beside its route, as
  `/settings/crossbind-licenses.json`: it asks where the glue is.

### Known limitations

- A `cargo:` import in a project that lists neither rust nor cargo stops with the bundler's own error, not crossbind's.
- A Next page's list names Next's own copies of React, Scheduler, path-to-regexp and process without a version, and
  React's by the names Next gives them, as `react-builtin`.

## 2.0.0-beta.86

A project builds and runs on Windows as on macOS and Linux, the templates' tests included; an Android app goes on when its WebView's renderer ends; OpenSSL 4.1.1.

### Highlights

- On Windows, a project's native build reaches CMake in Docker Desktop with its paths mapped, written with either
  separator. Before, the desktop-app and backend-nodejs-native templates stopped at CMake with
  `Found relative path ... core-embind-jsi/cpp/src`.
- A header with Windows line endings (CRLF), as Git for Windows checks one out, is bound. Before, its include guard hid
  it from the bindings, and the page said "Native is not exported".
- The web templates' `e2e:prod` starts its server on Windows: the Playwright configs call `serve` and `vite preview` by
  name, where `npx` made a pnpm project look for the package beside the working folder. A dev test now has 60 s, more
  than the 50 s its check waits: a first dev build with a cold cache took 46 s on Windows.
- An Android app goes on when the system ends its WebView's renderer, as it does to reclaim memory, mostly while the
  app is in the background. Before, Android ended the app with it. The host makes its activity anew, which loads the
  app's first page; an activity away from its user is made anew as it next starts. A renderer that ends again within a
  minute ends the app, as before.
- Extension contract 8 adds Android's `setOwnBackground(isOwn)` to `ExtensionHost`: the page shows on the WebView's own
  background, which a page of a dark color-scheme is drawn dark over, in place of `app.window.backgroundColor`. An
  extension written for 1 to 7 builds as it did.
- `@crossbind/port-openssl` builds OpenSSL 4.1.1.

### Breaking changes

None.

### Migration notes

- The first build after the upgrade makes each project's bindings and native build once more: the bindings' format
  and the native build's key changed. Nothing to do.

### Fixes

- With `types: true`, a package's types path is written with forward slashes on Windows too.
- Without Docker, a build says to install Docker Desktop, in place of `spawnSync docker ENOENT`.
- crossbind's own dev server, for a tool without one, listens on 127.0.0.1, and `crossbind app dev` asks both
  loopbacks whether a tool's server listens. Before, on a Linux whose hosts file gives `localhost` to `::1`, as in many
  containers, Node listened on `::1` and connected to 127.0.0.1 alone, so neither found the other.
- The same folder built under another name, as a second project, builds its library again. Before, it found the
  first's build current and stopped at `libdevice-check-2.a: No such file or directory`.
- With `CROSSBIND_SCCACHE`, an app host's Objective-C and Objective-C++ sources on Apple platforms compile through the
  cache too.
- On Android, Back takes the keyboard down first, where the page's history went back with the keyboard up.
- A message dialog asked right after a cancelled one waits for it, then shows. Before, it was refused with "another
  dialog is open": on iOS for 400 ms, elsewhere for a few milliseconds.
- On Android, a page's alert, confirm or prompt and an extension's dialog close with the activity they show over,
  where Android removed them itself, logging `WindowLeaked`.
- A disk image `hdiutil` fails to make prints what `hdiutil` said, and one it calls busy is made again, five times at
  most, 5 s apart.

### Known limitations

- On Windows, Playwright's Firefox, Electron and Wrangler's local runtime need the Microsoft Visual C++ 2015–2022
  runtime, which Windows Server lacks.

## 2.0.0-beta.85

An app's page takes Android's Back with back.take(); crossbind app builds apps from Rolldown; Rust leaves crossbind's core for @crossbind/extension-rust, which crossbind brings with it.

### Highlights

- A page takes Android's Back while it shows what Back closes, as a sheet, with `back.take(listener)` of
  `crossbind/app`. It resolves once the app holds Back for the page, with the function that lets go of it. While it is
  taken, each Back calls the newest taker's `listener` and does nothing else: the page's history stays where it is, and
  the app stays in front. Once that taker lets go, the one before it hears the next, and a page that goes, by a reload
  or another page, lets go of all it took. While the keyboard shows, Back takes it down first, as with none taken.
- Every Android app has `@crossbind/extension-back`, one of the host's own extensions, which holds Back for a page that
  takes it: `app.without: ['back']` leaves it out, and `replaces: 'back'` takes its place. On macOS, iOS, Linux and
  Windows, `back.take()` resolves with a function that does nothing. The extension contract is 7, which adds the role
  `back`.
- `crossbind app build` builds an app whose page Rolldown builds, and `crossbind app dev` serves it, as for Rollup. For
  a project with a `rolldown.config.js`, or `.mjs`, `.cjs`, `.ts`, `.mts` or `.cts`, crossbind runs `rolldown -c` and,
  in `crossbind app dev`, Rolldown's own watch, before any `rollup.config` the project has. `crossbind()` goes in the
  config's `plugins`, as in Rollup's. `rolldown` 1.0.0 or later is an optional peer of `@crossbind/extension-rollup`,
  and a project without it is told to add it.
- Rust leaves crossbind's core for `@crossbind/extension-rust`, which crossbind depends on as on its integrations: an
  app installs and lists nothing, and Rust builds make the same bytes as before. The bundler integrations name no
  language and no longer depend on `@crossbind/core-embind-rust`, which crossbind finds through the extension. They ask
  the integration API, which gains `languages()`, `languageOf(file)` and `packageEntries()`; `rustPackages()`, the last
  one's name in contract 5, stays. See "Integrations" in `docs/api/extensions.md`.

### Breaking changes

- A React Native app needs `@crossbind/extension-react-native` 2.0.0-beta.85 with this crossbind. The extension's
  scripts before it import Rust's functions from crossbind's own files, where they no longer are, so its Android and iOS
  builds stop.

### Migration notes

- In a React Native app, update `@crossbind/extension-react-native` together with crossbind:
  `npm install crossbind@beta @crossbind/extension-react-native@beta`.
- The first build after the upgrade links each wasm module once more, and a React Native app's Android build
  configures once more. Nothing to do.

### Fixes

- After a packaging that failed, `crossbind app dev -p ios` and `-p android` package the app again at the next edit.
  Before, the app ran on with the native code from before the edit, and nothing said so.
- On an iOS Simulator it has just booted, `crossbind app dev -p ios` tries the app's launch again, up to five times.
  Before, the first launch could end the session with "failed to launch ... No such process".
- `crossbind app dev -p android` no longer fails now and then, a few seconds after an edit, with Gradle's "Could not
  determine current working directory": the Android project is written into the folder it had, not into a new one.
- A React Native app whose `crossbind.config.js` no longer has `packages.cargo` no longer links the bridge of a crate it
  declared there before.

### Known limitations

- Only an app's own pages take Back: `back.take()` on a project's page in a preview is refused.
- In `crossbind app dev`, Rolldown's watch takes its options from its config alone, as Rollup's does: crossbind stops
  at an option of Rolldown's on the command line, or at a config whose outputs go to more than one folder.

## 2.0.0-beta.84

crossbind app builds apps from Rsbuild, Rspack, webpack, Next.js, Rollup, esbuild and Bun; Rust moves into tool images of its own, and the toolchain images are 1.0.25; crossbind licenses lists a build's Rust.

### Highlights

- `crossbind app` builds an app whose page any tool of `crossbind()` builds, not Vite's alone, and runs the tool the
  project's config file shows: `rsbuild build`, `rspack build` or `webpack build`, `next build`, or `rollup -c`. An
  esbuild or Bun script, which no config file shows, runs as `crossbind.config.js` names it, as
  `app: { build: ['node', 'build.mjs'] }`. An app from Next.js is its static export, and its apps go in `dist/`.
- `crossbind app dev` opens the app with each of them. For Rsbuild, Rspack, webpack and Next.js, crossbind starts the
  tool's dev server, opens the app once it listens, and opens it anew as the native code or the page's sources change.
  Rollup and an `app.build` command have no dev server, so crossbind serves the page itself and rebuilds it as you edit:
  Rollup through its own watch, the command by running it again.
- Rust leaves the platform images for tool images of its own, and the toolchain images are 1.0.25. Each Rust step in a
  container mounts Rust's tool image for its platform, read-only, with its bin first on the `PATH`. Rust builds make the
  same archives as on 1.0.24. `CROSSBIND_TOOL_RUST_WEB`, `_ANDROID`, `_LINUX` and `_WINDOWS` name a local image to try
  as the tool.
- A runner holds the tool images its builds pin, and `--without rust` on `runner start` and `runner init` leaves Rust's
  out; `/v1/health` lists them as `tools`. Fly and Cloudflare copy them into the runner's image. Cloud Run and Azure
  build a runner with tools from a `Dockerfile`, with Cloud Build or a registry of your own that `az acr build` fills,
  and `runner init` asks at a terminal whether the tools go in.
- `crossbind licenses --platform` lists a build's Rust: each crate the module links for its target, with its version,
  the license its manifest declares and the texts of its own license files, and `rust-std`, Rust's standard library,
  with its toolchain's notice. The rows, `--notices`, `--sbom`, `--check` and the page's `crossbind/licenses` have them
  alike.
- An integration extension can give `tool`, what `crossbind app` runs for its tool: `owns`, `command`, `options`,
  `previews`, `devArgs`, `page` and `watch`. See "Integrations" in `docs/api/extensions.md`. The extension contract
  stays 6.

### Breaking changes

- An app's page reads its platform from `process.env.CROSSBIND_APP_PLATFORM`, which every tool's integration defines,
  in place of `import.meta.env.CROSSBIND_APP_PLATFORM`, which Vite alone defined. It is undefined in a web build, so the
  build leaves out the apps' code.
- A Rust build in a container takes Docker Engine 28 or later, which mounts the tool image, and stops on an older one,
  saying to update it.

### Migration notes

- In the page, replace `import.meta.env.CROSSBIND_APP_PLATFORM` with `process.env.CROSSBIND_APP_PLATFORM`.
- For Rust builds in Docker, update Docker to Engine 28 or later: `docker version` shows the Server's.
- Start or deploy each runner again with this crossbind, which gives it the 1.0.25 image and Rust's tool images. An
  older runner refuses this crossbind's steps with `toolchain mismatch`.
- `crossbind licenses --platform` stops at Rust built before this release and says what to do: build the project's own
  Rust again, and take a release of each Rust package it installed that this crossbind or a later one built.

### Fixes

- On a Mac, a Bun build binds its headers. It stopped at the first one with "Memory64 is not enabled", for the web and
  for an app alike.
- On Android, Back on an app's page leaves the app once an origin an extension served has ended. Before, it went back
  to that origin's entry, which loaded the app's page anew.

### Known limitations

- An app's page from Next.js is its static export: it cannot have what `next build` cannot export, as a page rendered at
  each request, and `crossbind app build` stops where the Next config sets another `output` or a `distDir`.
- In `crossbind app dev`, Rollup's watch takes its options from its config alone: crossbind stops at an option of
  Rollup's on the command line, or at a config whose outputs go to more than one folder. An `app.build` command runs
  anew, the whole script, at each edit.
- A Cloud Run runner with tools gives Cloud Build a role that takes a few minutes to reach it: a deploy before then
  fails on `storage.objects.get` and goes through when run again.

## 2.0.0-beta.83

One crossbind() for every tool, now with Rsbuild, esbuild, Bun and Next.js; an app's own WASI command goes to npm; the toolchain images are 1.0.24.

### Highlights

- One `crossbind()` serves every tool. It goes in the plugin list of Vite, webpack, Rspack, Rsbuild, Rollup, Rolldown,
  esbuild and Bun, and around the config of Metro and Next.js. Each tool's support is an integration extension that
  crossbind brings with it: `@crossbind/extension-vite`, `-rollup`, `-webpack`, `-rsbuild`, `-esbuild`, `-metro` and
  `-next`. A tool crossbind does not know joins through an extension that gives an `integration`; see
  `docs/api/extensions.md`.
- Rsbuild 2 takes `plugins: [crossbind()]`. Its dev server serves the compiled module, and its dev and preview servers
  send COOP/COEP.
- esbuild, and Bun from 1.2.22, take `plugins: [crossbind()]` in `esbuild.build()` and `Bun.build()`. Each build
  writes `crossbind.js` and `crossbind.wasm` beside its output.
- Next.js 16 takes `export default crossbind(nextConfig)`, under Turbopack and webpack. `next build` puts the compiled
  module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded app gets
  COOP/COEP on every route.
- An app's own WASI command can go to npm. With `bin: { tools: { wordfreq: { kind: 'binary', publish: true } } }` in
  `crossbind.config.js`, `crossbind build -p wasi -e wasi` lays the command out as a port's tools are, with a stub that
  runs it through `crossbind/wasi-run`, and the package carries the command's licenses. See "Your own command on npm"
  in `docs/api/wasi.md`.
- The toolchain images are 1.0.24. SWIG binds a constructor that `%extend` adds to a class in a hand-written interface,
  unless the class has a constructor of its own with the same argument count, which the build names. The images take
  Debian's and Node's security updates.
- The extension contract is 6: an extension's `fetch()` sends a POST or a DELETE with a body (4), an extension can give
  a tool's integration (5), and a file input's holder hears its page go (6). Extensions written for 1 to 5 load as
  before.
- App Store review notes and attachments can differ per platform, under `store/app-store/review_information/ios/` and
  `macos/`. `crossbind app upload microsoft-store` also makes an app's first Microsoft Store submission.
- Ports: expat 2.11.0, GEOS 3.15.1 and zstd 1.6.0.

### Breaking changes

- The `@crossbind/plugin-*` packages are gone, and crossbind's main entry exports `crossbind()` alone. This replaces the
  Vite, Rollup, webpack (with its loader), Metro and React Native plugins and the React Native iOS helper.
- In an app on iOS, a video marked `playsinline` plays in the page. It played full screen in the system's player before.

### Migration notes

Replace each plugin with `crossbind()`:

- Vite: `import crossbind from 'crossbind'` and `plugins: [crossbind()]`, in place of `@crossbind/plugin-vite`.
- Rollup and Rolldown: `plugins: [crossbind()]`, in place of `@crossbind/plugin-rollup`.
- webpack and Rspack: `plugins: [crossbind()]`. Drop `getRule()` from `module.rules`, `getDevServerConfig()` from
  `devServer`, and `@crossbind/plugin-webpack` with its loader.
- Metro: `module.exports = crossbind(getDefaultConfig(__dirname))`, as the outermost wrapper, in place of
  `@crossbind/plugin-metro`.
- React Native: `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios`, in place of
  `@crossbind/plugin-react-native` and its iOS helper, with `crossbind` as a dev dependency.
- Expo: `"plugins": ["crossbind"]` in `app.json`, and the React Native extension in `crossbind.config.js`
  (`crossbind add @crossbind/extension-react-native`). The web build runs on `expo start --web` and
  `expo export -p web` alone.

Then remove the `@crossbind/plugin-*` packages from `package.json`. Each project makes its bridges once again, as the
bridge format changes with the new SWIG.

### Fixes

- In a multithreaded debug build, an empty `std::optional` reaches JavaScript as `null` again, not `undefined`.
- On macOS, an app's own page gets its location again. Since beta.80, `navigator.geolocation` failed at once with
  "User denied Geolocation".
- On Android, an app's page is judged as its own from its first navigation, and a frame's redirect as any other
  request.
- A message dialog and a file input's picker close as their page goes: at a reload, as its window closes or as its
  origin ends.

### Known limitations

- Next.js: the C++ runs in the browser, so call it from a client component, with `initNative()` in an effect. Under
  Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.
- esbuild's own `serve()` sends no headers, so a multithreaded page needs a server that sends COOP/COEP.

## 2.0.0-beta.81

Mac App Store uploads include debug symbols for the app and Hermes, iOS apps declare a handler rank for each document type, and crossbind cloud lets newer GitHub accounts sign in.

### Highlights

- You can sign in to crossbind cloud with a GitHub account less than 30 days old. Cloud builds become available when
  either your crossbind cloud account or your linked GitHub account reaches 30 days. `crossbind usage` shows the date.

### Breaking changes

None.

### Migration notes

None.

### Fixes

- Mac App Store archives now include the app's dSYM and the matching Hermes dSYM. This fixes the “Upload Symbols
  Failed” warnings for both binaries in App Store Connect.
- On iOS, crossbind sets `LSHandlerRank` to `Default` for each document type the app opens. This fixes App Store
  Connect warning `ITMS-90788`.

### Known limitations

The macOS app binary is built without debug information. Its dSYM identifies functions in crash reports, but source
files and line numbers are unavailable for the app's own code.

## 2.0.0-beta.80

This machine's settings move to `~/.crossbind/config.json` and what crossbind downloads or builds again to `~/.crossbind/cache/`, which can be deleted whenever no build runs; `crossbind login` signs in on crossbind cloud's device page with GitHub or Apple; `crossbind config set` keeps an App Store Connect API key; and an extension can serve an origin of the app's own, whose pages reach the functions of their role alone.

### Highlights

### One folder for this machine

- `~/.crossbind/` holds what crossbind keeps on this machine: its settings in `config.json`, which `~/.crossbind.json`
  kept, the crossbind cloud sign-in in `credentials.json`, the Android upload key in `keys/`, Android's debug key in
  `android/` and, on Windows, extensions' secrets in `secrets/`.
- What crossbind downloads or builds again, crates, Conan packages, Hermes and Gradle's caches, is in
  `~/.crossbind/cache/`, which can be deleted whenever no build runs.

### Signing in

- `crossbind login` shows a code to enter on crossbind cloud's device page, crossbind.dev/device, where you sign in
  with GitHub or with Apple. Once you approve the code there, the page shows a number that you type at the terminal,
  which gets one try.
- `crossbind usage` tells an account with no GitHub account linked the day its cloud builds open.

### An App Store Connect API key in the settings

- `crossbind config set APPLE_API_KEY` with the key's `.p8` file, `APPLE_API_ISSUER` and, where the file's name is not
  `AuthKey_` and the key's ID, `APPLE_API_KEY_ID` keep an App Store Connect API key on this machine, as Google Play's
  key and the Android upload key are kept. Each `CROSSBIND_APPLE_API_*` variable still wins.
- The key serves `crossbind app store --send`, `crossbind app release`, the stores' state, App Store Connect uploads and
  macOS notarization. The settings keep the file's full path and never the key's own text, which `config set` refuses
  without repeating it.

### For extension authors

- Contract 3: `serveOrigin(name, role, handler)` serves an origin of the app's own beside the app's, as a project's
  page, at `crossbind://name` on Apple's platforms and Linux and at `http://name.localhost` on Android and Windows.
  `Page::role()` and `Registry::function(name, roles, fn)` let its pages reach the functions that name the role, and
  nothing else of the app's. Such a page imports `crossbind/app` from `/__crossbind/app.js`, which the host answers
  with the app's own.
- `fetch(method, url, headers, done)` in `crossbind/extension.h` makes a GET or HEAD of an http or https URL through
  the system's own client, without cookies, a cache or credentials. It follows a redirect within the URL's origin, 20
  at most, gives one elsewhere back as its 3xx, and fails an answer that declares or passes 256 MiB, or takes over
  60 s, in the same words on every platform.
- `dialog.message` also shows the system's message dialog for a page of the role `project`.
- `app.android.cleartext` asks Android for plain http to any address.

### Breaking changes

- The first run of this release moves `~/.crossbind.json` to `~/.crossbind/config.json` and deletes the caches earlier
  releases kept in `~/.crossbind/` itself: `cargo`, `conan`, `conan-local`, `hermes`, `remote-index`, `rust-sysroot`,
  `sysroots` and `android/gradle`. Nothing else in the folder is touched. An earlier release on the same machine then
  finds neither its settings nor its caches.
- A `RUNNER=DOCKER_EXEC` container made before this release mounts folders that are gone: crossbind refuses it, and
  says to remove it with `docker rm -f` and make it again with the `docker run` it prints.
- `crossbind login` needs a terminal, to type the number the device page shows; with none it stops before it asks the
  cloud anything.

### Migration notes

- Upgrade every project on the machine to this release. Where one must still build with an earlier release,
  `cp ~/.crossbind/config.json ~/.crossbind.json` gives it the settings back; once it is upgraded, delete the caches it
  made again in `~/.crossbind/`.
- Edit the settings in `~/.crossbind/config.json`, or with `crossbind config set`.
- The first builds download crates, Conan packages and Hermes again, and build Conan packages from source.
- A CI cache of `~/.crossbind/hermes` takes `~/.crossbind/cache/hermes`.

### Fixes

- Windows: an app's host no longer answers a request whose query names a `.localhost` address, as
  `http://example.com/?next=http://a.localhost/`, with its own 404, and a reply goes to the document whose message it
  answers, never to a page shown since.
- Android: a form's POST toward another origin asks page-navigation, as a link does, where it went to the network
  unasked, and a page of another origin no longer gets the app's own page, with its token, from a form's POST.
- Android: under `crossbind app dev -p android`, a route's document shows in a frame of the app's page, as it does in a
  built app.
- An address with a user's name or password, as `crossbind://x@app/`, is the app's own origin to the navigation rule,
  as the webview reads it.
- `crossbind config set` takes a value that starts with a dash, which it read as an unknown option and printed whole.

### Known limitations

None known.

## 2.0.0-beta.79

An app goes to a store's testers with `crossbind app upload` and out to everyone with `crossbind app release`, which builds nothing, and `crossbind app store --send` sends a store's page alone; an empty `std::optional` is null on every runtime, a function that takes a `std::unique_ptr` stays out of the bridge, and in WebAssembly curl's multi interface runs through fetch, so GDAL's `/vsicurl/`, `/vsis3/` and WMS tile requests reach their servers.

### Highlights

### Upload to testers, release to everyone

- `crossbind app upload [store]`, the former `crossbind app publish`, builds the app and sends it to the store's
  testers, changing nothing its users see: a Google Play testing track, internal unless `--track` names another; App
  Store Connect, whose TestFlight hands it to testers; a Microsoft Store submission it leaves for the release; and a
  draft GitHub release.
- `crossbind app release [store]` puts out to everyone what the testers have, with no build, and sends the page the
  store's folder in `store/` holds with it. Google Play puts its newest testing release out on production, App Store
  Connect hands App Review the version of `package.json`'s number with its newest TestFlight build, the Microsoft Store
  submits the upload's submission for certification, and GitHub puts the draft release out.
- `--rollout 10`, or `10%`, starts a release with that share of the users: Google Play stages it, the Microsoft Store
  rolls it out gradually and App Store Connect releases the version in phases over 7 days. A share below 100 stops the
  release before any store releases where one of its stores has no stages, as GitHub.
- `app.stores` in `crossbind.config.js` names the stores a bare `crossbind app upload`, `release` and `store` act on, in
  its order.
- `crossbind app store --send` sends a store's page, the listing, screenshots and settings `store/` holds, with no build;
  `-p` sends one platform's. `crossbind app store` also tells what each store has now, with the credentials at hand:
  Google Play's tracks, App Store Connect's versions and newest builds, and Partner Center's submissions.
- `crossbind app upload app-store` without `-p` sends the iOS app, then the macOS one, as App Store Connect keeps both in
  one record. Each platform is checked before the first build, and where one fails after the other went, the error says
  which went and the `-p` that sends the rest.
- `crossbind app key` says which keys sign the app and where each is kept. `crossbind app key upload` makes this
  machine's upload key and `crossbind app key updater` the updater's pair; an extension's `keys` add their own.
- For extension authors: a publisher may give `release`, `send` and `state` steps and `canStage`, and its
  `guide(api)` gives `{ uploads, sends, releases, problems, where, steps }`.

### Bindings

- An empty `std::optional` is `null` on every runtime, as a null pointer is; it was `undefined` on wasm, which also
  refused `null` for an optional number. An optional parameter takes `null` or `undefined` for an empty one.
- On React Native and in a Node-API addon, a function's or method's trailing optional arguments may be left out, as on
  wasm, and a vector's or map's `get` past the end answers `null`.
- A function, method or constructor that takes a `std::unique_ptr`, by value, as an rvalue, through a const reference
  or through an alias such as GEOS's `Geometry::Ptr`, is left out of the bridge, with a line in the build for each: a
  call destroyed the object its argument's JavaScript handle still held, and freeing the handle destroyed it again. A
  returned `std::unique_ptr` binds as before, and JavaScript owns the object.
- In a hand-written interface beside a header, a `%template` instance binds, a function template's under the name
  `%template` gives it, and so do the methods an `%extend` block adds to a class; the bridge of either did not compile.
- Builds run on toolchain image family 1.0.23, from 1.0.21, whose SWIG makes these changes. The bridges' format moves
  with it, so the first build after the upgrade makes each bridge again.
- The C++ binding rules, the SWIG escape page and troubleshooting say what the binder does, each line measured on wasm
  and on a Node-API addon, and troubleshooting names the messages the runtimes print.

### curl in WebAssembly

- `curl_multi_perform` runs the transfers added to a multi handle through fetch, each as `curl_easy_perform` does, and
  all of them are done when it returns. In WebAssembly curl has no sockets of its own, so such a transfer could not
  connect, and GDAL's `/vsicurl/`, `/vsis3/` and WMS tile requests failed with it.

### Docs and the site

- The guide, the API reference, the playbooks and the READMEs say the same with less, and their wide tables became
  lists. Wrong statements went: crossbind needs Node.js 26, as its engines say, not 24, and the Vite plugin sets
  COOP/COEP in dev and preview only.
- The tutorial is 23 lessons in five parts, Start, C++, Rust, Libraries and Runtime, each with a runnable sample and a
  "Try it", and the playground has 25 samples.

Reference: "Publishing" and "Releasing to everyone" in `docs/api/app.md`, "Publishers" and "Keys" in
`docs/api/extensions.md`, `docs/api/cpp-binding-rules.md`.

### Breaking changes

- `crossbind app publish` is `crossbind app upload`, `crossbind app upload-key` is `crossbind app key upload` and
  `crossbind app updater-key` is `crossbind app key updater`; the old names are gone.
- An upload puts nothing out: `crossbind app upload` takes no `--submit`, `--phased`, `--draft` or `--rollout`, refuses
  `--track production` and sends no store page. An upload to the Microsoft Store leaves its submission for the release,
  and one to GitHub leaves the release a draft.
- A publisher's `guide(api)` gives what an upload sends as `uploads`; `sends` is now what `--send` sends.
- An empty `std::optional` is `null` on wasm, where it was `undefined`.
- A function, method or constructor that takes a `std::unique_ptr` is no longer bound.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.79` together.
- In scripts and CI, write `crossbind app upload` for `crossbind app publish`, `crossbind app key upload` for
  `crossbind app upload-key` and `crossbind app key updater` for `crossbind app updater-key`.
- Where a publish put the app out, upload it and then release it: `--submit` and `--track production` become
  `crossbind app release app-store` and `crossbind app release google-play`, and `--phased` and `--rollout` become the
  release's `--rollout`. Send a store's page with `crossbind app store --send`, or with the release.
- Code that tells an empty optional by `=== undefined` on wasm tests `== null`.
- A function that took a `std::unique_ptr` takes a reference or a `std::shared_ptr` to stay bound; returning a
  `std::unique_ptr` is fine.

### Fixes

- `crossbind app dev -p ios --device` loads the page from the phone's own `http://localhost`, which the app's debug
  host relays to the dev server, as `adb reverse` does for an Android device. From the Mac's address WebKit ran the page
  without its JavaScript compiler and outside a secure context: its JavaScript ran about 34 times slower than in the
  built app and its wasm about 26 times, with no OPFS, `crypto.subtle`, clipboard or WebGPU. iOS asks the phone's user
  to allow the app on the local network first.
- `initNative.terminate()` rejects each call the worker has not answered with an `AbortError`, as it does a later call
  on the old module and an `initNative()` still starting; they never settled. A collected handle of a terminated worker
  no longer releases an object of the next worker.
- `paths.wasm`, `paths.data`, `paths.js` and `paths.worker` take a full address, a `blob:` or an `https:` one, a Windows
  drive or a path from the root, as it is; they were always looked up under `path`.
- Where Xcode 27's sign-in has lapsed ("Failed to Use Accounts"), an upload to App Store Connect ends on the hint to sign
  in again under Xcode › Settings › Accounts, and on a terminal the export runs again once the user has signed in and
  pressed Enter.

### Known limitations

- No app has been released with `crossbind app release`, or had its page sent with `crossbind app store --send`, on a
  real store yet; tests stand in for the stores' APIs.
- The Microsoft Store refuses the Windows setup program, which downloads WebView2 when it is missing (policy 10.2.9).
  The MSIX package is the way in, and the Store has not certified a crossbind app's package yet.
- The Mac App Store path is verified up to Xcode's signed export; no crossbind app has been uploaded, tested on
  TestFlight or through App Review on it yet. A sandboxed app opens only the files its user picks, so a dataset's
  companion files, as a Shapefile's, need picking too.
- In WebAssembly, curl's multi transfers run one after another, so they do not overlap. In a browser, `/vsis3/` needs
  the bucket's CORS rules to expose `Content-Range`.
- A class binds with its first base only, and a template binds nothing but the instances `%template` names in a
  hand-written interface; the build prints no line for either.
- `CROSSBIND_SCCACHE` caches neither a wasm build's compiles, as sccache can cache none of emscripten's, nor Rust's.
- `crossbind-licenses.json` leaves out a file a stylesheet inlines, under Vite's 4 KB `assetsInlineLimit`, and worker
  bundles; the webpack and Metro plugins do not write it.
- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.78

A desktop app reaches two more stores, a Windows app as an MSIX package through Partner Center's submission API and a sandboxed macOS app through App Store Connect, which signs it in the cloud as it does an iOS app, and `crossbind app store` tells, per store, what a publish sends, what the store would refuse of the project's `store/` folder and the steps only its website takes.

### Highlights

### MSIX packages and the Microsoft Store

- `@crossbind/extension-msix`, one of crossbind's own installers, writes a Windows app's MSIX package, which the
  Microsoft Store takes, signs, hosts and updates. With `app.windows.msix`, the identity Partner Center gives the app,
  it writes an unsigned package for the Store; where `app.installers` names `msix`, it writes one to hand out, signed
  with the app's certificate. Without either it writes nothing.
- The package names a full-trust app from Windows 10 1809 on, with the app's URL schemes and file types as the setup
  program registers them, an execution alias and logos from `app.icon`. Its version is the app's as `1.2.3.0`; a
  prerelease version stops the build, as the Store cannot tell it from its release.
- In an app installed from a package the updater refuses, as on a phone: Windows updates it.
- `crossbind app publish microsoft-store`, from `@crossbind/extension-microsoft-store`, builds the MSIX packages without
  the updater and hands them to Partner Center's submission API with `store/microsoft-store`'s listing, once the app's
  first submission has been made in Partner Center. `--draft` leaves the submission for Partner Center to submit and
  `--rollout` starts a gradual rollout. Its Entra ID application comes from the environment, or a publish on a terminal
  asks for it once.

### The Mac App Store

- `crossbind app publish app-store -p macos` sends a macOS app to App Store Connect as `-p ios` sends the iOS app: its
  build makes the app sandboxed and signed ad hoc, and Xcode exports it in an archive to App Store Connect, which signs
  the app and its installer package in the cloud with Xcode's account or an Admin API key. No certificate goes into the
  keychain and no profile is made by hand. `--submit` hands the version to App Review with `store/app-store`'s listing,
  whose Mac screenshots are `APP_DESKTOP`, and `--phased` releases it over 7 days.
- `@crossbind/extension-app-store` takes iOS and macOS apps alike, as App Store Connect keeps both in one record, so `-p`
  names the platform, and `crossbind app store` tells of both in one section.
- `app.macos.sandbox` runs a macOS app in the App Sandbox, with outgoing connections, the files its user picks and, with
  the microphone permission, the microphone; the publisher turns it on for its build. `app.macos.minimumVersion` raises
  the macOS release an app asks for, and the publisher's build asks for 13 at least.
- A macOS app's Info.plist takes the build number CI or a publish gives as `CFBundleVersion`, `app.encryption` as
  `ITSAppUsesNonExemptEncryption`, and `LSHandlerRank` for its document types, which App Store Connect asks for.

### A store's listing and settings in one place

- `crossbind app store [store]` tells, per store, what a publish sends, what the store would refuse of the project's
  `store/` folder and the steps only the store's website takes, each with its link, value and file. It builds nothing,
  needs no credentials and exits 1 while a store has a problem.
- A store's folder in `store/` holds its settings beside its listing languages: Google Play's contact details and Data
  safety CSV, App Store Connect's copyright, categories, age rating and App Review contact, and the Microsoft Store's
  category and notes for certification. A publish sends each one its store's API takes.
- A publish checks the listing's images against its store's sizes, formats and counts before it builds.
- For extension authors: a publisher's `guide(api)` gives its part of `crossbind app store`, `api.askHidden` asks a
  question whose answer the terminal does not show, and a publisher's `isDefault` may list the platforms it goes first
  for, as `app-store`'s `['ios']`.

Reference: "Publishing" and "The App Sandbox" in `docs/api/app.md`, `docs/api/extensions.md`.

### Breaking changes

- `crossbind app publish app-store` takes `-p ios` or `-p macos`, as it sends the macOS app too, and stops without
  either or `CROSSBIND_APP_PLATFORM`; `crossbind app publish -p ios` goes to App Store Connect as before.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.78` together.
- Add `-p ios` to `crossbind app publish app-store` in scripts and CI, or publish with `crossbind app publish -p ios`.
- Run `crossbind app store` before the next publish: a publish now stops before it builds on a listing image its store
  would refuse.

### Fixes

- A download a macOS app saves arrives in the folder the system gives for a file that replaces another, then moves to
  the place its user picked, instead of a hidden file beside it, which a sandboxed app may not write.

### Known limitations

- The Microsoft Store refuses the Windows setup program, which downloads WebView2 when it is missing (policy 10.2.9).
  The MSIX package is the way in, and the Store has not certified a crossbind app's package yet.
- The Mac App Store path is verified up to Xcode's signed export; no crossbind app has been uploaded, tested on
  TestFlight or through App Review on it yet. A sandboxed app opens only the files its user picks, so a dataset's
  companion files, as a Shapefile's, need picking too.
- `CROSSBIND_SCCACHE` caches neither a wasm build's compiles, as sccache can cache none of emscripten's, nor Rust's.
- `crossbind-licenses.json` leaves out a file a stylesheet inlines, under Vite's 4 KB `assetsInlineLimit`, and worker
  bundles; the webpack and Metro plugins do not write it.
- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.77

A native executable's open-source licenses carry the text and version of every runtime it links, musl's C library among them, `crossbind licenses --check` fails while a binary lacks a notice the licenses of its runtimes ask for, an executable relinks after its project moves, a Linux app's archive unpacks without warnings, and a binding error a caller catches no longer prints.

### Highlights

### An executable's licenses carry every runtime it links

- A Linux or Windows executable (`-e native`) has the license text and version of the LLVM C++ runtime it links, and
  a Windows one also those of the mingw-w64 runtime, which its link copies out of its image, as an addon's and an
  app's do since 2.0.0-beta.76: libc++ 19.1.7 on Linux, llvm-mingw's LLVM 23.1.2 and mingw-w64 15.0.0 on Windows.
- A static musl executable lists the C library it carries: `crossbind licenses --platform linuxmusl -e native` adds
  musl 1.2.5 with its notice. An addon leaves the C library to the Node.js that loads it.
- `crossbind licenses` takes `-e native` for what an executable carries, as `-e node` lists an addon's and `-e app` an
  app's.
- With `-e`, `--check` fails while the list lacks the mingw-w64 runtime's or musl's notice, which their licenses ask a
  binary's distribution for, and names the binary to build first.

Reference: "Native executables" in `docs/api/native.md`, section E of `ports/README.md`.

### Breaking changes

- `crossbind licenses --check` with `-e` fails where the binary's mingw-w64 or musl notice is missing, as before the
  binary is built. Without `-e`, as for a static library's list, it checks the license fields alone.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.77` together.
- An executable links again on its first build after the upgrade, which copies its runtimes' texts and versions beside
  the build.
- Run `crossbind licenses --check` with `-e` after the build of the binary it lists.

### Fixes

- An executable relinks after its project is moved or copied: where CMake's cache names the old place, its build
  configures afresh, as an addon's does, instead of stopping on "CMakeCache.txt directory … is different".
- A Linux app's `.tar.gz`, which `@crossbind/extension-tar-gz` writes, carries no macOS extended attributes, so GNU
  tar unpacks it without an "Ignoring unknown extended header keyword" warning for every file.
- A binding error a caller catches no longer prints to the console. crossbind's vector coercion, which catches the one
  a JavaScript array meets and passes a vector instead, printed `Cannot pass "…" as a VectorString` on every such call
  in React Native, in an app and in a Node.js addon.

### Known limitations

- `CROSSBIND_SCCACHE` caches neither a wasm build's compiles, as sccache can cache none of emscripten's, nor Rust's.
- `crossbind-licenses.json` leaves out a file a stylesheet inlines, under Vite's 4 KB `assetsInlineLimit`, and worker
  bundles; the webpack and Metro plugins do not write it.
- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does not accept that
  installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.76

An Android app runs one C++ runtime, the open-source licenses of a module, an addon and an app carry the text and version of every runtime they link or carry, two more packages publish their own license, an Android release no longer waits on the Gradle daemon of a dead `crossbind app dev`, and the templates' READMEs, messages and help work as written.

### Highlights

### An Android app runs one C++ runtime

- An Android library crossbind builds with CMake links the shared C++ runtime, `libc++_shared.so`, which the app ships
  once. The NDK's default had linked libc++ into each such library and exported it: GDAL's family carried four copies
  (GEOS, PROJ, libtiffxx and LERC, about 960 KB per ABI), and Android, which compares `type_info` by address, cannot
  match a standard exception or class across copies. A crossbind app ran on whichever copy its loader found first; a
  React Native app ran two, React Native's and the libraries', and the binding layer's `catch (const std::exception&)`
  missed an exception JSI raised inside a bound call. GDAL's recipe asked for the shared runtime through a variable the
  NDK's toolchain file does not read.
- A React Native app builds with the NDK crossbind's images build with, 30.0.16248370, or a newer one, since it ships
  that NDK's `libc++_shared.so`. The Expo config plugin sets `ndkVersion` at prebuild unless the app sets one, and the
  plugin stops a build on an older NDK, naming the version.

Reference: `docs/api/performance.md`, `docs/playbooks/integration/react-native-cli.md`.

### Every runtime a module, an addon or an app carries has its license text and version

- A wasm module's Emscripten and LLVM rows have the license texts and versions the link copies out of the web image:
  Emscripten 6.0.13 and LLVM 24.0.0git on image family 1.0.21.
- A Linux or Windows addon or app has the license and version of the LLVM C++ runtime it links, which the link copies
  out of its image: libc++ 19.1.7 on Linux, llvm-mingw's LLVM 23.1.2 on Windows. A Windows binary's mingw-w64 runtime
  has its version, 15.0.0, and its own notices alone: LLVM's license, which a Windows build listed among them, is the
  LLVM row's text.
- An Android app's `libc++_shared.so` has libc++'s license and the version of the NDK's clang, 21.0.0, and fbjni and
  androidx.webkit have their Apache-2.0 texts, as each is a file of its own in the app. `@crossbind/core-app-host`
  keeps the three texts: the NDK holds libc++'s only among its whole toolchain's.
- A vendored copy, as GDAL's giflib and libpng, has the source of the package it comes in, and GDAL's giflib its
  version, 5.2.2.
- `@crossbind/core-app-host` and `@crossbind/core-embind-napi` publish a LICENSE of their own, and `pnpm run check`
  fails on a package that would publish without one.

Reference: "Open-source licenses" in `docs/api/app.md`, section E of `ports/README.md`.

### A dead development session no longer blocks an Android release

- `crossbind app dev -p android` labels its Gradle container with its process. A container whose session ended without
  its exit hooks, as after a crash or `kill -9`, kept a Gradle daemon holding the caches every Android build shares, and
  each later release failed with "Timeout waiting to lock journal cache". The next development session or release
  removes it, and a release still timing out on that lock names the containers holding it.

Reference: `docs/api/app.md`.

### Breaking changes

- A React Native app that builds with an NDK older than 30.0.16248370 stops before its native build, naming the
  version to set.
- An Android library crossbind builds needs the app to ship `libc++_shared.so`, as a crossbind app and a React Native
  app do.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.76` together, its plugins, extensions and ports
  included.
- A React Native CLI app sets `ndkVersion = "30.0.16248370"` in `android/build.gradle`, as the examples do; an Expo app
  runs `expo prebuild` again, which writes it. That NDK must be installed where the app builds.
- An addon or app links again on its first build after the upgrade, which also copies its runtimes' texts and versions
  beside the build, and an Android library builds again, against the shared C++ runtime.

### Fixes

- A header of a source or CMake-source package, which only the app's C++ can include, says so when JavaScript imports
  it, in place of an empty `Tried:` list, and a prebuilt package without a build for the target names the folder it
  looked for. The lib-source and lib-cmake READMEs drop their JavaScript sections.
- The lib-prebuilt-matrix README's browser snippets await construction and calls, as a browser runs the module in a
  worker by default, and its `build:wasm` builds the browser, edge and node entries the README imports.
- The app-extension README, the extensions guide and `docs/api/extensions.md` call `initNative()` before an
  extension's function, and `crossbind/app` says a call works once the page's `initNative()` has resolved.
- `create-crossbind --help` quotes the template names that hold a space, so each line works as typed, and the error
  for a missing `package.json` names `npm create crossbind@beta`.
- `docs/api/cpp-binding-rules.md` says Node.js 26, which crossbind requires, runs JSPI by default and refuses the old
  `--experimental-wasm-jspi` flag.

### Known limitations

- `CROSSBIND_SCCACHE` caches neither a wasm build's compiles, as sccache can cache none of emscripten's, nor Rust's.
- `crossbind-licenses.json` leaves out a file a stylesheet inlines, under Vite's 4 KB `assetsInlineLimit`, and worker
  bundles; the webpack and Metro plugins do not write it.
- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does
  not accept that installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.75

A dependency's header binds the classes the app's imports reach rather than every class it declares, GDAL links only the drivers an app registers, a pointer or reference a bound member hands out keeps its object alive, and CROSSBIND_SCCACHE sends C and C++ compiles through sccache on toolchain image family 1.0.21.

### Highlights

### A dependency's header binds the classes the app's imports reach

- A header of a port or a `conan:` package binds the free functions the app imports from it and the classes those names
  reach: a class the app imports by name, one a function bound for the app takes or returns, and one a reached class
  uses as a base or in the signature of a public member, in this header or the one defining it. Enums stay whole, and
  constants follow rule 8 as before.
- Such a header bound every class it declared, and the headers its types came from bound all of theirs: importing one
  `RegisterOGR*` function from GDAL's `ogrsf_frmts.h` bound eight more C++ headers and failed to compile.
- One bridge per header registers the classes that every header using it reaches.
- The project's own headers, whole-module imports such as `import * as`, the headers a package binds whole and shipped
  `.i` files bind every class, as before.

```js
import { GDALAllRegister, GDALOpenEx, GDALClose } from '@crossbind/port-gdal/gdal.h';
```

Reference: rule 9 in `docs/api/cpp-binding-rules.md`.

### GDAL links the drivers an app registers

- `GDALDataset::ExecuteSQL` reached GDAL's geocoding cache through the SQLite dialect, and that cache registered every
  driver when none was, so every driver stayed in the link of an app registering only its own. The GDAL ports drop that
  call: the GDAL direct demo, which registers the drivers its examples use, goes from 26.3 MB of wasm to 15.1 MB. A
  geocoding cache opened with no driver registered goes unused.

### Compiler cache

- `CROSSBIND_SCCACHE=1`, set in the environment, sends every C and C++ compile through sccache, which its own
  `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`,
  `SCCACHE_REGION` and the `AWS_*` keys.
- Docker builds run the sccache of image family 1.0.21 and get the settings by name, so no key sits on the command line;
  a `docker run` mounts `SCCACHE_DIR`, which under `DOCKER_EXEC` must sit inside the project. A Mac needs sccache on the
  `PATH` (`brew install sccache`). `RUNNER=REMOTE` refuses it, as the runner would need the cache's keys.
- crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes
  into every key, so one target's objects never stand in for another's.

```bash
CROSSBIND_SCCACHE=1 SCCACHE_DIR="$HOME/.cache/crossbind-sccache" crossbind build -p android
```

Reference: `docs/api/overrides.md`.

### Toolchain image family 1.0.21

- Builds run on image family 1.0.21: Node.js 26.13.1, from 26.13.0, sccache 0.19.0, and Debian's linux-libc-dev
  6.12.117-1 security update, which clears the six HIGH CVEs the daily scan found in every 1.0.20 image built on `base`.

Reference: `tooling/docker/CHANGELOG.md`.

### iOS builds

- iOS libraries configure with CMake's own iOS platform and Makefiles instead of the Xcode generator, with the same
  configure results.

### Breaking changes

- A class of a dependency's header that no imported name reaches is no longer bound, and that header's global variables
  bind only when imported. JavaScript that used such a class or global without importing it finds it missing from the
  module, and an object whose own class no import reaches comes as the reached class it derives from, with that class's
  members.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.75` together, its plugins, extensions and ports
  included.
- Import by name each class or global of a dependency's header that the app uses and no imported function reaches, as
  `import { GDALDataset } from '@crossbind/port-gdal/gdal_priv.h';`, or bind the header whole with `import * as`.

### Fixes

- A pointer or reference a bound member hands out into its own object, as a `std::unique_ptr` member's `get()`, a fluent
  `*this`, a reference to a class that cannot be copied, a `T*`, a `NativePointer` or a pointer field, keeps that object
  alive. The handle JavaScript got was borrowed, so once the collector, or the worker's or the app host's release, freed
  the object first, it read freed memory: in a wasm build `child()` of a temporary tree returned 82416 instead of 10, in
  a Node-API addon -2087887018, and the installed Windows app failed the same check once on CI. Such a handle now holds
  a clone of the object, shared by its own clones, so the object lives until the last of them goes. A reference to a copyable class, which crosses as a
  copy, and a pointer a free function or a static method returns behave as before.
- A callback that takes a `const` reference compiles, as `GDALDriver::pfnInstantiateAlgorithm` does with its vector of
  strings: the runtime fix took the argument by reference without its `const`.

### Known limitations

- `CROSSBIND_SCCACHE` caches neither a wasm build's compiles, as sccache can cache none of emscripten's, nor Rust's.
- `crossbind-licenses.json` leaves out a file a stylesheet inlines, under Vite's 4 KB `assetsInlineLimit`, and worker
  bundles; the webpack and Metro plugins do not write it; Emscripten's and LLVM's rows have no license text, as their
  notices give only a URL.
- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does
  not accept that installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.74

A page lists the open-source licenses of what it and its app carry with crossbind/licenses, notices and SBOMs name each library's upstream project with its CPE, initNative() resolves to a typed module, and the GDAL ports build the planetary PDS drivers.

### Highlights

### Open-source licenses for a page and its app

- `licenses()` from `crossbind/licenses` resolves to `{ name, version, license, source, text }[]`, for a screen of
  open-source licenses in an app or on a web page.
- In a build of a page that imports it, the Vite and Rollup plugins write `crossbind-licenses.json` beside the page: the
  libraries the module links and the copies they vendor, what an app's host carries, and every npm package whose modules
  or files the page's bundle holds, but for the project's own package and private ones. An app carries the file in
  `page/`. A page that does not import `crossbind/licenses` gets no file.
- The dev server has no list, so there `licenses()` rejects, saying so.

```js
import { licenses } from 'crossbind/licenses';

for (const { name, version, license, source, text } of await licenses()) {
    // license is an SPDX expression; text holds the component's license files, or is null
}
```

Reference: `docs/api/app.md`.

### Notices and SBOMs

- Notices and SBOM components name each library's upstream project, with its CPE in the SBOM, as the ports now declare
  it in `crossbind.upstream.name` and `cpe`: `zlib`, `libjpeg-turbo`, `libtiff` and `sqlite` in place of `z`, `jpeg`,
  `tiff` and `sqlite3`. The rows of crossbind's runtime carry their versions.
- `--platform wasm` lists crossbind's runtime, which the module's glue bundles, beside Emscripten's libraries and LLVM's
  C++ runtime.
- The relinking steps of a published package link the tag the new `licenses.sourceTag` option names, `{name}@{version}`
  unless the project sets another, and the override playbook by its URL, and build the packages the artifact links
  first. A wasm module's notices carry them too.
- A Node-API package without an addon covers the runtime, the project's code and the data it ships, and an umbrella
  package's `LICENSE` says each platform package carries the `LICENSE` of its addon.
- This release publishes every crossbind package again, so the `LICENSE` and `sbom.cdx.json` of the standalone Node-API
  and WASI packages carry the above. The `license` field of each umbrella package, as
  `@crossbind/port-geos-standalone-napi`, now names what it ships, the bindings, types and data: `(MIT OR NCSA) AND MIT`
  for most families. The library's own license stays in the platform package that holds the addon, as
  `@crossbind/port-geos-standalone-napi-linux-x64`.

Reference: `docs/playbooks/licensing-lgpl.md`, `docs/api/crossbind-config.md`.

### GDAL

- Every `@crossbind/port-gdal-*` package builds GDAL's planetary formats: PDS, PDS4, ISIS2, ISIS3 and VICAR, and OGR's
  PDS tables. The port had turned them off.

### Breaking changes

None.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.74` together, its plugins, extensions and ports
  included: the plugins write the license list with this `crossbind`, and the ports' family packages carry the upstream
  names and CPEs its notices and SBOM take.
- A tool that reads `crossbind licenses` output by component name finds `zlib`, `libjpeg-turbo`, `libtiff` and `sqlite`
  where it found `z`, `jpeg`, `tiff` and `sqlite3`, and purls to match, as `pkg:generic/zlib@1.4`.
- A license check that reads the `license` field of `@crossbind/port-geos-standalone-napi` finds `LGPL-2.1-only` in
  the platform package npm installs beside it, as `@crossbind/port-geos-standalone-napi-linux-x64`, and no longer in the
  umbrella package; the same holds for every family.
- TypeScript code that cast what `initNative()` resolves to can drop the cast.

### Fixes

- `initNative()` resolves to a `NativeModule` that names the bound classes and the module's `toVector` and `toArray`,
  with an index signature for what only some runtimes have, as `FS` in a wasm build; the declarations typed it as a
  promise of `unknown`.
- A header edit that leaves its bridge's text as it was, as a new signature for a bound function can, rebuilds the
  bridge library. The library built from the old header was kept, and the module failed to link on the old symbol until
  the build folder was cleared by hand.
- When a project lists a library's packages for several platforms, `crossbind licenses` takes the one of the platform it
  lists, and a project whose alias names another package gets that package's license.
- `--notices` and `--sbom` without `--platform` warn when a library vendors copies, which only a platform's listing
  holds.

### Known limitations

- `crossbind-licenses.json` leaves out a file a stylesheet inlines, under Vite's 4 KB `assetsInlineLimit`, and worker
  bundles; the webpack and Metro plugins do not write it; Emscripten's and LLVM's rows have no license text, as their
  notices give only a URL.
- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does
  not accept that installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.73

One project builds its apps under crossbind app and its web page under plain Vite, crossbind app runs the Vite that vite-plus brings, and an iOS app links the port of its platform where a project lists a port for several.

### Highlights

### One project, its apps and its web page

- `crossbind app` tells the Vite it runs that this is an app build, so a project that leaves `target.runtimeEnv` out
  builds its apps under `crossbind app` and its web page under plain Vite, from one page and one config. The web is the
  bundler plugin's own integration, not a platform of `crossbind app`.
- A web build still resolves `crossbind/app` from the app host, so code the two share bundles, and what it calls rejects
  as outside an app. `import.meta.env.CROSSBIND_APP_PLATFORM` is `undefined` there, as the app host's types now say.
- A project is an app's when it sets `target.runtimeEnv: 'app'` or lists `@crossbind/core-app-host`: `crossbind app`,
  `crossbind add` and the extensions' commands take both, and `runtimeEnv: 'app'` keeps meaning an app alone.
- The desktop-app template gains `dev:web` and `build:web`.

### Apps

- Where the package `vite` resolves to has no `vite` command, as `@voidzero-dev/vite-plus-core`, to which vite-plus maps
  `vite`, `crossbind app` runs Vite's `cli.js` beside that package's entry. Such a project no longer needs an override
  back to Vite.
- `crossbind app build` keeps in the build folder what builds for the app's other platforms wrote: the Vite plugin turns
  Vite's `emptyOutDir` off unless the project sets it, and crossbind empties the folder itself but for those apps and
  what installs them, so a Linux build no longer deletes the macOS app.
- `create-crossbind` names the desktop, Electron and Expo apps after their project's folder: `general.name` for
  desktop-app, electron-builder's `productName` and the page's title for Electron, and for Expo `app.json`'s `name`,
  `slug` and `scheme`, with one id on iOS and Android.

Reference: `docs/api/app.md`.

### Breaking changes

None.

### Migration notes

- Upgrade `crossbind`, `@crossbind/core-app-host`, `@crossbind/plugin-vite` and `@crossbind/plugin-rollup` to
  `2.0.0-beta.73` together.
- A project that sets `target.runtimeEnv: 'app'` only so that `crossbind app` builds it can leave it out, and then builds
  its web page under plain Vite as well.
- An app's build folder keeps the other platforms' apps between builds; a project that wants Vite to empty it sets
  `build.emptyOutDir` in its Vite config.

### Fixes

- An iOS app links the archive a port keeps in its xcframework alone, as `@crossbind/port-gdal-ios` does, where the
  project lists that port for several platforms; with `2.0.0-beta.72` it linked none of it.
- The dependency paths that a recipe's source replacements and a dependency rebuilt from source read take, for each
  target, the package that serves it, where several packages share a library's name.
- The READMEs of `@crossbind/example-lib-source`, `@crossbind/example-lib-cmake` and
  `@crossbind/example-lib-prebuilt-matrix` show a `crossbind.config.js` that parses as copied.
- The Expo template's Maestro flow first dismisses the dialog iOS 27 shows when `expo run:ios` opens the app through its
  link, and the Cloudflare Worker template's Playwright config takes `CROSSBIND_E2E_PORT`.

### Known limitations

- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does
  not accept that installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.72

Crates and Conan packages are declared under one packages key, a package manager reaches a project as an extension, and an app's page feels native by default; all 347 public workspace packages share 2.0.0-beta.72.

### Highlights

### Packages under one key

- A project declares what it takes from outside npm under `packages`, by the name its imports open with:
  `packages.cargo` holds the crates `cargo:` imports and `packages.conan` the ConanCenter packages `conan:` imports.
  The imports, `crossbind.cargo.lock` and `conan.lock` stay as they were.
- A package manager reaches a project through a new role of the extension contract, `packageSource`, which version 2
  of the contract adds: a source checks what the project declares and installs one target's packages with its own
  tool, and crossbind keeps where the tool runs, the check of everything it reports, the staging and the link. Conan
  is the first, `@crossbind/extension-conan`, which `crossbind` brings, so a project has it without installing or
  listing it. Another package manager is a package of its own.
- Misspellings that went unnoticed stop the build with what to write: a key of a Conan package's spec other than
  `version` and `options`, an option name the recipe does not have, and a name under `packages` that is neither
  `cargo` nor a package source of the project.

Reference: `docs/api/conan.md`, `docs/api/rust.md` and the Package sources section of `docs/api/extensions.md`.

### Apps

- An app's page behaves as an app's own view by default, from before its own styles and scripts: no zoom, no bounce of
  a page that fits its window, text selected and a context menu only where its user edits, no image or link dragged
  out, no tap flash, and a phone's `:hover` shown as pressed while the finger is down. A new extension,
  `@crossbind/extension-page-feel`, does it, and every app has it. Its styles lose to any rule of the app's.
- `crossbind/app` has `device`, which the host defines before the page's own scripts run: the platform and
  architecture the app is built for, its form factor (phone, tablet or desktop), the system's name and version, and
  whether a simulator or an emulator runs it. The Vite plugin sets `import.meta.env.CROSSBIND_APP_PLATFORM`.
- `app.window.titleBar: 'hidden'` lays a macOS window's page under its title bar, whose buttons stay at the top left;
  the page's own toolbar moves the window with `data-crossbind-drag`. Windows and Linux keep their title bar.
- `app.window.backgroundColor` also takes `{ light, dark }`, which iOS and Android follow from the launch screen on and
  as the system's appearance switches.
- `dialog.open` of `@crossbind/extension-dialog` shows the document picker on iOS and Android and gives copies of the
  picked files. `dialog.save` stays on the desktop.

Reference: `docs/api/app.md`.

### Breaking changes

- `conanDependencies` is `packages.conan` and `cargoDependencies` is `packages.cargo`. An old key stops the config with
  an error that names the new spelling and the config that holds the key; no alias is read.
- A crate under `packages.cargo` is text, as Cargo.toml takes it: a version, or the table that would follow the
  crate's name. An object or a number stops the config.
- A Conan package's spec takes `version` and `options` alone, and an option name its recipe does not have stops the
  build after `conan install`, with the names the recipe has. An option among the recipe's defaults that the recipe
  drops for a target is skipped there, as before.
- For code that calls crossbind's JavaScript API: `prepareConanDependencies` is `preparePackageSources`, and a staged
  dependency carries `general.packageSource` where it carried `general.conan`.

### Migration notes

Move the two declarations under `packages`:

```js
// before
cargoDependencies: { uuid: '{ version = "1", features = ["v4"] }' },
conanDependencies: { zlib: '1.3.2' },
// now
packages: {
  cargo: { uuid: '{ version = "1", features = ["v4"] }' },
  conan: { zlib: '1.3.2' },
},
```

- Upgrade the crossbind packages a project uses to `2.0.0-beta.72` together, its plugins, extensions and ports
  included: `crossbind` takes `@crossbind/extension-conan` at its own version.
- The first build after the upgrade stages each target's Conan packages again and generates every interface and
  bridge again. A React Native iOS app that uses Conan packages runs `pod install` again.
- An app that wants its page as a browser shows it lists `app.without: ['page-feel']`.

### Fixes

- A header's interface is generated again when the include path it was bound with changes; a header bound for a
  target that had no build of its dependency kept a stale interface.
- An iOS app links the archives a package keeps in an xcframework alone, as `@crossbind/port-gdal-ios` does, and that
  port declares libxml2 for iOS.
- `@crossbind/plugin-rollup` binds an app's headers for the target the build makes.
- A page's download in an Android app keeps the name the page gave it.
- `crossbind app` names the package `vite` resolves to where that package has no command.
- Under a Node.js older than 26, a missing `@crossbind/bridge-tools` names the Node.js needed and the one running.
- `create-crossbind`'s Expo template takes its versions from Expo's own template of the SDK, as `create-crossbind`
  alone has since `2.0.0-beta.71`.

### Known limitations

- Conan packages come from ConanCenter only and have no WASI builds. An option a recipe gives no default and drops
  for a target is read as one the recipe does not have.
- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does
  not accept that installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.69

All 345 public workspace packages share 2.0.0-beta.69, with builds pinned to toolchain image family 1.0.20.

### Highlights

- The CLI, generator, plugins, extensions, native ports and examples share one npm version,
  `2.0.0-beta.69`, so a project can upgrade its crossbind packages together.
- Builds use the verified digests of toolchain image family `1.0.20`. The images carry Node.js
  26.13.0, the updated SWIG embind module and the refreshed Debian base. The SWIG module now
  explicitly places generated bridges under the SWIG library's terms; its bridge output is unchanged.

### Breaking changes

None in the crossbind API.

### Migration notes

- Upgrade the crossbind packages a project uses to `2.0.0-beta.69`, including its plugins,
  extensions and ports.
- Use Node.js 26 or later on the host; `.nvmrc` pins 26.13.0. Builds pull the new toolchain images
  automatically when their pinned digests are not already available locally.

### Fixes

- Toolchain source downloads retry transient connection failures and HTTP 429/5xx responses.
  Android app assembly also retries transient download failures, and the release scans retry Trivy
  setup. Integrity and compilation failures still stop the build.

### Known limitations

- The Node.js wasm `fsync` workaround reaches the operating system but does not force data to disk.
- The Windows NSIS installer downloads WebView2 when it is missing, so the Microsoft Store does
  not accept that installer.
- The Android app image's Gradle and Android build tools still carry the Guava issue tracked in
  `docs/known-issues.md`, under the existing scan exception until 15 December 2026.

## 2.0.0-beta.68

crossbind app publish puts an app on Google Play's test tracks and on TestFlight, from a terminal or from CI, and crossbind app dev opens an iOS app on a physical iPhone or iPad; an Android release ships its libraries stripped, with their debug symbols for Google Play.

### Highlights

### Publishing to the stores

- `crossbind app publish -p android` builds the Android app with the next versionCode Google Play takes and releases
  its bundle on a track: the internal one unless `--track` names another, out at once unless `--draft`. An app Play has
  never released takes a draft alone, which Play Console rolls out once.
- On a terminal the Android publish signs in with a Google account, through crossbind's own OAuth client with the Play
  Developer scope alone, and the system keychain keeps the sign-in. A service account
  (`CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`) or its JSON key (`CROSSBIND_GOOGLE_PLAY_KEY`) set by hand still wins, and
  `CROSSBIND_GOOGLE_PLAY_TOKEN` takes an access token, as Workload Identity Federation makes one in CI with no key.
- `crossbind app publish -p ios` archives the iOS app and uploads it to App Store Connect, whose TestFlight hands it to
  testers. The archive is unsigned, then signed ad hoc with its entitlements, so it takes no development certificate,
  profile, registered device or account; the upload signs it for distribution with the account Xcode is signed in to,
  or with the App Store Connect key `CROSSBIND_APPLE_API_KEY` names, and Xcode numbers the build. Where App Store
  Connect has no app yet, the publish registers the bundle id, so the site's form for a new app lists it.
- Required reason API without its reason in an iOS app's privacy manifest stops the publish before the upload. Hermes'
  dSYM, downloaded once from Maven Central and pinned by its SHA-256, goes into the archive, and the host and the
  project's own code compile with `-g`, so crash reports show functions and lines.
- On a terminal both publishes set up what is missing as they go, such as `app.id` in `crossbind.config.js` or the
  upload key, and wait while their user does what only Play Console or App Store Connect does; in CI they name every
  missing piece at once.
- `crossbind app upload-key` makes this machine's Android upload key with the android-app image's keytool, so no JDK
  is needed, and keeps its password in the system keychain: macOS Keychain, Windows DPAPI or Linux's Secret Service.
  `--use` takes a key you have. A release build signs with it where the environment names no key.
- For CI, `CROSSBIND_APPLE_API_KEY`, `CROSSBIND_GOOGLE_PLAY_KEY` and `CROSSBIND_ANDROID_KEYSTORE` take a key's text, or
  a keystore's base64, as CI secrets come, and `CROSSBIND_APPLE_API_KEY_ID` may be left out where the key's file keeps
  the name App Store Connect gives it. The "From CI" section of `docs/api/app.md` has GitHub Actions workflows for both
  stores, which crossbind's own CI runs on main.
- `app.encryption` answers App Store Connect's export compliance question for every build, and `app.privacy` gives
  Apple's reasons for the required reason API an app calls, as its privacy manifest. `CROSSBIND_APP_BUILD_NUMBER`
  numbers an iOS build and sets an Android versionCode.
- An Android release ships its libraries stripped, its packages' shared libraries too, and keeps them as linked in the
  `-android-symbols.zip` beside its bundle, the native debug symbols Google Play takes. `app publish` uploads it with
  the bundle, so a crash in Play Console shows functions and lines.

### Development on a phone

- `crossbind app dev -p ios --device` opens an iOS app on the iPhone or iPad connected, or on the one `--device` names,
  rather than in the Simulator. Xcode signs it for the app's team, a free Apple Account's Personal Team too, and
  devicectl installs and opens it: a page edit reloads it, a native edit rebuilds and reopens it, its console shows in
  the terminal, and closing it ends the session.
- A phone on its cable reaches the dev server through the cable, with no Wi-Fi, and the dev server listens on that one
  address. The first run pairs the phone with the Mac, and names Developer Mode, a free team's trust or a bundle id
  another team holds where one of them stands in the way.

Reference: `docs/api/app.md`.

### Breaking changes

None.

### Migration notes

- Four packages move to 2.0.0-beta.68: `crossbind`, `@crossbind/plugin-vite`, `@crossbind/core-app-host` and
  `@crossbind/port-openssl`. The others stay on 2.0.0-beta.67, whose ranges take the new ones, so upgrading `crossbind`
  and `@crossbind/plugin-vite` is enough.

### Fixes

- A failed command's whole output reaches a pipe before crossbind exits. A failed link's output was cut at about
  64 KiB, before the linker's error, and on macOS none of it reached the pipe.
- The required reason API scan of an iOS build reads the archives with Xcode's `nm`, past the bitcode Rust's standard
  library embeds; a GNU `nm` on the PATH, or Xcode 26.6's, stopped the build.
- A macOS build with `CROSSBIND_APPLE_API_KEY` set and no signing identity no longer stops.
- `@crossbind/port-openssl` takes the system libraries a Windows addon links from the `libcrypto.pc` its win32 package
  ships, rather than a copy, so they follow OpenSSL's own list, as 4.1.0's bcrypt.

### Known limitations

- `app dev --device` has been run on an iPhone on iOS 27 on its cable with a paid team; a free Personal Team and a
  phone on Wi-Fi have been run by hand, not through the command. devicectl serves iOS 17 and later, and iOS 16 has not
  been tried. CI has no phones.
- `app publish -p ios` stops at TestFlight: the App Store's review and release stay App Store Connect's. Cloud signing
  with an App Store Connect key takes an Admin key.
- expat's CVE-2026-115506 and libjpeg-turbo's OSV-2026-1068 stay open in the ports. libjpeg-turbo 3.2.1, out on
  27 October, carries the record's fix commit and the three fixes the port backports; the port moves to it in a later
  release.
- In wasm, libcurl's own engine has no sockets: `curl_multi_init` returns a handle, but its transfers cannot connect.
- Developer ID signing and notarization have not been run with a real Developer ID yet, nor Windows signing with a
  cloud key service.
- On the desktop, one window. Linux, Windows and Android apps build in Docker.
- `fsync` in a Node.js wasm build reaches the operating system, not the disk.

## 2.0.0-beta.67

Desktop apps get a tray icon with its menu, the system's notifications, the trash, relaunch, sleep and wake events and copyright and category metadata, and no longer load a planted DLL on Windows, let a page read the clipboard without a gesture or take an update from another signer; the toolchain images move to 1.0.18, with Emscripten 6.0.13.

### Highlights

### Apps

- `tray.set({ tooltip, menu })` from `crossbind/app` puts a desktop app's icon in the macOS menu bar, the Windows
  notification area or a Linux status tray, with a tooltip and a menu of `menu.set`'s items without roles or
  accelerators, and `tray.remove()` takes it away. A click of an item with an id is the event `menu`, a click of the
  icon that opens no menu the event `tray`. On Linux the icon is a StatusNotifierItem, so the app needs no extra
  library; where no tray runs, as on GNOME without its AppIndicator extension, `tray.set` rejects and says so.
- `notification.show({ title, body })` shows one of the system's notifications, and a click on it is the event
  `notification`. macOS asks its user first, and Windows shows it as one of its own.
- `shell.trash(path)` moves a file or folder to the system's trash: what is inside the app's data, cache and logs
  folders, and what a dialog picked during this run. Where a volume has no trash the call fails, and nothing is deleted
  for good. Native code gets `trash()` from the C++ header `crossbind/app.h`, without that scope.
- `app.relaunch()` ends a desktop app as `app.quit()` does and opens it anew; a development session refuses it. Native
  code gets `relaunch()`.
- A desktop page hears the system going to sleep as the event `suspend`, and its waking as `resume`.
- `app.copyright` is the line a macOS app's About panel and a Windows executable's details show, and `app.category`,
  one of Apple's app categories such as `developer-tools`, files the app under macOS's categories and in a Linux menu.

### Ports

- A recipe's `patches` apply upstream fixes to the source it downloads, with `git apply` and before `replaceList`; one
  that does not apply stops the build. Through them zlib takes two fixes for heap buffer overflows when a non-blocking
  `gzwrite` fails (CVE-2026-76844, CVE-2026-85091), libjpeg-turbo three memory safety fixes (CVE-2026-75466 among
  them) and expat the fix for CVE-2026-113351.
- curl moves to 8.23.0 and OpenSSL to 4.1.0, whose WASI build leaves out DTLS, as it already left out QUIC.

### Images

- The pinned toolchain images move to 1.0.18. The web image carries Emscripten 6.0.13 with crossbind's embind overload
  patch. npm's vendored undici moves to 6.29.1 (CVE-2026-109869), Debian's Brotli to 1.1.0-2+deb13u1 (CVE-2026-111497)
  and the linux image's musl sysroots to musl 1.2.5-r24 (CVE-2026-107891).

Reference: `docs/api/app.md`, `docs/api/crossbind-build.md`.

### Breaking changes

- A desktop page reads the clipboard only on its user's gesture: on Windows the host allows such a read, on macOS
  WebKit shows its Paste menu and on Linux WebKitGTK asks the host. A read without a gesture gets nothing, and on Linux
  script cut and copy need a gesture too.
- `shell.openPath` and `shell.revealInFolder` refuse a path that contains `.` or `..`, as `shell.trash` does: the
  system follows a link before a `..`, so such a path leads somewhere other than where it reads.
- A signed app takes an update only from its own signer. On macOS the update must meet the running app's designated
  requirement; on Windows its setup program needs an Authenticode signature that Windows trusts, with the common name
  of the app's own certificate, and an app whose own signature Windows does not trust, such as a self-signed one,
  refuses every update. An app signed ad hoc on macOS, an unsigned app and a Linux app take any update their
  `app.updater` key signed, as before.
- Emscripten 6.0.13's WasmFS has no `FS.analyzePath` or `FS.findObject`, so wasm code that calls them breaks.

### Migration notes

- A runner started or deployed with beta.66 serves the 1.0.16 images, so builds stop with a toolchain mismatch: run
  `crossbind runner delete` and `crossbind runner start` again, or rerun `crossbind runner init` and redeploy.
  crossbind cloud runs the images of the current release, so there a build from beta.66 stops the same way until
  crossbind is upgraded.
- Code that asked `FS.analyzePath(path).exists` calls `FS.stat(path)`, which throws for a path that does not exist.
- A page reads the clipboard from a handler of its user's input, such as a click.

### Fixes

- A Windows app loads the system DLLs it imports, such as `version`, `winhttp` and `wintrust`, from System32 alone, so
  a DLL of the same name next to it, as in a Downloads folder, no longer runs inside it.
- A Windows app keeps its WebView2 profile under `%LOCALAPPDATA%`, in a folder named after its `app.id`, not in a
  roaming folder that every app with the same executable name shared; the profile of an earlier release moves there on
  first launch.
- The Windows setup program runs the WebView2 bootstrapper it downloads only when Microsoft's Authenticode signature on
  it is valid.
- A Windows update removes the URL schemes an earlier release registered and this one no longer lists, and the
  uninstaller removes every scheme of the app; a scheme another app took over keeps its key.
- A dependency that `crossbind.overrides.js` rebuilds is rebuilt again when its package's version changes, so a port
  release that adds a patch no longer leaves the old build linked.
- A `-standalone-wasi` package's SBOM and `THIRD-PARTY-LICENSES.md` list what its binary links in on WASI, such as
  wasi-libc and the LLVM runtimes, not the library alone.
- The Expo guide and the plugin README install `metro-config`, whose `mergeConfig` their `metro.config.js` takes;
  `expo/metro-config` exports none.
- The Expo template asks for caret ranges and ships no lockfile or npm overrides, like the other templates; the
  Electron template asks for Electron 45.

### Known limitations

- The tray and notifications have been clicked in CI with the messages Windows sends and against a Linux tray and
  notification server of the run's own; nobody has looked at the icon in a real KDE, GNOME or Windows tray yet, at a
  notification shown, or at macOS's question for notifications.
- A clipboard read on a click has been measured on Windows alone. On Windows CI checks that an update without the
  app's signature is refused; one by the same signer passing has not been run, and revocation is not checked.
- The sleep and wake events have been checked on Windows, with the messages Windows sends, not on macOS or Linux; a
  Windows machine with Modern Standby may send neither, and a Linux system without logind sends none. A trash on a
  drive without one has not been tried.
- expat's CVE-2026-115506 and libjpeg-turbo's OSV-2026-1068 stay open: neither has a fix that applies to the pinned
  release yet.
- In wasm, libcurl's own engine has no sockets: `curl_multi_init` returns a handle, but its transfers cannot connect.
- Developer ID signing and notarization have not been run with a real Developer ID yet, nor Windows signing with a
  cloud key service.
- On the desktop, one window. Linux, Windows and Android apps build in Docker.
- `fsync` in a Node.js wasm build reaches the operating system, not the disk.

## 2.0.0-beta.66

Apps install, sign and update themselves, call back and forth with their page, keep one instance, open their own links and use the camera, microphone and location, with menus, window options and message dialogs; the toolchain images move to 1.0.16, whose windows image builds and signs Windows setup programs.

### Highlights

### Apps that ship

- `crossbind app build` writes an installer beside each desktop app: on macOS a disk image, `dist/my-app.dmg`; on
  Linux a Debian package, `dist/my-app-linux-x64.deb` and its arm64 twin, which apt installs with WebKitGTK; on Windows
  a setup program, `dist/my-app-win32-x64-setup.exe` and its arm64 twin, which installs for the user without an
  administrator and fetches the WebView2 Runtime where the system has none.
- With `CROSSBIND_APPLE_SIGNING_IDENTITY` a macOS app is signed with a Developer ID in the hardened runtime, and with
  an App Store Connect API key (`CROSSBIND_APPLE_API_KEY`, `CROSSBIND_APPLE_API_KEY_ID`, `CROSSBIND_APPLE_API_ISSUER`)
  notarized and stapled too. With `CROSSBIND_WINDOWS_SIGNING_STORETYPE` and the key it names, jsign signs a Windows
  app, its setup program and its uninstaller with Authenticode and a timestamp, from a key file or a cloud key service.
- `app.updater: { url, publicKey }` makes a desktop app update itself. `crossbind app updater-key` makes the key pair,
  and with `CROSSBIND_UPDATER_PRIVATE_KEY` the build signs each update with Ed25519, over the app's id, platform,
  architecture and version and the file's SHA-512. The page calls `updater.check()` and `updater.install()` from
  `crossbind/app` when it decides to; the app then quits and opens the new version.
- `app.icon` names one square PNG, from which the build makes every platform's app icon.

### The page and the app

- `crossbind/app` gives the page dialogs (`dialog.open`, `dialog.save`, `dialog.message`), the shell
  (`shell.openExternal`, `shell.openPath`, `shell.revealInFolder`), `app.paths()`, `app.quit()` and the app's events,
  and the C++ header `crossbind/app.h` gives the app's own code the same. The page reaches less than the C++:
  `shell.openPath` opens nothing unless `app.openPath` lists the place.
- A function the page passes to native code can be called later, and the app's C++ sends events with
  `crossbind::app::emitEvent`, which the page hears through `events.on`.
- `menu.set(menus)` gives a desktop app its menus, with accelerators, enabled and checked states, submenus, separators
  and standard roles; their clicks come as the event `menu`.
- `app.singleInstance: true` keeps a desktop app to one instance: a later launch hands its arguments and folder over,
  and the page hears it as the event `second-instance`.
- `app.urlSchemes` names the schemes whose links open the app, on every platform; the page reads them with
  `app.launchUrls()` and hears later ones as the event `open-url`.
- `app.window` takes `maxWidth`, `maxHeight`, `fullscreen` and `backgroundColor`, and the page's
  `element.requestFullscreen()` fills the screen on the desktop.
- `app.permissions: { camera, microphone, location }` lists the devices the page may use through `getUserMedia()` and
  `navigator.geolocation`, each with the reason the system shows. On macOS, where WebKit gives a page no location, the
  host answers `navigator.geolocation` from CoreLocation.
- `dialog.message()` shows the platform's own message dialog with up to three buttons, everywhere an app runs.
- A download the page starts, of a `Blob` or a `data:` URL, asks where to save on macOS, iOS and Android.

### Images

- The pinned toolchain images move to 1.0.16. The windows image carries NSIS, which builds the setup programs, and
  jsign, which signs them; Node.js moves to 24.22.1.

Reference: `docs/api/app.md`.

### Breaking changes

- A Windows app's page no longer gets the camera, the microphone or the location through WebView2's own question: it
  gets those that `app.permissions` lists, and no other.

### Migration notes

- A runner started or deployed with beta.65 serves the 1.0.15 images, so builds stop with a toolchain mismatch: run
  `crossbind runner delete` and `crossbind runner start` again, or rerun `crossbind runner init` and redeploy.
- A Windows app whose page uses the camera, the microphone or the location lists them in `app.permissions`, each with
  its reason.

### Fixes

- A macOS app has the app, Edit, View and Window menus, so ⌘C, ⌘V and ⌘Q reach it.
- The page's `alert()`, `confirm()` and `prompt()` show on macOS, iOS and Android, where they returned at once before.
- On Android a file input opens the system picker, and Back walks the page's history before it leaves the app.
- On iOS a download no longer replaces the page.
- The page of a macOS app whose window was hidden, as behind a locked screen, stopped for good while one of its calls
  waited; on macOS 14 and later it keeps running.
- A desktop app that cannot start says why in a message box.
- A Windows app's WebView2 takes `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS`, as WebView2's own loader passes it on.

### Known limitations

- Developer ID signing and notarization have not been run with a real Developer ID yet, and Windows signing has been
  measured with a throwaway key, not yet with a cloud key service. An update is checked against its Ed25519 key alone,
  not yet against the app's Apple or Authenticode signature.
- The Windows setup program's install of the WebView2 Runtime, for a system that has none, has not been measured. On
  Windows the file and message dialogs and the shell functions are built, not measured yet.
- On the desktop, one window. Linux, Windows and Android apps build in Docker.
- On macOS no position from CoreLocation has reached a page in a measurement yet; neither has a link opened an iOS
  app, nor has an app that lists the location been through App Store review.
- Of several downloads a page starts at once, WebKit keeps the last.
- `fsync` in a Node.js wasm build reaches the operating system, not the disk.

## 2.0.0-beta.65

Builds apps for macOS, Linux, Windows, iOS and Android on crossbind's own host, the page in the system webview and the bindings native on Hermes, with `crossbind app dev` and `crossbind app build`; moves the toolchain images to 1.0.15 and fixes module globals in worker mode, Rust panics in Node.js addons and page reloads in Vite dev.

### Highlights

### Apps on crossbind's own host

- `target: { runtimeEnv: 'app' }` makes a Vite project an app: its page runs in the system webview, and its C++ and
  Rust run natively in the app's own process, in Hermes, with no Node.js and no browser engine of its own. The page
  calls the module as a web build that runs its module in a worker does: `initNative()`, then every call awaited.
  Add `@crossbind/core-app-host@beta` and `@crossbind/plugin-vite@beta` next to `crossbind`, or scaffold one with
  `npm create crossbind@beta -- my-app Desktop App`. Reference: `docs/api/app.md`.
- `crossbind app dev` opens the app on Vite's dev server: an edit to the page reloads it, an edit to native code
  rebuilds the host and opens the app again, and the page's console shows in the terminal. `crossbind app build` writes
  the finished app. `-p` names the platform, `macos`, `linux`, `windows`, `ios` or `android`, and Vite's own options
  pass through.
- macOS: `dist/my-app.app`, signed ad hoc; the sample is 1.8 MB zipped.
- Linux: `dist/my-app-linux-x64/` and `dist/my-app-linux-arm64/`, each with its `.tar.gz`, on a Mac as well. It runs
  on the system's WebKitGTK 4.1.
- Windows: `dist/my-app-win32-x64/` and `dist/my-app-win32-arm64/`, each with `my-app.exe` and its `.zip`, on a Mac or
  a Linux machine as well. It runs on the system's WebView2 Runtime, with no DLL beside it.
- iOS: `dist/my-app-ios/`, an Xcode project with the app prebuilt in it; `app: { id, team }` in `crossbind.config.js`
  names its bundle id and Apple team. During development the app runs in the Simulator.
- Android: `dist/my-app-android/`, a Gradle project, packaged with no JDK or Android SDK on the machine into
  `dist/my-app-android.apk`, and with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and
  `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name into `dist/my-app-android.aab` too. During development the app runs on the
  attached device or emulator.
- The webview loads the app's own page alone, links the user follows open in the default browser, and every call
  carries a token the page's top frame alone gets. `crossbind licenses -e app` lists what an app carries beside its
  packages, with `--platform linux`, `win32`, `ios` or `android` for that platform's app, and `--notices` writes them
  to ship with it.
- The host runs React Native's Hermes, release `250829098.0.17`: macOS and iOS builds download it once into
  `~/.crossbind/hermes/`, and Linux, Windows and Android apps build in crossbind's images, which carry it.

### Ports and images

- The pinned toolchain images move to 1.0.15. The new `android-app` image packages Android apps offline; the `linux`
  image carries WebKitGTK's headers and libraries and Hermes for a Linux app's host, and the `windows` image Hermes and
  the WebView2 SDK's headers for a Windows app's.
- A port recipe can name `getMirrors(version)`, other https URLs that serve the same source archive: a download that
  fails at `getURL` tries each mirror, checked against the same sha256. libiconv names the GNU mirrors.

### Breaking changes

None.

### Migration notes

- A runner started or deployed with beta.64 serves the 1.0.13 images, so builds stop with a toolchain mismatch: run
  `crossbind runner delete` and `crossbind runner start` again, or rerun `crossbind runner init` and redeploy.

### Fixes

- In worker mode, a C global the module exposes, and a vector the module keeps, stay usable after the page lets its
  handle go; they failed with `Cannot pass deleted object as a pointer of type NativePointer`.
- A panic in an app's Rust crates throws a JavaScript exception in a Node.js addon instead of ending the process. A
  wasm build still aborts, as its standard library does.
- In `vite` dev, an edit to a page source that imports a header reloads the page again; since beta.63 it did nothing.
- libiconv's source downloads from the GNU mirrors when kernel.org fails.

### Known limitations

- Apps: Vite only, one window of 1024 × 768 on the desktop, and no app icon on iOS or Android yet. A JavaScript function
  cannot be passed to the module.
- A macOS app's ad hoc signature opens it on the Mac that built it, and a Windows app is not signed, so SmartScreen
  warns about it once it is downloaded: Developer ID, notarization and Authenticode signing are not wired yet.
- Linux, Windows and Android apps build in Docker (`RUNNER=DOCKER_RUN` or `DOCKER_EXEC`). A Linux app needs WebKitGTK 4.1,
  release 2.40 or later; an Android app Android 13 and Android System WebView 116 or later; an iOS app iOS 15.1, arm64
  alone.
- Building or developing a Windows app on a Windows machine has not been measured yet, and a Windows app that cannot
  start, for want of the WebView2 Runtime or its `resources` folder, exits without a message.
- `fsync` in a Node.js wasm build reaches the operating system, not the disk.

## 2.0.0-beta.64

Serves HTTP from WASI 0.3 components with `-e http`, frees what JavaScript owns when the garbage collector reclaims its handle, pins an app's crates in `crossbind.cargo.lock`, runs the account commands outside a project and renames `runner stop` to `runner delete`.

### Highlights

### HTTP services on WASI

- `crossbind build -p wasi -e http` links the app into a component that exports
  `wasi:http/handler@0.3.0`, such as `dist/app-wasi-wasm32-st-release.http.wasm`, which
  `wasmtime serve`, Spin 4 and wasmCloud call once per request. The app defines one function from
  the header `crossbind/http.h`, `crossbind::http::handle(Request)`: the method, authority, path,
  query, headers and whole body of the request in, a status, headers and body out.
- The WASI 0.3.0 WIT and the bindings generated from it ship with crossbind, so a build needs no
  wit-bindgen. An exception out of `handle` answers 500 and logs a line to stderr, a body that does
  not fit in memory answers an error instead of trapping the instance, and each request runs on a
  1 MiB stack. Reference: `docs/api/wasi.md`.

### Memory freed when JavaScript lets go

- Wherever the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker,
  Node.js, and React Native 0.88 and later), the garbage collector frees what JavaScript owns: a
  value a function returns by copy, a `std::vector`, a vector `toVector` builds and an instance of
  a Rust struct made with `new`, besides a C++ object made with `new`. Before, only that last one
  was freed, and only on the page thread; a vector a worker returned leaked with no handle to free
  it.
- Class declarations gain `delete()`, which frees an object at once. Call it on an object that holds
  a lot of memory or a resource, and on React Native before 0.88, whose Hermes has no
  `FinalizationRegistry`. Reference: `docs/api/lifecycle-and-types.md`.

### Crates pinned like Conan packages

- The first build that links an app's Rust writes `crossbind.cargo.lock` next to
  `crossbind.config.js`. It pins every crate the build links, the ones in `cargoDependencies` and
  the ones they depend on, so a fresh checkout no longer resolves newer releases. Commit it, and
  delete it to resolve every version again. Reference: `docs/api/rust.md`.

### CLI

- `crossbind login`, `logout`, `usage`, `account delete`, `config` and `--version` work outside a
  project; they read only `~/.crossbind.json` and `~/.crossbind/credentials.json`.
- `crossbind build --bind-imports` also binds what the app's JavaScript imports into a browser
  build, as a Node.js build always does, and writes `browser/imports.json` to the output folder:
  each bound file, the specifiers that name it and its names, for a page that resolves those
  imports itself.

### Expo SDK 58

- `npm create crossbind@beta -- my-app Expo` scaffolds an Expo SDK 58 app on React Native 0.88.

### Ports and images

- SQLite 3.54.1.
- The pinned toolchain images move to 1.0.13: Node.js 24.22.0, Rust 1.99.1 and Debian's curl
  security update.

### Breaking changes

- `crossbind runner stop` is now `crossbind runner delete`, since it always removed the container,
  while `crossbind docker stop` only stops one. The local runner's container is now
  `crossbind-local-runner-web` (and `-android`, `-linux`, `-windows`) instead of the name
  `runner init` gives deployed runners.
- Objects JavaScript owns are freed when their handles are collected: now also values returned by
  copy, vectors and Rust objects, and every object in worker mode and on React Native 0.88 and
  later. C++ code that keeps a pointer or reference to one after the call returns must take it as
  a `std::shared_ptr`, or it reads freed memory once JavaScript lets go.

### Migration notes

- Replace `crossbind runner stop` with `crossbind runner delete`. It also removes a runner an older
  crossbind started under the old name.
- A runner started or deployed with beta.63 serves the 1.0.12 images, so builds stop with a
  toolchain mismatch: run `crossbind runner delete` and `crossbind runner start` again, or rerun
  `crossbind runner init` and redeploy.
- Commit the `crossbind.cargo.lock` the first build writes in a project that links Rust crates.
- The first build after the upgrade regenerates every interface and bridge.

### Fixes

### Bindings and runtime

- A constant a header takes from an include, such as zlib's `MAX_WBITS` from `zconf.h`, no longer
  fails SWIG with a syntax error when the app imports it.
- An imported constant whose value has a cast binds as the number the compiler makes of it:
  Expat's `XML_TRUE`, curl's `CURLAUTH_ANY` and `CURL_ZERO_TERMINATED`, OpenSSL's
  `ENGINE_METHOD_ALL`. A cast to a pointer, such as `SQLITE_TRANSIENT`, stays unbound with a note.
- Macro, alias and variadic bindings take a JavaScript callback for a function pointer, so
  `iconvlist` takes one as `libiconvlist` does.
- `fsync` and `fdatasync` on a host file no longer abort a Node.js wasm module, so SQLite commits to
  a database on disk.
- `FS.writeFile` honours `{ flags: 'a' }` and `{ mode }`, and edge builds export `FS`.
- A changed `env` value relinks a wasm build, and an app's own `env` value wins over the same key
  from its dependencies.
- embind-jsi's `toVector` takes a vector class by name, as the wasm runtime's does.

### Builds

- The first build after an upgrade no longer fails on a CMake tree configured from the previous
  version's source directory; crossbind starts the tree afresh.
- `crossbind licenses --package` keeps the indentation of the manifest it writes.
- The `excludedDependencies` notice names the override that excludes a dependency,
  `{ exclude: true }`.

### React Native

- An app that does not list `@crossbind/core-embind-jsi` itself configures under Gradle 9: the
  plugin finds the package where Node.js resolves it and warns when it is missing.

### Ports

- `@crossbind/port-openssl` sets `CURL_CA_BUNDLE` to the CA certificates it ships on Android, iOS,
  macOS, Linux and Windows, so GDAL and the curl tool verify HTTPS servers against them without the
  app naming the file; a libcurl caller passes its value as `CURLOPT_CAINFO`. An app's own `env`
  names other certificates, and a value already in the environment wins.

### create-crossbind

- A scaffolded library's README names the new package instead of the template's sample.

### Known limitations

- `-e http`: no outgoing requests (`wasi:http/client`), no streamed bodies or trailers, and the
  `data` and `env` of dependencies such as PROJ, GDAL and OpenSSL reach no component. While a
  request body is still arriving, its instance starts no other request, so a slow upload delays the
  requests the host gives that instance. Besides the `wasi:http/service` imports, the component
  imports the `wasi:cli` interfaces wasi-libc uses, which a host offering only the world's imports
  rejects.
- `fsync` in a Node.js wasm build reaches the operating system, not the disk.
- React Native before 0.88 frees an object only on `.delete()`.

## 2.0.0-beta.63

Makes only the binaries a build names and links native executables, adds the linuxmusl platform and ready-made Node.js packages, imports C and C++ packages from ConanCenter, runs toolchain steps on a remote runner or, after `crossbind login`, on crossbind cloud, binds only the functions an app imports, and brings the C++ to Expo web and Electron.

### Highlights

### Build what you name

- `crossbind build -e` makes binaries only for the runtime environments it names: `browser`,
  `edge`, `node`, `native` or `wasi`, several separated by commas, or one `target.runtimeEnv` in
  `crossbind.config.js`. The Vite, Webpack, Rspack and Rollup plugins choose `browser` themselves
  and React Native links the archives, so projects built through them need no change.
- `-e native` links the project's `main()` (from `src/native`) with its dependencies into one
  executable per platform and architecture, such as `dist/app.linux-x64`. A `linuxmusl`
  executable is fully static and runs on any Linux; a `linux` one needs glibc 2.28, a macOS one
  macOS 11 and a Windows one Windows 10, each with the C++ runtime linked in.
  `npm create crossbind@beta -- my-app Native Executable` scaffolds one.
- The prebuilt archives of every library crossbind builds, the ports included, link in a C or C++
  build that is not crossbind: pkg-config files resolve through `${pcfiledir}`, `*-config` scripts
  find their prefix, libtool `.la` files are gone and dependencies are named by library. C++
  packages need clang with libc++ 19 or later on Linux. Reference: `docs/api/native.md`.

### Linux on musl and ready-made Node.js packages

- `-p linuxmusl` builds Node.js addons and executables for musl, x64 and arm64; an addon loads on
  Alpine 3.21 and newer. Every port family gains a `-linuxmusl` package, and `-p host` picks
  `darwin`, `win32`, `linux` or `linuxmusl` for the machine the build runs on.
- Every port has a `-standalone-napi` package, such as `@crossbind/port-zlib-standalone-napi`, that
  installs with no build and no Docker: npm picks the matching addon among eight platform packages
  (darwin, linux, linuxmusl and win32, arm64 and x64). Twelve ports also ship their command-line
  tools as WASI commands in a `-standalone-wasi` package, such as `curl-wasi` in
  `@crossbind/port-curl-standalone-wasi`.

### Node.js without a bundler

- `crossbind build -e node` writes one ES module per runtime binary (`dist/node/napi.mjs`,
  `dist/node/wasm.mjs` and `dist/edge/wasm.mjs`) and Node.js module hooks that serve an app's
  native imports from it: headers, a package's headers, `conan:` headers, the app's own `.rs` files
  and `cargo:` crates. A deployed app starts with `node --import ./dist/node/napi.register.mjs`.
- `node --import crossbind/node/dev` builds the machine's binary before the app starts whenever its
  native sources, config or native imports changed, also under `node --watch`.
- Rust packages, the app's own `.rs` files and `cargo:` imports link into Node.js addons for Linux
  (glibc and musl) and Windows, x64 and arm64, as they already did on macOS.

### `conan:` imports

- Declare packages from ConanCenter under `conanDependencies` in `crossbind.config.js` (a version,
  a Conan range or `{ version, options }`), then import a header such as `conan:zlib/zlib.h` or
  include the package's headers from your own. crossbind builds each package from source with its
  own toolchains and links it statically: web builds (wasm32 and wasm64, single- and
  multithreaded), React Native on Android and iOS, and Node.js addons for Linux, macOS and Windows.
- The first install writes `conan.lock` next to `crossbind.config.js`; commit it. Each import is
  typed, and `crossbind licenses` lists every package with its recipe's license, source and
  SHA-256. Reference: `docs/api/conan.md`.

### Smaller bindings, and more of C bound

- A header of a dependency, a port or a `conan:` package binds the free functions the app imports
  from it by name, besides all its classes and enums, and the library code only the other
  functions reach is linked out. On the site's JavaScript-only demos the wasm shrinks by 40% for
  OpenSSL, 47% for GEOS, 11% for zlib and 4% for GDAL. Dev servers bind a newly imported function
  when the file is saved.
- Function-like macros, macros naming a function, variadic functions and mutable globals bind when
  the app imports them by name: `deflateInit2(...)`, `iconv_open(...)`,
  `TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`, and `_libiconv_version` as a handle to
  its storage. Rule 10 of `docs/api/cpp-binding-rules.md` has the details.

### Remote runner

- crossbind runs its toolchain steps (C++ builds, cargo, Conan) on a runner instead of the local
  Docker: `crossbind config set RUNNER REMOTE` and
  `crossbind config set REMOTE_URL_WEB https://…` (also `_ANDROID`, `_LINUX` and `_WINDOWS`, or
  `REMOTE_URL` for every image), with the token in `CROSSBIND_TOKEN` or a per-image
  `CROSSBIND_TOKEN_WEB`.
  `CROSSBIND_RUNNER` overrides `RUNNER` for one build.
- `crossbind runner start` runs one on this machine's Docker, and
  `crossbind runner init fly|cloudflare|cloudrun|azure` writes a folder ready to deploy to Fly.io,
  Cloudflare Containers, Google Cloud Run or Azure Container Apps.
- Only native inputs travel, content-addressed, so an edit uploads only the changed file, and a
  file over 16 MB goes in resumable parts. Reference: `docs/api/remote-runner.md`.

### crossbind cloud

- `crossbind login` signs in to crossbind cloud with GitHub, through the device flow and without
  asking for any permission. `crossbind usage` shows this month's build minutes by image and the
  playground's compiles left today; `crossbind logout [--all]` signs out, and
  `crossbind account delete --yes` deletes the account.
- Under `RUNNER=REMOTE`, a machine that names no runner address builds on crossbind cloud once
  signed in: a runner of your own per toolchain image, with 60 build minutes a month. `CLOUD_URL`
  (or `CROSSBIND_CLOUD_URL`) names another cloud. Reference: `docs/api/remote-runner.md`; what is
  kept and for how long: https://crossbind.dev/privacy/.
- The playground at https://crossbind.dev/playground/ compiles a header and its source on crossbind
  cloud and runs the module in the page, with nothing to install.

### Expo web and Electron

- `@crossbind/plugin-metro` builds an Expo app's C++ to WebAssembly for its web platform:
  `expo start --web` builds it on first load, and `crossbind-metro prepare-web` and `export-web`
  stage and link the release build around `expo export -p web`.
- `examples/desktop-electron` is an Electron app whose main process loads its addon; a packaged
  app reads the addon's data from `app.asar.unpacked`. Every example is now a `create-crossbind`
  template.

### Ports, licenses and images

- OpenSSL 4.0.3, expat 2.9.0 and SQLite 3.54.0. SQLite release builds now use `-O2` instead of no
  optimization, which runs `speedtest1` twice as fast.
- libiconv builds its extra encodings, libjpeg-turbo ships the TurboJPEG API, and curl's wasm
  build sends requests through a fetch transport that follows curl's options and reports progress.
- `crossbind licenses` lists every dependency package that is not private, not only ports, and
  `crossbind licenses -e node --package` writes each package's LICENSE, SBOM and license field.
- The pinned toolchain images move to 1.0.12: musl sysroots, Rust 1.99.0 with the Linux and
  Windows targets, Conan 2.33 and refreshed Debian packages.

### Breaking changes

- `crossbind build` makes binaries only for the runtime environments it is asked for, with `-e`
  or `target.runtimeEnv`. With neither, it makes the archives only and says so.
- `export.bundle` is removed: a `crossbind.config.js` that still sets it stops with a message.
  Packages published with it, such as the beta.62 ports, still build as dependencies.
- A Node.js build writes `dist/node/napi.mjs`, `dist/node/wasm.mjs` and `dist/edge/wasm.mjs`
  instead of one `.h.cjs` entry per header.
- A function of a dependency's header that no source imports by name is no longer bound:
  `const m = await initNative(); m.GDALVersionInfo()` fails unless something imports
  `GDALVersionInfo`.
- A host wasi-sdk (`WASI_SDK_PATH`, `CROSSBIND_WASI_SDK_PATH`) applies under `RUNNER=LOCAL` only;
  with the default runner a WASI build uses the SDK in the image, as CI does.

### Migration notes

- Add `-e` to each script that runs `crossbind build` for a binary: `-e node` for a Node.js addon
  or a wasm module for Node.js, `-e browser` or `-e edge` for a wasm module built outside a bundler
  plugin, `-e wasi` for a WASI command and `-e native` for an executable. A project that makes one
  kind of binary can set `target.runtimeEnv` instead.
- Delete `export.bundle` from `crossbind.config.js`. A library that set `bundle: false` needs
  nothing else.
- In Node.js, import a Node-API package from its root or its `node/napi` entry and
  `await initNative()` before using its names, instead of importing one of its headers.
- Import each function you call from the header that declares it
  (`import { GDALVersionInfo } from '@crossbind/port-gdal/gdal.h'`), or take the header whole with
  `import * as`, which still binds every function.
- For a WASI build with your own wasi-sdk, run `CROSSBIND_RUNNER=LOCAL crossbind build -p wasi`.
- The first build after the upgrade regenerates every interface and bridge.

### Fixes

### Bindings and runtime

- Two pending calls of one bound function, or a call made again from a callback it ran, no longer
  free each other's arguments, which broke the heap silently in release builds.
- `_JSPI` calls run one at a time, so suspended calls no longer overwrite each other's C stack.
- Worker handles convert to JSON and to strings, worker objects share the module's channel, and
  logging a worker module no longer raises an error in Expo's web dev server.
- `FS.writeFile` replaces a file that exists.
- A debug build takes an enum member for an integer parameter, and its pthreads start from the
  main script.
- C function-pointer struct fields bind, and a callback's `const char *` followed by its length
  arrives as a handle that `readBuffer` reads exactly.
- Generated types read constructors, byte strings and literals.
- An app served from a subpath (Vite `base`, webpack `publicPath`) finds its runtime.
- A header installed twice is bound once, and SWIG reads the headers of a CMake package that ships
  its sources.

### Builds

- A newer or deleted native source rebuilds the library.
- Parallel builds take turns compiling in Docker, configure-based installs finish on Docker
  Desktop and keep the extracted source's file times, and source downloads retry with backoff.
- A binary publishes only into an output folder of its own, and a package's data comes only from
  packages that serve the target.
- A `RUNNER=LOCAL` build pulls no Docker image, and cargo refuses a runner it does not know.
- A remote request that never reached the runner, such as one whose name lookup failed for a
  moment, goes again up to twice.
- The bundler plugins build dependencies before they transform an import.
- Node.js addons of several packages run in one process, and on Windows a C++ `long` (zlib's
  `uLong` among others) crosses as a Number instead of failing with unbound types.
- WASI writes after `SEEK_END` land at the end of the file.

### React Native

- A failed native build fails `pod install` instead of surfacing later in the app build.
- A change to the runtime JavaScript rebuilds the Android bundle.

### Ports

- curl's wasm build no longer overflows a buffer on a long custom method, reports network and CORS
  failures instead of `CURLE_OK`, honours `FAILONERROR`, `MAXFILESIZE` and `TIMEOUT`, and calls
  the header callback. Only http and https work in this build.
- GDAL's single-threaded wasm build runs thread-pool jobs in place, LERC no longer writes
  uninitialized Huffman padding, SpatiaLite's WASI programs link, and libwebp links its mux and
  demux libraries.
- The GEOS npm packages are licensed LGPL-2.1-only.

### Known limitations

- Native executables: the Windows ones and the x64 macOS one are built and checked, not run.
  Nothing points an executable at a port's data, so set `GDAL_DATA` and `PROJ_DATA`. Rust packages
  make no executable.
- `conan:` imports: no WASI builds. Web and React Native builds link a package's own archives
  only; the system libraries and frameworks its recipe declares reach Node.js addons alone.
  Templates do not bind, and packages come from ConanCenter only.
- Remote runner: a desktop build also needs a web runner, because SWIG runs in the web image for
  every platform but Android. Cloudflare Containers built two to three times slower than a recent
  Mac's Docker, the first start after a deploy can take over four minutes, and some networks refuse
  `workers.dev` names, which a custom domain avoids. Cloud Run keeps the build tree in memory, and
  an Azure runner scaled to zero takes about 33 seconds to answer.
- Expo web: Metro does not watch the C++ sources, so reload the page after an edit, and a
  multithreaded build needs COOP/COEP from the production host.
- An import whose specifier is built from variables is not seen by the scan; import the functions
  by name or bind the header whole.
- Macros, variadic functions and globals take numbers, enums, booleans, strings and pointers only.
  A variadic call takes up to six extra arguments, and each variadic function adds about 25 KB to a
  wasm module.

## 2.0.0-beta.62

Builds native Node-API addons for macOS, Linux and Windows, imports single Rust modules with cargo:, binds struct fields and imported constants through SWIG, and moves to toolchain images 1.0.8.

### Highlights

- Builds a native Node-API addon from the same bindings as the wasm build:
  `crossbind build -p darwin`, `-p linux` or `-p win32` writes one `.node` file per architecture
  (arm64 and x64) and a loader that `require` and `import` both load. macOS addons build on a Mac;
  Linux and Windows addons build on any host with Docker, in the new `linux` and `windows`
  toolchain images. A Linux addon runs on glibc 2.28 or later and a Windows addon on Windows 10 or
  later, each with the C++ runtime linked in. On macOS, Electron's main process loads the same
  addon.
- Every `@crossbind/port-*` family gains macOS, Linux and Windows packages, such as
  `@crossbind/port-gdal-darwin`, `-linux` and `-win32`, with arm64 and x64 archives for native
  addons. Nothing from the build machine goes into them; the data a port needs, such as
  `GDAL_DATA` and `proj.db`, lands in `dist/data`, and a new `binary.addonFlags` target spec names
  the system libraries a port links (libxml2 for GDAL on macOS, Winsock and the certificate store
  for curl on Windows).
- Imports one module of a crate through a `cargo:` path such as `cargo:xxhash-rust/xxh3`. Rust
  bindings also carry `std::io` streams as classes, `Option` of
  64-bit integers and of byte or float slices, `NonZero` integers, `mut` parameters and fixed-size
  arrays.
- Binds C struct fields through SWIG, so the compiler resolves typedefs SWIG never read: numbers
  and strings by value, enums as their integer, data pointers as handles or instances.
- Binds the `#define` values and `const` globals an app imports from a header as module
  constants. Only the imported names are registered, so a header with thousands of macros costs
  nothing until one is used.
- Adds `readBuffer` and `writeBuffer`, which copy bytes to a `Uint8Array` and from any
  `ArrayBuffer` or view of one.
- Prints each binding the generator skips (a variadic function, a mutable global, a static
  method named `length`) with its header and line.
- Raises the pinned toolchain images to 1.0.8.
- Publishes every workspace package on one common version.

### Breaking changes

- `targetSpecs[].specs.cmake` must be an object such as `{ compileOptions: ['-O3'] }`. The array
  form was never read; it now stops the build with a message.

### Migration notes

- Replace a `specs.cmake` array with `specs.cmake: { compileOptions: [...] }`, and move CMake
  configure flags (`-D...`) into a recipe's `getBuildParams`.
- The first build after the upgrade regenerates every bridge and rebuilds each cargo package once.

### Fixes

- A never-built cargo dependency builds in one run, and a cargo archive built from an older
  embind-rs is rebuilt instead of linking stale glue or clashing with another archive.
- An interface copied from a package's `.i` is regenerated when that file changes or goes away.
- Debug wasm builds reject a 64-bit Number that is not a safe integer, as release builds do.
- Two or more `compileOptions` no longer fail CMake configure.
- Building OpenSSL from source (`--rebuild-deps`) runs `make all` before `make install`, so the
  install step no longer races on its own object files.
- The documentation shows the settings the build reads: `specs.binary.emccFlags`,
  `getBuildParams(target, depPaths, ext, buildPath)` and the wasm stack size, and no longer
  describes `LOG_LEVEL` or a `getSource` recipe hook.

### Known limitations

- Constants bind only for names imported from a header, so `crossbind build` output for Node.js,
  a plain browser page or an edge runtime binds none. A constant first imported while a dev server
  runs binds after the server restarts.
- Native addons: no `worker_threads`, and Rust packages build for macOS only. The arm64 Windows
  and x64 macOS addons are built and linked but have not been run on those machines yet.

## 2.0.0-beta.60

Reaches the JavaScript runtime through React Native's TurboModule path, compiles at the 2020 C++ standard, and moves Android onto NDK r30 LTS.

### Highlights

- Installs the React Native bindings the way the framework intends. iOS implements
  `getTurboModule:` and `RCTTurboModuleWithJSIBindings`; Android implements
  `TurboModuleWithJSIBindings` and hands back a `BindingsInstallerHolder`. React Native invokes the
  installer once per module instance, on the JS thread, which is what used to be held together by a
  `runOnJSQueueThread` dispatch on one side and a JavaScript guard on the other.
- Leaves two surfaces React Native no longer offers for library use: `RCTCxxBridge`, which 0.87
  removes outright, and `getJavaScriptContextHolder()`, which is marked unstable and returns a
  nullable the old code dereferenced unchecked.
- Moves the Android toolchain to NDK r30 LTS, installed from its own verified archive and reached
  through a path that does not carry the version, so a consumer is not pinned to the exact release
  the image happens to ship.
- Updates the bundled native sources: expat 2.8.5, which carries the fix for CVE-2026-93990.
- Raises the pinned toolchain images to 1.0.6, with Rust 1.98.1 and Node 24.21.0.
- Publishes every workspace package on one common version again. beta 59 shipped two packages, so
  the tree had drifted apart.

### Breaking changes

- C++ sources compile at the 2020 standard instead of 2017. React Native 0.87's `react/bridging`
  headers need it, and leaving one target on a different standard from the rest of the tree is
  worse than moving all of them. Code that uses `requires` or `concept` as an identifier no longer
  compiles.
- Android builds against NDK r30. A project that pins its own NDK has to move with it.
- The React Native integration is verified against 0.87. The generated bootstrap now resolves the
  native module through `TurboModuleRegistry` rather than `NativeModules`.

### Migration notes

- Rename any identifier called `requires` or `concept` in C++ that crossbind compiles. The
  distribution template that links a published port stays at the 2011 standard, so consuming a
  prebuilt port is unaffected.
- Set `ndkVersion` to r30 in an Android project that declares one.
- Move a React Native app to 0.87. An app that reached `NativeModules.RNJsiLib` directly should use
  the generated bootstrap instead.

## 2.0.0-beta.58

Binds C++ pointer surfaces and whole Rust crates, and moves every package onto one train.

### Highlights

- Binds C++ pointer surfaces: pointer handles with explicit string helpers, types declared in
  another header, function-pointer callbacks, C struct handles, dependency bridges with
  registration guards and smart-pointer wrappers. Port headers that used to be skipped now
  compile and their declarations are callable.
- Binds Rust end to end, from a plain `.rs` file, a cargo package or a `cargo:` crate import.
  The generator carries the narrow integers, `f32`, `usize`, `char`, collections, typed arrays,
  tuples, JSON records, optionals, newtypes, enums, value objects, class properties,
  self-returning methods, shared handles and closures, plus module constants.
- Raises the pinned toolchain images to 1.0.4, which is what carries the SWIG fork the bindings
  are generated with.
- Updates the bundled native sources: curl 8.22.0, expat 2.8.4, GEOS 3.15.0 and PROJ 9.9.0.
- Publishes every workspace package on one common version again.

### Breaking changes

- iOS builds target 15.1 instead of 13.0. Xcode 27 refuses anything lower, and React Native's own
  floor is 15.1.
- An iOS app must adopt the UIScene lifecycle. The iOS 27 SDK traps an application that does not.
- A Rust `Option` return arrives as `null` on every runtime. It used to arrive as `undefined` on
  some of them.
- A 64-bit Rust parameter takes a BigInt or an exactly representable Number. A Number outside the
  safe integer range is rejected instead of silently rounded.

### Migration notes

- Raise `IPHONEOS_DEPLOYMENT_TARGET` to 15.1 in existing iOS projects.
- Add a scene delegate and the scene manifest to an existing iOS app. The React Native template
  under `create-crossbind` shows the shape.
- Compare a Rust optional against `null`, and pass a BigInt for an `i64` or `u64` argument outside
  the safe integer range.

### Fixes

- An error raised from a Rust binding keeps its `code` across a worker boundary and on the React
  Native runtime, where the host exception used to be rewritten.
- An extracted native source records the archive it came from, so a version bump re-extracts
  instead of compiling the previous release from a cache that still looked current.
- The React Native bridge and iOS library caches see header, native and module roots that live
  outside the project.

### Known limitations

- This remains a prerelease. Stable compatibility guarantees begin with the first `2.0.0` stable
  train, and the npm `latest` dist-tag keeps pointing at an older beta until then.
- Rust trait objects, generic functions, methods that consume `self`, `Send + 'static` closures
  and `i128` are not bindable, and they are reported as documented skips.
- `async fn`, inline modules as namespaces, the iterator protocol on a class, and an `Option` of
  an enum or a value object are wanted but not carried yet.
- Native toolchain images remain a separate GHCR release stream and are identified by exact image
  digests rather than npm package versions.

## 2.0.0-beta.56

Hardens Crossbind's package release chain and refreshes its supported build toolchains.

### Highlights

- Moves the repository and published CLI contract to Node.js 24.
- Refreshes the supported Rust, Emscripten, WASI SDK and Android build toolchains.
- Introduces an exact-artifact npm release train with Trusted Publishing, provenance verification
  and version-specific GitHub Releases for `crossbind`.
- Adds automated dependency, native-source and published toolchain-image security monitoring.

### Breaking changes

- Node.js 24 or newer is now required by `crossbind` and `create-crossbind`.

### Migration notes

- Upgrade development and CI environments to Node.js 24 before installing this beta.
- Continue installing prerelease packages through the npm `beta` dist-tag.

### Fixes

- Toolchain image selection now reads one canonical, digest-pinned table shipped with the CLI.
- Package and image release workflows fail closed on integrity, provenance, tag or asset conflicts.

### Known limitations

- Beta 55 published only the `crossbind` CLI: the train stopped when the pinned npm 12 CLI
  changed its `view --json` output shape and the registry verification never matched. Beta 56
  republishes the complete package set; do not pair `crossbind@2.0.0-beta.55` with other
  packages from that train.

- This remains a prerelease. Stable compatibility guarantees begin with the first `2.0.0` stable
  train.
- Native toolchain images remain a separate GHCR release stream and are identified by exact image
  digests rather than npm package versions.

## 2.0.0-beta.55

Hardens Crossbind's package release chain and refreshes its supported build toolchains.

### Highlights

- Moves the repository and published CLI contract to Node.js 24.
- Refreshes the supported Rust, Emscripten, WASI SDK and Android build toolchains.
- Introduces an exact-artifact npm release train with Trusted Publishing, provenance verification
  and version-specific GitHub Releases for `crossbind`.
- Adds automated dependency, native-source and published toolchain-image security monitoring.

### Breaking changes

- Node.js 24 or newer is now required by `crossbind` and `create-crossbind`.

### Migration notes

- Upgrade development and CI environments to Node.js 24 before installing this beta.
- Continue installing prerelease packages through the npm `beta` dist-tag.

### Fixes

- Toolchain image selection now reads one canonical, digest-pinned table shipped with the CLI.
- Package and image release workflows fail closed on integrity, provenance, tag or asset conflicts.

### Known limitations

- This remains a prerelease. Stable compatibility guarantees begin with the first `2.0.0` stable
  train.
- Native toolchain images remain a separate GHCR release stream and are identified by exact image
  digests rather than npm package versions.

<!-- release-notes:end -->

## 2.0.0-beta.54

Two packages move: `@crossbind/plugin-react-native` and `create-crossbind`, which scaffolds it.
Nothing published depends on the plugin - the three packages that do are private samples and
fixtures - so the rest of the beta.53 set stays as it was tested.

### What is in it

- **The React Native plugin tarball is 18 kB instead of 16 MB.** Its ignore list named the current
  xcframework directly, so when the rename left a directory behind under the old name, that one was
  packed: 30 MB unpacked of a static library nothing links against. The list matches `*.xcframework`
  now, so no name can slip past it again. The xcframework an iOS build produces was never shipped
  and still is not - it is built on the consuming machine, which is why nothing was broken by
  carrying the wrong one.
- **`create-crossbind` scaffolds the fixed plugin.** A new Expo project was still getting
  the beta.53 plugin - the Expo template pins its crossbind dependencies exactly rather than by
  range, so the caret that carried the fix into every other template did not reach it.

## 2.0.0-beta.53

beta.52 reached npm only in part: 33 of 107 packages published before the run stopped, and every
package that carries an OpenSSL binary was on the wrong side of that line - so the security patch
had not actually shipped. The run stopped because the CLI it had just published turns rebuilds on
without being able to finish one; that is fixed here, and the whole set moves to beta.53 so what is
on npm is again one build.

### What is in it

- **Rebuilds finish.** The source stamp added in beta.52 makes a `nativeVersion` bump rebuild the
  library instead of serving the previous one. It did not clear what the previous upstream release
  left behind, so the rebuild it triggered then failed wherever an install step could not overwrite
  a file it had not created - a read-only `geos-config`, a SQLite man page under a Docker bind
  mount. The stale configure output and staged install tree are now removed first.
- **The OpenSSL 4.0.2 patch ships.** Every OpenSSL target and everything that statically links it -
  the curl family and the GDAL WASI command - is republished from one clean build of the whole
  matrix.

### Upgrading

Reinstall to pick up the patched TLS stack. Nothing to change in application code.

## 2.0.0-beta.52

Every package moves together this time. beta.51 argued against republishing unchanged packages, and
that argument still holds for an ordinary fix - but this release carries a TLS security patch that
reaches consumers through statically linked artifacts. A caret range cannot tell anyone which tarball
contains the patched stack; one baseline number can. So the whole set is pinned at beta.52 and
published as one tested set.

### What is in it

- **OpenSSL 4.0.2.** A security patch release fixing seven CVEs, the most severe Moderate: a QUIC
  double free, a heap buffer overflow in CMS key unwrapping, an invalid pointer dereference in the
  CMP server, unbounded QUIC queue growth, an RPK certificate dereference, excessive DTLS record
  buffering and a client-side OCSP memory leak. Every OpenSSL target was rebuilt from the new
  source, and every package that statically links it - the curl family and the GDAL WASI command -
  was rebuilt against it.
- **A prebuilt library is rebuilt when its upstream source changes.** The build cache keyed on the
  existence of the output alone. Bumping `nativeVersion` and rebuilding therefore produced binaries
  of the previous upstream release, while the manifest, provenance and licence metadata already
  named the new one - a stale binary published under a patched version number. The cache now carries
  a stamp of the upstream version and the recipe source hash, and misses when either moves.

### Upgrading

Nothing to change in application code. Reinstall to pick up the patched TLS stack; if you vendor the
prebuilt artifacts, rebuild rather than reusing the beta.50 output.

## 2.0.0-beta.51

Only `crossbind` moves in this release. beta.50 said the numbers would move together from then on;
they do not have to, and here they should not. The fix is in the CLI alone, and every package that
depends on it was published with a `^2.0.0-beta.50` range, which already accepts beta.51 - so
republishing 107 unchanged packages would produce 107 identical tarballs under a new number and
throw away the fact that beta.50 was tested as one set. The versions move together when the change
does; a minor bump would still require the whole set, because a caret range does not cross one.

### What is in it

- **Android builds work on Apple Silicon again.** The pull that runs before bridge generation asked
  docker for the android image by its multi-arch index, which carries no arm64 leaf, so a fresh
  install on an Apple Silicon Mac failed with "no matching manifest for linux/arm64/v8" before it
  compiled anything. It now asks for the amd64 leaf, as the other three call sites already did.

## 2.0.0-beta.50

The first release published under the crossbind name. cpp.js shipped to npm; crossbind has not, so
this is where the new name starts, and every package in the workspace is pinned to this one
version rather than carrying whatever number its own history had reached. From here the numbers
move together.

### What is in it

- **A host build no longer needs nightly Rust.** Shared-memory wasm used to rebuild the Rust
  standard library with `-Zbuild-std` on a nightly toolchain unless the build ran in the container.
  The sysroots the image ships are now readable by a host build as well, pulled from the published
  image itself rather than a repackaged copy, so both paths link the same std and neither needs
  nightly.

- **Cargo dependencies build themselves.** An app whose dependency graph contains a cargo package
  used to need that package built by hand first, which was written down nowhere. On wasm, skipping
  it produced a clean build and a module that died at init.

- **Identifiers moved to `dev.crossbind`.** Generated iOS and macOS frameworks, and the sample
  apps, now carry the new organisation's name. This is the breaking part of the release.

- **The toolchain images are signed.** 1.0.2 is published to GHCR, mirrored to Docker Hub with
  identical digests down to the layer, and signed so both registries can be verified independently.
  A release only earns its stable tag after every one of those checks passes on exactly the bytes
  that were gated.

### Note on versions

The image family (1.0.2) and the npm packages (2.0.0-beta.50) are versioned separately on purpose:
the toolchain moves when its compilers move, the packages move when their code does.

## 1.0.4

Published as `cpp.js@1.0.4`, the package's previous name, on 19 January 2025. 1.0.1 and 1.0.2 shipped
in the two days before it without release notes.

### Patch changes

- Works around a race condition with TurboModules on Android.
- Includes `prebuilt/*/{config.general.name}/*.h` in the dependency header search paths.

## 1.0.0

🚀 first stable release. Published as `cpp.js@1.0.0` on 17 January 2025, after the 1.0.0 alpha and beta
series that ran from August 2024 to January 2025; the 0.x line before it, from 0.1.0 in January 2023 to
0.6.1, was published under the same name.
