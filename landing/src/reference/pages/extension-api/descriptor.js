export default {
    slug: 'extension-api/descriptor',
    title: 'Descriptor and roles',
    description: 'What an extension is: its descriptor, its roles and what it can give a project.',
    lede: 'An extension is a package a project lists in `extensions` of its `crossbind.config.js`, called with its options. This page is its descriptor and its roles.',
    blocks: [
        {
            type: 'p',
            text: 'An extension is a package a project lists in `extensions` of its `crossbind.config.js`, called with its options. Everything a project builds with is one, of one role or more:',
        },
        {
            type: 'ul',
            items: [
                'a library, which the project links, as `@crossbind/extension-gdal` is ([Libraries](/reference/extension-api/libraries/#libraries));',
                'a package source, which gives a project the packages of another package manager, as `conan` gives ConanCenter\'s ([Package sources](/reference/extension-api/libraries/#package-sources));',
                'a language, which builds the files of its endings, as `rust` builds `.rs` ([Languages](/reference/extension-api/languages/#languages));',
                'an integration, which teaches `crossbind()` a tool, as a bundler ([Integrations](/reference/extension-api/languages/#integrations));',
                'the app host, `app()` of `@crossbind/extension-app`, which makes a project an app, and whose options are the app\'s settings ([App settings](/reference/app/window/));',
                'an app extension, which adds native code to an app (`target.runtimeEnv: \'app\'`) that the app\'s host builds in.',
            ],
        },
        { type: 'p', text: 'An app extension can give:' },
        {
            type: 'ul',
            items: [
                'functions the page calls by name, and URLs its route serves the page;',
                'files the app carries;',
                'what the app does as it launches, comes before its user and quits; as the system opens it with a link, a file, a user activity or a quick action, or hands it a notification or a push; and as the page navigates, downloads, drops files or asks for what it uses.',
            ],
        },
        {
            type: 'p',
            text: 'A package of its own carries it, as [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) carries the system clipboard\'s text on macOS, iOS, Android, Windows and Linux, which an app lists. An app extension may also add a store the app is published to ([Publishers](/reference/extension-api/publishers/#publishers)), what installs a desktop app ([Installers](/reference/extension-api/publishers/#installers)) and commands of `crossbind app` ([Commands](/reference/extension-api/publishers/#commands)). An extension names the extensions it needs, which come with it: one graph from the project\'s list, as [The graph](/reference/extension-api/libraries/#the-graph) says.',
        },
        {
            type: 'p',
            text: 'crossbind\'s own are packages of the same kind, in its repository\'s `extensions/`. The host\'s, `back`, `dialog`, `files`, `instance`, `links`, `menu`, `page-dialogs`, `page-feel`, `page-files`, `page-downloads`, `page-drops`, `page-location`, `page-navigation`, `page-permissions`, `power` and `shell`, and the installers, `dmg`, `deb`, `tar-gz`, `nsis`, `zip` and `msix`, an app has without installing or listing them, as `@crossbind/extension-app` has them as its dependencies. An app installs and lists one to set its options, as `shell({ openPath: [\'logs\'] })`, and an app\'s extension takes the place of one, or of one of its roles, as [The host\'s own extensions](/reference/extension-api/host/#the-host-s-own-extensions) says. The rest a project adds as it adds any other: `activities`, `shortcuts` and `updater`, which few apps use; the stores, `google-play`, `app-store`, `microsoft-store` and `github`; the package sources `conan` and `cargo`; and the languages `cpp`, which a library that ships headers and `conan` bring, and `rust`, which `cargo` brings. The integrations `vite`, `rollup`, `webpack` and `metro` are dependencies of `crossbind` itself. The React Native extension, which a React Native app installs for its native module, gives one as well.',
        },
        {
            type: 'p',
            text: 'An extension names the version of this contract it is written for, as [Versions](/reference/extension-api/descriptor/#versions) says.',
        },

        { type: 'h2', id: 'what-an-extension-is', text: 'What an extension is' },
        { type: 'p', text: 'A package with:' },
        {
            type: 'ul',
            items: [
                '`crossbind.extension.js`, whose default export is a function that gives the extension, as `crossbind.config.js` lists it; its arguments are the extension\'s options, which the project sets, and its `package.json` names it as `"crossbind": { "extension": "./crossbind.extension.js" }`, as `crossbind add` reads it;',
                'the page\'s module, whose functions call the extension\'s by name, and its types;',
                'the native sources, for every platform or for each;',
                'a README of what it does on each platform.',
            ],
        },
        { type: 'p', text: 'The extension the function gives:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`name`',
                    text: 'Lowercase letters and digits, from a letter, which dashes may join. Each of the extension\'s function names starts with it and a dot, as `clipboard.readText`, or with a role\'s it takes, as `tray.set` does for one that takes `tray`, or the app stops as it starts, saying so; and it names its C++ entry, `crossbind_extension_<name>`, with underscores for dashes, and its events, as [The native side](/reference/extension-api/native/) says. An app has one extension of a name, so a distinctive one, as its package\'s, keeps an extension from another\'s: two of one name stop the build. So does one named as a role another of the host\'s extensions holds, as `tray`, or `app`, `events`, `windows` or `crossbind`, or a name that starts with `page-`, all of which crossbind keeps: an extension takes the place of one of the host\'s with `replaces`. One named as an extension of the host\'s takes that one\'s place with its roles, as the build says, as a later crossbind may add one of a name an app has already.',
                },
                {
                    name: '`contract`',
                    text: 'The version of the contract it is written for, `11`, or a list of the versions, as [Versions](/reference/extension-api/descriptor/#versions) says.',
                },
                {
                    name: '`replaces`',
                    text: 'The roles of the host\'s own extensions it takes, one or a list, as `\'tray\'` or `[\'page-navigation\', \'page-downloads\']`, as [The host\'s own extensions](/reference/extension-api/host/#the-host-s-own-extensions) says.',
                },
                {
                    name: '`fromApp`',
                    text: 'A function of the [`api`](/reference/extension-api/api/#the-api) that gives the options its native code reads, from the app\'s config, or `null`, which leaves the extension out of this platform\'s app. It runs as a build starts, and takes the place of `options`.',
                },
                {
                    name: '`root`',
                    text: 'The absolute path of the extension\'s folder, `import.meta.dirname` in `crossbind.extension.js`. It is under the project\'s `paths.base`, as all a build sees is.',
                },
                {
                    name: '`app.sources`',
                    text: 'The C and C++ sources every platform compiles, relative to `root`.',
                },
                {
                    name: '`app.includes`',
                    text: 'The extension\'s folders its sources\' includes are found in, beside the host\'s `<crossbind/extension.h>` and `<crossbind/app.h>` and the platform\'s headers, which are all they see of the host.',
                },
                {
                    name: '`app.defines`',
                    text: 'The macros its sources compile with, `NAME` or `NAME=value`, a value of letters, digits and `_.+-`. A debug build defines `CROSSBIND_APP_DEV` as well.',
                },
                {
                    name: '`app.files`',
                    text: 'The files and folders the app carries for the extension on every platform, relative to `root`, as models, data and fonts are: each keeps its place in the folder `registry.files()` names, `ext/<name>/` among the app\'s resources, which a macOS bundle\'s `Contents/Resources` and an iOS one hold, a Linux or Windows app\'s `resources/`, and on Android a copy on disk the app makes as it first starts after each install, from its APK\'s assets. None holds a link, which could reach any file of the machine the app is built on, and a program among them runs on no platform: an extension links what it runs. The page reaches none of them but through the extension\'s own route.',
                },
                {
                    name: '`app.urlSchemes`',
                    text: 'The schemes whose links the extension\'s native code gets through `onOpenUrl`, as [`app({ urlSchemes })`](/reference/app/links/#links)\' rules take them, on every platform: an extension that declares them has native code on each platform the app builds for. The build tells each system of them beside the app\'s own, and two owners of one scheme stop the build, naming both.',
                },
                {
                    name: '`app.fileTypes`',
                    text: 'The types whose files the extension\'s native code gets through `onOpenFiles`, as [`app({ fileTypes })`](/reference/app/links/#files)\' rules take them, on every platform: an extension that declares them has native code on each platform the app builds for. The build tells each system of them beside the app\'s own, and two owners of one extension\'s files stop the build, naming both.',
                },
                {
                    name: '`app.links`',
                    text: 'The https links of its sites that the extension\'s native code gets through `onOpenUrl` on iOS and Android, as [`app({ links })`](/reference/app/links/#the-app-s-sites)\' rules take them: an extension that declares them has native code there, and on the desktop calls `onOpenUrl` or not. Two owners of one entry stop the build, naming both.',
                },
                {
                    name: '`app.shortcutItems`',
                    text: 'The quick actions of the app\'s icon whose taps the extension\'s native code gets through `onShortcutItem` on iOS and Android, as [Quick actions](/reference/app/links/#quick-actions)\' rules take them: an extension that declares them has native code there, and on the desktop calls `onShortcutItem` or not. The app lists them beside its own, and two owners of one type stop the build, naming both.',
                },
                {
                    name: '`app.activityTypes`',
                    text: 'The types of the user activities the extension\'s native code gets through `onUserActivity` on iOS and macOS, as [User activities](/reference/app/links/#user-activities)\' rules take them: an extension that declares them has native code there, and elsewhere calls `onUserActivity` or not. The app\'s Info.plist lists them beside the app\'s own, and two owners of one type stop the build, naming both.',
                },
                {
                    name: '`app.licenses`',
                    text: 'The code of others the extension carries, which the app\'s license report lists beside the extension\'s package: `[{ name, version, license, file, source, sha256, notes }]`, its `license` an SPDX expression, which `crossbind licenses --check` checks, and `file` its license\'s text in the extension\'s folder; `source`, where the code comes from, and `sha256`, that source\'s, where it has them.',
                },
                {
                    name: '`app.<platform>`',
                    text: 'What one platform adds, by the names crossbind\'s app commands give them: `macos`, `ios`, `linux`, `windows` or `android`.',
                },
                {
                    name: '`options`',
                    text: 'What the extension\'s native code reads as `registry.options()`, as `crossbind.extension.js` takes it from the app: a JSON value alone, of plain objects, arrays, strings, finite numbers, booleans and null. Its native code leaves out the keys it knows nothing of, as a later version of its package\'s may give.',
                },
                {
                    name: '`publisher`',
                    text: 'The store it sends the app to, as [Publishers](/reference/extension-api/publishers/#publishers) says.',
                },
                {
                    name: '`installer`',
                    text: 'What it makes to install a desktop app, as [Installers](/reference/extension-api/publishers/#installers) says.',
                },
                {
                    name: '`commands`',
                    text: 'The commands it adds under `crossbind app`, as [Commands](/reference/extension-api/publishers/#commands) says.',
                },
                {
                    name: '`packageSource`',
                    text: 'The packages of another package manager it gives a project, as [Package sources](/reference/extension-api/libraries/#package-sources) says.',
                },
                {
                    name: '`packages`, `combine`',
                    text: 'The packages it declares to a package source of its name, as `conan({ zlib: \'1.3.2\' })` gives them, and how that source merges the graph\'s declarations, as [Package sources](/reference/extension-api/libraries/#package-sources) says.',
                },
                {
                    name: '`language`',
                    text: 'The files of the endings it builds, as [Languages](/reference/extension-api/languages/#languages) says.',
                },
                {
                    name: '`library`, `features`',
                    text: 'Its platform packages, of a library, and its optional parts, as [Libraries](/reference/extension-api/libraries/#libraries) says.',
                },
                {
                    name: '`extensions`',
                    text: 'A function that gives the extensions it needs, called as a config calls them, as `extensions: () => [rust()]`: they come with it, as [The graph](/reference/extension-api/libraries/#the-graph) says. Its package has each as a dependency.',
                },
                {
                    name: '`platforms`',
                    text: 'The platforms it builds for, of `wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl` and `win32`. A build that `-p` asks for another stops, naming it and what brought it. Without it, every one, and a library\'s those its packages are installed for.',
                },
                {
                    name: '`parameters`',
                    text: 'What its call took that the app\'s other extensions read, as `updater({ url, publicKey })` gives github the address its update goes to: a JSON value, which they read with the api\'s `parametersOf(name)`.',
                },
                {
                    name: '`reads`, `holds`',
                    text: 'The options of the app it reads, by their paths in `app({ … })`, as `\'permissions.location\'`, beside its call\'s, and the roles it holds where they are more than its name, as [The host\'s own extensions](/reference/extension-api/host/#the-host-s-own-extensions) says.',
                },
                {
                    name: '`doctor`',
                    text: 'What `crossbind doctor` says of the extension\'s needs on this machine and in the project, as [Doctor](/reference/extension-api/api/#doctor) says.',
                },
                {
                    name: '`host`',
                    text: 'A function that loads the role of the extension that hosts apps, as `app()` gives it, which crossbind asks, once its state has loaded, for `crossbind app`\'s commands, an app\'s build and page, its licenses and the preview. A project that is an app and lists none stops, naming `crossbind add @crossbind/extension-app`.',
                },
            ],
        },
        { type: 'p', text: 'What a platform adds:' },
        {
            type: 'ul',
            items: [
                '`sources` (all): Its own sources: C `.c` and C++ `.cpp`, `.cc` or `.cxx`, and on `macos` and `ios` Objective-C `.m` and Objective-C++ `.mm` too, which compile with ARC, and Swift `.swift`, which swiftc compiles first into the extension\'s module, its name with underscores for dashes, for the app\'s deployment targets. Its entry stays C++: Objective-C and Objective-C++ import `<module>-Swift.h`, which declares the module\'s `@objc` classes and `@_cdecl` functions, and C++ declares such a function itself, as `extern "C" int32_t probe_swift_sum(int32_t, int32_t) noexcept;`.',
                '`includes`, `defines` (all): Its folders of includes and its macros on that platform, beside `app.includes`\' and `app.defines`\'.',
                '`files` (all): The files and folders the app carries for it on that platform, beside `app.files`\'.',
                '`frameworks` (`macos`, `ios`): The Apple frameworks the app links, as `UniformTypeIdentifiers`.',
                '`libraries` (`linux`, `windows`, `android`): The libraries the app links: Windows\' own, as `comctl32`, and on Linux those of crossbind\'s sysroot and of its `packages`.',
                '`packages` (`linux`): Ubuntu 22.04 packages beyond crossbind\'s sysroot, each as `"<arch> <file> <sha256>"`, of `amd64` or `arm64`, the SHA-256 the archive\'s Packages index gives, as `\'amd64 libzstd-dev_1.4.8+dfsg-3build1_amd64.deb 9712…\'`: crossbind downloads each once from Launchpad, checks it, and unpacks a target\'s into a sysroot of the extension\'s own, whose `usr/include` and each folder in it its sources include, and whose libraries the app links against, so a `-dev` package comes with its library\'s. A target whose architecture it lists none of stops the build.',
                '`depends` (`linux`): What the app\'s Debian package depends on beside WebKitGTK and GTK, as its `Depends` takes a relation, as `\'libzstd1\'` or `\'libsecret-1-0 (>= 0.20.5)\'`: its users\' systems load the libraries its `packages` gave at run time.',
                '`maven`, `verification` (`android`): Maven libraries its Java and Kotlin use, each of one version, as `\'org.jsoup:jsoup:1.18.1\'`, and a file of the checksums of each file Gradle resolves for them, as Gradle\'s `--write-verification-metadata sha256` writes them into a project of the same dependencies: the app\'s Gradle project then resolves online, beside the android-app image\'s cache, and checks every file it resolves against the image\'s checksums and those of its extensions. A file two give other checksums of, and one that trusts files unchecked, stop the build. Both or neither.',
                '`entitlements` (`macos`, `ios`): The entitlements the app takes: on macOS merged with `app({ permissions })`\', on iOS written into the app\'s entitlements file. Two owners that give one key lists join them, and other values that differ stop the build.',
                '`plist` (`macos`, `ios`): Info.plist keys, each with text, a number, a boolean, or a list or an object of them, as `{ NSContactsUsageDescription: reason }` with a reason the extension\'s options take from the app. A key crossbind writes from the app\'s config, as `CFBundleIdentifier` or a reason of `app({ permissions })`, the extension gives with the same value alone; two extensions that give one key lists join them, and other values that differ stop the build.',
                '`privacy` (`ios`): Apple\'s reasons for the required reason API its code calls, as `app({ privacy })` gives them, as `{ userDefaults: [\'CA92.1\'] }`: the app\'s privacy manifest gives them beside `app({ privacy })`\'s.',
                '`targets` (`ios`): Apple\'s app extensions it adds to the app, as a widget, each a target of the app\'s Xcode project of its own, as [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions) says.',
                '`permissions` (`android`): The Android permissions the app asks for, by their full names, as `android.permission.READ_CONTACTS`, beside `app({ permissions })`\', each once. Its Java asks its user for one that asks with the host\'s `afterAsking()`.',
                '`manifest` (`android`): A manifest of its own, as an `AndroidManifest.xml` is, whose elements the app\'s takes: those of the manifest, as `<queries>` and `<uses-feature>`, beside the app\'s, and those of its `<application>`, which has no attributes, as the app\'s are its own, inside the app\'s application. Its `<manifest>` has no attributes but the `android` and `tools` prefixes, and it asks for no permission with `<uses-permission>`, which `permissions` lists. It takes `${applicationId}` as Gradle gives it, as for a `<provider>`\'s authorities.',
                '`resources` (`android`): A folder of Android resources, as `res/` holds them, which join the app\'s: one at a path the app has stops the build, naming the extension. Its Java reads them through the app\'s `dev.crossbind.app.R`.',
                '`cleartext` (`android`): `true` lets the app send plain http to any address, its native code and its webview alike, as its network security config\'s `<base-config cleartextTrafficPermitted="true" />` does: without it, the app sends plain http to `localhost` and `127.0.0.1` alone. A page of the app\'s own origin, an https one, still sends none to another address, as mixed content; a page of an origin an extension serves, `http://<name>.localhost`, reaches a dev server on the network with it. Version 3 of the contract added it; it is for an extension whose pages come from a computer on the app\'s network, as a project\'s, since every other app keeps the default.',
                '`java`, `class` (`android`): The folder of the extension\'s Java, relative to `root`, whose `.java` and Kotlin `.kt` files alone join the app\'s sources, which the Android Gradle plugin compiles together, so that it may hold the manifest and resources as well, and the class in it the app calls, in Java or Kotlin, which implements `dev.crossbind.app.Extension` and has a public constructor without arguments: the app makes one of it, as it starts. Both or neither. An Android extension\'s Java takes the page\'s dialogs, permissions and file inputs, as Android\'s WebView asks for them in Java, and its C++ the rest, as [Android](/reference/extension-api/mobile/#android) says.',
            ],
        },

        { type: 'h2', id: 'versions', text: 'Versions' },
        {
            type: 'p',
            text: 'An extension names the versions of the contract it is written for: `contract: 11`, or a list, as `[11, 12]` for one written for both. Each crossbind takes a range of them, from the oldest it still builds to the newest, `11` to `12` in this one: a build stops on an extension that names none of them, saying what to update, crossbind where the extension names newer ones alone, else the extension\'s package, or `@crossbind/extension-app` where the host\'s own extensions are of another crossbind. Native code tells the versions apart with `CROSSBIND_EXTENSION_CONTRACT`, the newest its host is built for, as `#if CROSSBIND_EXTENSION_CONTRACT >= 12` does, and an Android extension\'s Java with `Extension.CONTRACT`.',
        },
        {
            type: 'p',
            text: 'Version 2 added [package sources](/reference/extension-api/libraries/#package-sources) and changed nothing else: an extension written for 1 builds as it did, and one that gives a `packageSource` names 2, or a build stops, saying so.',
        },
        {
            type: 'p',
            text: 'Version 3 added [origins](/reference/extension-api/routes/#origins) an extension serves, the roles of the pages that call, `fetch()` and Android\'s `cleartext`, and changed nothing else: the app\'s own pages are of the role `app`, which every function and event of an extension written for 1 or 2 reaches as before, and one that gives `app.android.cleartext` names 3.',
        },
        {
            type: 'p',
            text: 'Version 4 added a body to `fetch()`, which takes `POST` and `DELETE` as well, a label of an origin an extension serves, which `Page::label()` gives and the host\'s dialogs are titled with, and a dialog\'s `onCancel()`, and changed nothing else: `fetch()` without a body and `serveOrigin()` without a label are as before.',
        },
        {
            type: 'p',
            text: 'Version 5 added [integrations](/reference/extension-api/languages/#integrations) and changed nothing else: an extension written for 1 to 4 builds as it did, and one that gives an `integration` names 5.',
        },
        {
            type: 'p',
            text: 'Version 6 added a file input\'s `onCancel()`, in the C++ and in Android\'s Java, and the means to finish the activity that Android\'s `startForResult()` started, which it now gives, and changed nothing else: a caller that takes nothing from `startForResult()` is as before.',
        },
        {
            type: 'p',
            text: 'Version 7 added the role `back`, which the host\'s new extension `back` holds, and changed nothing else: an extension written for 1 to 6 builds as it did.',
        },
        {
            type: 'p',
            text: 'Version 8 added Android\'s `setOwnBackground()` and changed nothing else: an extension written for 1 to 7 builds as it did.',
        },
        {
            type: 'p',
            text: 'Version 9 added an extension\'s [`doctor`](/reference/extension-api/api/#doctor), which `crossbind doctor` runs, and changed nothing else: an extension written for 1 to 8 builds as it did, and one that gives a `doctor` names 9.',
        },
        {
            type: 'p',
            text: 'Version 10 added [libraries](/reference/extension-api/libraries/#libraries), an extension\'s own `extensions`, `platforms` and `features`, the [language](/reference/extension-api/languages/#languages) role to an extension a project lists, and to one a project lists its `reads`, its `holds` and the `parameters` of its call, which the app\'s other extensions read with the api\'s `parametersOf`; one that gives any of them names 10. It changed one thing for a package source: the packages a project declares to it are its call\'s, as `conan({ zlib: \'1.3.2\' })` declares them, where they were `packages.<name>` in `crossbind.config.js`, so a source written for 2 to 9 is updated to take them from its options.',
        },
        {
            type: 'p',
            text: 'Version 11 changed the [integration](/reference/extension-api/languages/#integrations) api\'s `licenses()`, which takes the files the page\'s output holds and the folder to write the list to, `licenses(files, { dir })`, where it took Rollup\'s bundle and its root, added its `licensesModule()`, and dropped `rustPackages()`, `packageEntries()`\'s name in version 5. It is the oldest version this crossbind takes: an extension written for 1 to 10 names 11, and changes nothing else unless it is an integration that calls those.',
        },
        {
            type: 'p',
            text: 'Version 12 added what a [language](/reference/extension-api/languages/#languages) whose files bind through a bridge gives, as `cpp`, the folders of a config\'s headers, `headers`, and `host`, which the app host gives, and changed nothing else: an extension written for 11 builds as it did, and a language that gives one of them names 12.',
        },
        {
            type: 'p',
            text: 'A change that every extension written for the contract keeps working with raises only the newest version: a new function, hook, member of a struct or of a request, key of the descriptor or member of the api, and a role a new extension of the host\'s holds. A change that breaks an extension raises the oldest version too, so that an extension names the new version once it is written for it: a name, a signature or a meaning that changes or goes, a hook that runs on another thread or in another order, and a rule of a build\'s or of the app\'s that refuses more. Until crossbind 2.0.0 such a change may come in any release, marked as breaking, with notes on what an extension\'s author changes; from 2.0.0 it waits for a major version. An extension\'s package also names the crossbind versions it works with as a peer dependency.',
        },
        {
            type: 'p',
            text: 'The contract is what this page gives, with `<crossbind/extension.h>` and `<crossbind/app.h>`, and Android\'s `dev.crossbind.app.Extension` and `ExtensionHost`: no other file of crossbind\'s, as one a package imports from `crossbind/src/`, is in it.',
        },
    ],
};
