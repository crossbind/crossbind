<!-- GENERATED from docs/api/crossbind-config.md by scripts/build-agent-skill.mjs. Do not edit. -->

# `crossbind.config.js` — Build-time Configuration

> **Build time only.** `crossbind build` and the bundler plugins read it; runtime options go to `initNative()` ([`init.md`](./init.md)).

Every app or library has a `crossbind.config.js` at its root, with the extensions it builds with, its source paths, build target and export shape.

## Shape

```js
export default {
  // ─────────────────────────────────────────────────────────────
  // General identity
  // ─────────────────────────────────────────────────────────────
  general: {
    name: 'myapp',
      // Logical app/lib name. Used for:
      //   - Output binary names (lib<name>.a, <name>.xcframework)
      //   - Browser fs namespace: /opfs/<name>/, /memfs/<name>/
      // Defaults to fixPackageName(package.json.name) or 'crossbindsample'.
  },

  // ─────────────────────────────────────────────────────────────
  // What the project builds with: libraries, package sources, languages and an app's extensions
  // ─────────────────────────────────────────────────────────────
  extensions: [
    app({
      // An app's settings, which app() of @crossbind/extension-app takes (target.runtimeEnv: 'app', see app.md):
      id: 'com.example.myapp',
        // The bundle id of a macOS or iOS app, and the application id of an Android app, which takes no hyphens.
        // Default: dev.crossbind.<general.name>, on Android with an underscore for each hyphen.
      team: 'ABCDE12345',
        // The Apple team that signs an iOS app. Default: XCODE_DEVELOPMENT_TEAM of ~/.crossbind/config.json.
      name: 'My App',
        // The name the app shows: its window's title, its macOS menus, its Windows file description and the label
        // under its icon on iOS and Android. Text without a quotation mark, a backslash or a control character.
        // Default: general.name.
      copyright: '© 2026 Example Inc.',
        // The copyright line a macOS app's About panel and a Windows executable's details show, text as app({ name }) is.
        // Default: none.
      category: 'developer-tools',
        // One of Apple's app categories, as public.app-category.<category> names them: macOS shows the app under it,
        // and a Linux menu under the freedesktop category closest to it (see app.md). Default: none.
      window: { width: 1024, height: 768, minWidth: 0, minHeight: 0, maxWidth: 0, maxHeight: 0, resizable: true, fullscreen: false, backgroundColor: '#1e1e1e' },
        // The desktop window, these being the defaults but for backgroundColor: the size of its page in pixels (up to
        // 16384), the least it shrinks to and the most it grows to (0: no limit), whether it resizes and whether it
        // opens full screen. A limit needs a window that resizes. backgroundColor, as #rrggbb, is what the app shows
        // until its page paints and behind a page without a background of its own, on iOS and Android as well; without
        // it, the system's. As { light: '#f2f2f2', dark: '#1e1e1e' } an iOS or Android app shows the one of the
        // system's appearance as it changes, and a desktop the light one.
      singleInstance: true,
        // Keeps a desktop app to one instance for each user, through the host's instance extension: a later launch hands
        // it its arguments, and it brings its window to the front and tells its page (see app.md). false leaves the
        // launches to an extension of the app's that takes them. Default: false, or on Windows and Linux true with a
        // scheme or a file type of the app's or of an extension.
      urlSchemes: ['myapp'],
        // The schemes whose links open the app, as myapp://… does: lowercase, and none the web or the system owns. The
        // page gets them from app.launchUrls() and as the event open-url (see app.md); an extension's own schemes reach
        // the extension alone. Default: [], none.
      fileTypes: [{ name: 'GeoJSON', extensions: ['geojson'], mimeTypes: ['application/geo+json'], role: 'editor', contentTypes: [] }],
        // The types of files the app opens: the name the system shows their kind by, the extensions of their files,
        // lowercase and without the dot, the MIME types Android and Linux match them by, 'editor' or 'viewer', and the
        // type identifiers of a type Apple's platforms know, as CSV's. The page gets the files from app.launchFiles() and
        // as the event open-files (see app.md), and a desktop app takes each argument of a launch that starts with no -
        // for a file; an extension's own types reach the extension alone. Default: [], none.
      links: ['example.com/invite'],
        // The https links of the app's sites that open it on iOS and Android: a domain, maybe with *. for its subdomains,
        // then maybe the path they start with. Each site names the app in its apple-app-site-association and
        // assetlinks.json (see app.md). The page gets them as open-url links do; an extension's own reach the extension
        // alone. Default: [], none.
      activityTypes: ['com.example.notes.edit'],
        // The types of the user activities an iOS or macOS app continues, as Handoff does: the page makes one current with
        // app.setUserActivity() and gets each continued as the event user-activity (see app.md); an extension's own reach
        // the extension alone. Default: [], none.
      shortcutItems: [{ type: 'new-note', title: 'New note', subtitle: 'A blank one', icon: 'compose' }],
        // The quick actions a long press of an iOS or Android app's icon shows: each by its type, with its title, and on iOS
        // a subtitle and one of its own icons. The page gets each tap as the event shortcut-item (see app.md); an
        // extension's own reach the extension alone. Default: [], none.
      permissions: { camera: 'To scan barcodes', microphone: 'To record voice notes', location: 'To find the nearest store' },
        // The devices the page may use through getUserMedia() and navigator.geolocation, each with the reason for it,
        // which iOS shows its user when it asks (see app.md). Default: {}, none.
      navigation: { load: ['https://docs.example.com'] },
        // The origins beyond the app's own whose pages load in the app, http or https, each as new URL(…).origin names
        // it, which the host's page-navigation reads: it opens any other link the page's user follows in the browser and
        // refuses the rest, and an extension that takes its role takes its place (see extensions.md). A page of another origin
        // reaches none of the app's functions. Default: { load: [] }.
      encryption: false,
        // Whether an iOS app uses encryption that export rules do not exempt, which App Store Connect otherwise asks for
        // every build: false for none or only the system's, as HTTPS; true for its own. A legal statement, so there is
        // no default (see app.md).
      privacy: { fileTimestamp: ['C617.1'] },
        // Apple's reasons for the required reason API an iOS app calls, by category: fileTimestamp, systemBootTime,
        // diskSpace, activeKeyboards and userDefaults. The build writes them as the app's privacy manifest, and a
        // release build names each library that calls a category without one (see app.md). Default: {}, none.
      ios: { multipleWindows: true, appGroup: 'group.com.example.myapp' },
        // Whether an iPad's user, and the page with windows.open(), open more windows of an iOS app, each a scene of its
        // own; an iPhone shows one whatever it says (see app.md). appGroup names the App Group the app shares with the
        // app extensions its extensions add, as a widget, where one asks for it (see extensions.md). Default:
        // { multipleWindows: false }, and the App Group group.<app({ id })>.
      macos: { sandbox: true },
        // Whether a macOS app runs in the App Sandbox, which the Mac App Store takes alone: its signature claims the
        // sandbox, the connections its page and native code open, and the files its user picks, and its folders move
        // into its container (see app.md). Default: { sandbox: false }.
      files: ['seed.sqlite', 'models/'],
        // The project's files and folders the app carries for its own native code, as a database to start from, each in
        // the place it had in the project: in the folder crossbind/app's app.paths().resources and <crossbind/app.h>'s
        // paths().resources name, read-only, which Android copies out of its APK as the app first starts after each
        // install. None holds a link. Default: [], none.
      openPath: ['logs', 'picked'],
        // Where the page's shell.openPath opens files (see app.md): 'data', 'cache' and 'logs', the app's folders,
        // and 'picked', what a dialog picked during this run. Opening a program runs it. Default: [], nowhere.
      icon: 'icon.png',
        // A square PNG, at best 1024 × 1024, from which the build makes each platform's icon (see app.md).
        // Default: the system's.
      installers: ['dmg', 'deb', 'nsis'],
        // The installers alone a desktop build runs, of crossbind's, dmg, deb, tar-gz, nsis, zip and msix, and of the
        // extensions': each platform runs those of its own. A Linux or Windows app that lists updater() keeps tar-gz
        // or nsis, whose file it updates from, and msix makes a package only where it is named here, handed out, or
        // with msix()'s identity (see app.md). Default: every one.
      // An extension's options are its call's, as updater({ url, publicKey }), msix({ name, publisher,
      // publisherDisplayName }), shell({ openPath }) and instance({ single }) (see app.md): an option given to
      // app() that neither crossbind nor an extension the config lists reads stops the build.
    }),
    gdal({ features: { jpeg2000: true, curl: false } }),
    conan({ zlib: '1.3.2', sqlite3: { version: '3.53.4', options: { enable_fts5: true } } }),
    cargo({ uuid: { version: '1', features: ['v4'] }, semver: '1' }),
    clipboard(),
  ],
    // What each extension package's crossbind.extension.js gives, called with its options:
    //   import app from '@crossbind/extension-app/crossbind.extension.js';
    //   import gdal from '@crossbind/extension-gdal/crossbind.extension.js';
    // `crossbind add <package>` installs one and lists it here; for a library it also installs the platform
    // packages of the project's targets. The extensions an extension brings come with it: one graph from this
    // list, whose rules extensions.md gives. A library of the graph that is 'mt' makes the project 'mt'.
    //
    // A library is an extension of the library role. Its features are its optional parts: a list turns those on,
    // { name: false } turns one off. A prebuilt that lacks what the graph asks for builds from source once, with
    // what every declarer asked for.
    //
    // A package source takes its packages as its call's parameters. conan takes C and C++ packages from
    // ConanCenter, whose headers `conan:` imports open (`import { zlibVersion } from 'conan:zlib/zlib.h'`): a
    // version, a Conan range ('[>=1.3 <2]') or { version, options } (conan.md). cargo takes Rust crates, which
    // `cargo:` imports open (`import { Uuid } from 'cargo:uuid'`): a version or { version, features,
    // defaultFeatures }, and it brings rust (rust.md). A library or an extension declares its own packages the
    // same way, each source merges what it is handed, and this project decides where two disagree. An undeclared
    // `conan:` or `cargo:` import stops the build.
    //
    // A language takes the files of its endings: cpp() takes C and C++ headers and SWIG modules (C and C++ headers,
    // below), rust() takes .rs (rust.md). An app's extensions add native code to its host: below, as one written here,
    // and extensions.md.

  without: ['lerc', 'menu'],
    // The libraries and extensions this project leaves out, by their names: a library its graph would link, an
    // extension the graph brings, or one of crossbind's own an app has, as menu, with what the page calls of it, its
    // commands, stores and installers. An app's option one of them reads stops the build. Read in the project being
    // built alone, as overrides is. Default: none.

  overrides: {
    zlib: { rebuild: true },
    proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] },
  },
    // The libraries this project builds from source otherwise than their recipes say, by their names, with the
    // recipe's keys (override-dependencies.md). A library's feature its author left out goes here too, as
    // gdal: { features: { gpsbabel: { getBuildParams } } }, which the project turns on in gdal's call. Read in the
    // project being built alone: in a library's own build one that changes a dependency is said, and stops the
    // build npm runs before publishing. Default: none.

  // ─────────────────────────────────────────────────────────────
  // License files `crossbind licenses` writes
  // ─────────────────────────────────────────────────────────────
  licenses: {
    sourceTag: '{name}@{version}',
      // The git tag a published package's source is at, which the relinking
      // steps of an LGPL library link to ({repository}/tree/{tag}). {name} and
      // {version} are the package's own; a project that tags each release once
      // writes 'v{version}'. The tag must exist where the repository is public.
  },

  // ─────────────────────────────────────────────────────────────
  // Generated .d.ts flavor
  // ─────────────────────────────────────────────────────────────
  dts: 'sync',
    // 'sync' (default) types the direct binding surface. 'promise' wraps every
    // generated method/function return in Promise<...> - use it when your app
    // runs with initNative({ useWorker: true }) (or any async bridge), where
    // every call resolves asynchronously at runtime. Constructors stay
    // sync-typed either way; write `await new X(...)` (a no-op on sync
    // runtimes, required under a worker). See lifecycle-and-types.md.

  // ─────────────────────────────────────────────────────────────
  // Paths (all relative to paths.project; see resolution rules below)
  // ─────────────────────────────────────────────────────────────
  paths: {
    config: import.meta.url,
      // ALWAYS SET THIS. Anchors all relative paths to this file's location.

    project: undefined,
      // Project root. Defaults to the dir of paths.config (or cwd if neither set).

    base: undefined,
      // Alternative project root override. Used by examples to point above
      // the workspace boundary in the monorepo.

    cache:  '.crossbind',                 // build cache root
    build:  '.crossbind/build',           // staging dir
    output: '.crossbind/build',           // dist artifacts (defaults to build)

    native: ['src/native'],
      // ARRAY. C++ source roots. Order matters for include precedence. cpp's headers and SWIG modules are here
      // unless its paths say otherwise.

    cmake:  undefined,                // override CMakeLists.txt path
  },

  // ─────────────────────────────────────────────────────────────
  // File extension filters
  // ─────────────────────────────────────────────────────────────
  ext: {
    source: ['c', 'cpp', 'cxx', 'cc'],
  },

  // ─────────────────────────────────────────────────────────────
  // Export (output) settings
  // ─────────────────────────────────────────────────────────────
  export: {
    type: 'cmake',
      // 'cmake' — default; the C/C++ pipeline.
      // 'cargo' — the project is a Rust crate: crossbind runs `cargo build
      //           --release --target <triple>` per platform (wasm/android/ios;
      //           wasi has no wasip3 Rust target yet and is skipped) and
      //           stages the .a like any prebuilt. See rust.md.

    crate: '.',
      // 'cargo' type only: directory holding Cargo.toml, relative to project.

    header:  'include',          // include dir name in dist
    libPath: 'lib',              // .a output dir
    libName: ['<general.name>'], // .a basenames; one per item
    binHeaders: [],              // headers to ship as raw binary blobs

    bindings: {
      // Rust binding-surface additions (see rust.md).
      vectors: [{ of: 'i32', name: 'RustIntVector' }],
        // Standalone Vec<T> classes to expose without touching Rust source.
    },

    wholeArchive: false,
      // By default only the generated Bridge archive is linked with
      // --whole-archive; every other archive is dead-code-eliminated down to
      // what the bridge actually reaches. Set true on an APP to restore the
      // legacy layout (every archive linked wholesale), or on a PACKAGE's own
      // config when its members self-register from static initializers and
      // must never be stripped.
  },

  // ─────────────────────────────────────────────────────────────
  // Build target / runtime
  // ─────────────────────────────────────────────────────────────
  target: {
    runtime: 'st',
      // 'st' (single-threaded) | 'mt' (multi-threaded WASM)
      // 'mt' requires SharedArrayBuffer + COOP/COEP in browser production.
      // See threading.md for the full requirements.
      //
      // Auto-promotes to 'mt' if a library of `extensions` is 'mt'.

    runtimeEnv: undefined,
      // The binary a build makes: 'browser' | 'edge' | 'node' | 'native' | 'wasi' | 'http' | 'app'.
      // Usually left unset - bundler plugins pick their own, and on the command
      // line -e picks one or more and wins over this. With neither, `crossbind
      // build` makes only the static archives in <paths.output>/prebuilt/<target>/.
      // 'node' is a wasm module under -p wasm and a Node-API addon under -p
      // darwin, linux, linuxmusl or win32; 'native' is an executable on those
      // four (see native.md). Under -p wasi, 'wasi' is a command and 'http' a
      // wasi:http/service component (see wasi.md). 'app' is an app's host under
      // -p darwin or linux, an Xcode project under -p ios and a Gradle project
      // under -p android; set here, it also turns the Vite plugin's build into
      // the app's (see app.md).
  },

  targetSpecs: [
    {
      // Filter (any combination — entry matches if all set fields match)
      platform:   'wasm' | 'wasi' | 'android' | 'ios' | 'darwin' | 'linux' | 'linuxmusl' | 'win32',     // optional
      arch:       'wasm32' | 'wasm64' | 'arm64-v8a' | 'x86_64' | 'iphoneos' | 'iphonesimulator' | 'arm64' | 'x64',
      runtime:    'st' | 'mt',
      buildType:  'release' | 'debug',
      runtimeEnv: 'browser' | 'node' | 'edge',

      // Overrides (apply when filter matches)
      specs: {
        cmake: {
          compileOptions: ['-DMYAPP_NO_LOGGING=1'], // compiler flags for the sources crossbind compiles itself (see overrides.md)
        },
        binary: {
          emccFlags:   ['-sINITIAL_MEMORY=64MB'],  // -s/-O flags for emcc (wasm only); they follow the default -O3, so -Oz or -Os wins
          wasiFlags:   ['-Wl,--stack-first'],      // flags appended to the wasi command link (platform 'wasi' only; see wasi.md)
          addonFlags:  ['-lxml2'],                 // system libraries the native link of an addon, executable or app needs (every platform but 'wasm' and 'wasi'); dependencies' flags add up
        },
        env:           { GDAL_NUM_THREADS: '0' },  // env vars of the running module; a value may be a function of (state, target); the app's value beats a dependency's
        data:          { 'share/myapp': 'myapp/data' },  // bundle data files into .data preload
          // On platform 'wasi', env/data double as the runtime contract for the
          // -bin command runner: data dirs become --dir preopens, env becomes
          // guest env (`_CROSSBIND_DATA_PATH_` placeholder → the mounted /data).
        ignoreLibName: ['libtiff_legacy'],         // suppress these .a names from link line
      },
    },
  ],
    // See `overrides.md` for the catalog of override mechanisms and when
    // to reach for `targetSpecs` vs `crossbind.build.js` hooks.

  // ─────────────────────────────────────────────────────────────
  // Build hooks (merged from crossbind.build.js if present)
  // ─────────────────────────────────────────────────────────────
  build: {},
    // Don't write this here directly. Put hooks in crossbind.build.js — the
    // CLI auto-merges. See crossbind-build.md.

  // ─────────────────────────────────────────────────────────────
  // An extension written in the config itself, as a package's crossbind.extension.js gives one
  // ─────────────────────────────────────────────────────────────
  extensions: [
    {
      name: 'clipboard',                     // lowercase letters and digits, from a letter, dashes between
      contract: 11,                          // the version of the contract it is written for, or a list, as [11, 12]
      replaces: 'tray',                      // the roles of the host's extensions it takes, one or a list
      root: '/abs/path/to/the/extension',    // the folder its files are in, under paths.base
      app: {
        sources: ['native/clipboard.cpp'],   // C and C++ every platform compiles, relative to root
        includes: ['native/include'],        // its folders of includes
        defines: ['CLIPBOARD_LIMIT=1000'],   // its macros
        urlSchemes: [],                      // schemes whose links its native code gets, beside app({ urlSchemes })'
        fileTypes: [],                       // types whose files its native code gets, beside app({ fileTypes })'
        links: [],                           // its sites' links its native code gets on iOS and Android, beside app({ links })'
        activityTypes: [],                   // user activities its native code continues on iOS and macOS, beside other extensions'
        shortcutItems: [],                   // quick actions whose taps its native code gets on iOS and Android, beside other extensions'
        licenses: [],                        // the code of others it carries, for the app's license report
        macos:   { sources: ['native/darwin.mm'], frameworks: ['AppKit'], entitlements: {}, plist: {} },
        ios:     { sources: ['native/ios.mm'], frameworks: ['UIKit'], entitlements: {}, plist: {}, privacy: {} },
        linux:   { sources: ['native/linux.cpp'], libraries: [] },
        windows: { sources: ['native/windows.cpp'], libraries: ['user32'] },
        android: {
          sources: ['native/android.cpp'], libraries: [], java: 'android', class: 'dev.example.clipboard.ClipboardExtension',
          permissions: [], manifest: 'android/AndroidManifest.xml', resources: 'android/res',
        },
      },
      options: { maxLength: 1000 },          // a JSON value its native code reads as registry.options()
      publisher: { platform: 'android', upload: async (api, session, output) => {} },  // a store: extensions.md
      installer: { platform: 'linux', make: async (api, { app, arch }) => [] },      // what installs it: extensions.md
      commands: { 'my-key': { help: 'print it', run: async (api) => {} } },          // of crossbind app: extensions.md
    },
  ],
    // Usually what an extension package's crossbind.extension.js gives, its root
    // its own folder. An app's host builds them in beside its own extensions,
    // back, dialog, files, instance, links, menu, page-dialogs, page-downloads, page-drops, page-feel, page-files,
    // page-location, page-navigation, page-permissions, power and shell, whose roles one listed with replaces takes,
    // whose names, their roles' and app, events, crossbind and page-* none takes, and which an app lists, from their
    // packages, to set their options;
    // and its sources add functions, and what they do as the app is launched, opens a link and quits,
    // through <crossbind/extension.h>: C and C++ on every platform, Objective-C
    // and Objective-C++ on Apple's. Two owners of one URL scheme stop the build.
    // An Android extension's Java is the folder java names, class the
    // dev.crossbind.app.Extension in it the activity calls. Entitlements merge
    // with app({ permissions })' on macOS, and Info.plist keys with crossbind's own;
    // two owners giving one key different values stop the build, but lists,
    // which join. An extension written for no version of the contract this crossbind takes stops the build,
    // naming what to update.

  // ─────────────────────────────────────────────────────────────
  // The project's own WASI command as an npm command (see wasi.md)
  // ─────────────────────────────────────────────────────────────
  bin: {
    tools: { wordfreq: { kind: 'binary', publish: true } },
      // Its one command, the main() of src/native, which crossbind build -p wasi -e wasi also lays out for npm
      // as wordfreq-wasi. Needs paths: { output: 'dist' } and, in package.json,
      // "bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }.
  },

  // ─────────────────────────────────────────────────────────────
  // Custom helper functions
  // ─────────────────────────────────────────────────────────────
  functions: {
    isEnabled: (target) => boolean,
      // Override the default "is this build target enabled?" check.
      // Default: returns true if the target's output binary already exists.
  },
}
```

## C and C++ headers

`cpp({ … })`, from `@crossbind/extension-cpp`, binds C and C++ headers through SWIG. A project with headers of its own lists it, with where they are and what it binds; a library that ships headers brings it from its descriptor, with what SWIG needs to read them. What a library gives reaches its own headers alone: a project never reads the `extensions` a dependency's own config lists.

```js
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
  extensions: [cpp({
    // ─── The project's own ───────────────────────────────────────
    paths: {
      header: undefined,
        // The folders of its headers, relative to this config: paths.native unless given. A library gives its own,
        // relative to its descriptor's package.
      module: undefined,
        // The folders of its SWIG modules, the .i files swig-escape.md describes: paths.native unless given.
    },

    ext: {
      header: ['h', 'hpp', 'hxx', 'hh'],
      module: ['i'],
    },

    types: false,
      // Package type publishing (opt-in): emit one combined .d.ts over every
      // public header into <output>/types/index.d.ts and wire package.json
      // (`types` + a greedy `typesVersions` "*.h" map), so consumers importing
      // '<pkg>/<any>.h' get full types. Combine with dts: 'promise' for
      // worker-first packages.

    bindings: {
      headers: [],
        // Dependency headers bound into this package's Node.js addons with every function and constant,
        // as `import * as` binds them in an app: a header path ('@crossbind/extension-zlib/zlib.h'), or a
        // package name standing for the headers its library gives cpp as publicHeaders. Their names join the
        // project's own in <output>/node/napi.mjs, the entry that exports each one once initNative()
        // resolves, with its declarations in napi.d.mts; the @crossbind/extension-<name>-standalone-napi
        // packages export it as their root. Addons in <package>-<platform>-<arch> packages listed as
        // optionalDependencies are found there.
    },

    // ─── A library's, for its own headers, or the project's ──────
    publicHeaders: [],
      // The headers of the library's public API, by include path: ['zlib.h']. A project that names
      // the library's package in bindings.headers binds these.

    headerPrelude: [],
      // Headers #included ahead of a public header of the library when one is imported from
      // JavaScript, for libraries whose headers are not self-contained (spatialite needs sqlite3.h
      // first). An array applies to every header; an object keys lists by include path, '*'
      // applying to all: { '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }. SWIG still
      // wraps only the imported header. The headers defining the classes it holds in
      // std::unique_ptr are found in the package and included after it automatically, and the
      // headers defining the classes and enums the imported names reach are bound into the same module.

    ignoredDeclarations: [],
      // Declarations of the library's public headers that JavaScript bindings leave out, for
      // declarations the library never defines: GDAL declares VRTAverageFilteredSource but never
      // implements it, so its bindings cannot link. Entries are SWIG %ignore names, in the forms
      // headerPrelude takes: { 'vrtdataset.h': ['VRTAverageFilteredSource'] }.

    swigPreamble: {},
      // SWIG preprocessor lines put right before a public header of the library, in the forms
      // headerPrelude takes. GDAL keeps its C SRS API behind `#ifndef SWIG` for its own bindings
      // ('ogr_srs_api.h': ['#undef SWIG']), and makes VSIStatBufL a typedef or a macro by whether
      // the platform defines VSI_STAT64_T: defining it as itself ('cpl_vsi.h':
      // ['#define VSI_STAT64_T VSI_STAT64_T']) keeps the name, so each platform's compiler resolves it.

    swigInlineIncludes: {},
      // Includes SWIG reads inlined into a public header of the library, keyed by the header's
      // include path. SWIG reads no #include, so libgeotiff, which fills its key and code enums from
      // .inc files included inside the enum bodies, lists
      // { 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }. SWIG reads a copy with each listed
      // #include line replaced by that file's text, so its warnings give the copy's line numbers; the
      // compiler still includes the real header. A listed name the header does not include fails the
      // build.
  })],
};
```

## Path resolution rules

Paths resolve in this order:

1. `paths.config` is set → `paths.project` defaults to its parent dir.
2. `paths.project` is set → resolved as absolute via `getAbsolutePath`.
3. Neither set → falls back to `process.cwd()`.

Every other path (`base`, `cache`, `build`, `output`, `native`, `cmake`) then resolves against `paths.project`.

So **always set `paths.config: import.meta.url`**: without it, a build started from another folder resolves paths against the wrong root.

## Examples

### Minimal app (consumes a prebuilt package)

```js
// crossbind.config.js, as `crossbind add @crossbind/extension-gdal` writes it
import gdal from '@crossbind/extension-gdal/crossbind.extension.js'

export default {
  general: { name: 'my-geo-app' },
  extensions: [gdal()],
  paths: { config: import.meta.url },
}
```

### Multithread browser app

```js
import gdal from '@crossbind/extension-gdal/crossbind.extension.js'

export default {
  general: { name: 'my-fast-app' },
  extensions: [gdal()],
  paths: { config: import.meta.url },
  target: { runtime: 'mt' },
  // Remember: prod host needs COOP/COEP headers.
}
```

### Library wrapping your own C++

```js
export default {
  general: { name: 'mylib' },
  paths: {
    config: import.meta.url,
    native: ['src/native'],
    output: 'dist',
  },
  export: {
    type: 'cmake',
    libName: ['mylib'],
  },
}
```

### Monorepo example (above-workspace project root)

```js
import matrix from '@crossbind/example-lib-prebuilt-matrix/crossbind.extension.js'

export default {
  general: { name: 'crossbind-example-web-vue-vite' },
  extensions: [matrix()],
  paths: {
    config: import.meta.url,
    base: '../..',  // points above the workspace boundary
  },
}
```

## See also

- [`init.md`](./init.md) — runtime API. `crossbind.config.js` produces the artifacts that `initNative(opts)` loads.
- [`crossbind-build.md`](./crossbind-build.md) — sibling file used by package authors only.
- [`rust.md`](./rust.md) — Rust bindings: `cargo:` imports, app-local `.rs`, `rust({ crate })` packages and `crossbind.cargo.lock`.
- [`conan.md`](./conan.md) — C and C++ packages from ConanCenter: `conan({ … })`, `conan:` imports and `conan.lock`.
- [`wasi.md`](./wasi.md) — `platform: 'wasi'` command builds + `-standalone-wasi` tool packages.
- [`threading.md`](./threading.md) — `target.runtime: 'mt'` requirements.
- [`extensions.md`](./extensions.md) — the extension contract: libraries, package sources, languages and an app's extensions, and the graph's rules.
- ADR-0002 — pnpm topological build order via the packages' manifests.
- ADR-0019 — libraries, languages and package sources as extensions of one graph.
- ADR-0003 — function-typed env values.
