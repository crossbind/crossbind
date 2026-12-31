// The guide's "React Native" page (src/guide/pages/react-native.js) in German, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Rufe C++ aus React-Native- und Expo-Apps über JSI auf: Installation, Metro, iOS, Android und Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Unter Android und iOS wird dein C++ in den Gradle- und Xcode-Builds der App zu nativen Bibliotheken kompiliert, und JavaScript ruft sie über JSI auf, ohne WebAssembly. Du importierst eine Header-Datei aus einer Komponente, wie im Web, und rufst sie nach `initNative()` auf.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Führe `crossbind build -o react-native -p ios` für das Xcode-Archiv oder `crossbind build -o react-native -p android` für die Android-Anwendung aus. Gradle und der crossbind-Pod fordern `react-native-module` für den gewählten Rechner an. Der Pod schreibt eine Link-Liste für dieses SDK, sodass Bibliotheken keine eigenen Podspecs brauchen. Halte `dist/` und `.crossbind/` aus der Versionsverwaltung heraus.',
    'Set up': 'Einrichtung',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Installiere die Laufzeitpakete als Abhängigkeiten, damit React Native sie automatisch verlinkt, und `crossbind` als Entwicklungsabhängigkeit.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Android-Builds brauchen Docker oder einen [Remote-Runner](/guide/remote-builds/); iOS-Builds laufen auf dem Mac. Beide brauchen die Mobile-Tools aus [Voraussetzungen](/guide/quick-start/#prerequisites). Lege eine `crossbind.config.mjs` im Projektstamm an; `crossbind add @crossbind/extension-zlib` installiert eine Bibliothek mit ihren `-android`- und `-ios`-Paketen und listet ihn:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Dein C++ gehört in `src/native`. Importiere seine Header-Datei aus einer Komponente und rufe sie auf, sobald `initNative()` aufgelöst ist (`Native` ist eine Klasse in `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Um stattdessen mit einer Vorlage zu beginnen: `{create} -- my-app Mobile "React Native" "Native CLI"` oder `Expo` als letztes Argument.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` umschließt die Konfiguration von Metro als äußerster Wrapper; [Metro](/guide/metro/) behandelt eine eigene Konfiguration, andere Wrapper und Workspaces:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'iOS-Bibliotheken werden auf dem Mac selbst gebaut, mit dem Xcode unter `/Applications/Xcode.app`, für iOS 15.1 und neuer. Installiere die Pods und führe dann die App aus:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Führe `pod install` aus, um die Build-Phasen von crossbind hinzuzufügen. Wenn Xcode die App baut, bauen sie das native Modul für das gewählte SDK und kopieren seine Datendateien in die App.',
    'An app on Swift Package Manager': 'Eine App mit Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'Die iOS-Seite von crossbind wird mit CocoaPods installiert. Auf einem Mac richtet `npx @react-native-community/cli init` eine neue App ab React Native 0.87 statt mit CocoaPods mit Swift Package Manager ein: Erstelle die App mit `--skip-spm`, oder hole eine so erstellte App mit `npx react-native spm deinit` zu CocoaPods zurück und führe dann `pod install` aus.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Ein gehosteter macOS-Runner in CI braucht ebenfalls kein Docker: Auf einem Mac erstellt crossbind die iOS-Bridges mit `@crossbind/bridge-tools`, das npm dort mit crossbind installiert.',
    'Xcode cannot find Node.js': 'Xcode findet Node.js nicht',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'Die Build-Phase `crossbind` führt `node` über den Namen aus, aus der Umgebung von Xcode statt aus der deiner Shell. Wird es dort nicht gefunden, verlinke es einmal: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Es gibt keinen eigenen Schritt: `npm run android` baut die Bridges und dein C++ in Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABIs: `arm64-v8a` und `x86_64`, eingeschränkt auf die `reactNativeArchitectures` der App. Eine App für Fernseher auf Basis von `react-native-tvos` wird auch für `armeabi-v7a` mit 32 Bit gebaut, das auf vielen Fernsehern als Einziges läuft.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 oder neuer, das das CMake-Skript der Erweiterung verlangt.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'Die `ndkVersion` der App ist das NDK, mit dem die Images von crossbind bauen, oder ein neueres: Die Android-Bibliotheken von crossbind linken die `libc++_shared.so` dieses NDK. Bei einem älteren oder ohne gesetzte Version bricht der Build ab und nennt die Version, die in `android/build.gradle` zu setzen ist; der Prebuild einer Expo-App setzt sie.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'Dein C++ wird mit dem NDK der App für ihre `minSdkVersion` kompiliert, 24, wenn die App keine setzt. Die vorkompilierten Bibliotheken kommen aus dem Android-Image von crossbind, gebaut für API-Level 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go kann dein C++ nicht laden, daher braucht die App eigene native Projekte, die `expo prebuild` generiert. Installiere dieselben Pakete wie oben, füge `crossbind` zu den Plugins in `app.json` hinzu und trage die React-Native-Erweiterung vor dem Prebuild in `crossbind.config.mjs` ein; `crossbind add @crossbind/extension-react-native` installiert sie und trägt sie in einem Schritt ein.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Während des Prebuilds richtet die Erweiterung das iOS-Projekt für crossbind ein: nur arm64-Simulatoren, mindestens iOS 15.1 und den UIScene-Lebenszyklus, den iOS 27 verlangt. Umschließe die eigene Metro-Konfiguration von Expo genauso:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'Der Web-Build von Expo kompiliert dieselben Importe mit den eigenen Befehlen von Expo zu WebAssembly, sobald `react-native-web` installiert ist: [Der Web-Build von Expo](/guide/metro/#web) beschreibt, was jeder tut.',
    'Threads and files': 'Threads und Dateien',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Android- und iOS-Builds nutzen immer mehrere Threads, mit den eigenen Threads des Geräts: Es sind keine Header nötig, und `useWorker` gilt nicht. `threading` ändert nur den Web-Build von Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ öffnet echte Dateien in der Sandbox der App; es gibt keine Einbindungen unter `/opfs` oder `/memfs`.',
    'Release builds': 'Release-Builds',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'Das C++ wird im eigenen Build der App kompiliert, daher braucht ein Release-Build keinen zusätzlichen Schritt:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Ein React-Native-CLI-Projekt aus create-crossbind hat keinen Android-Release-Schlüssel, und ein Gerät installiert keine unsignierte App. Bis Sie [Ihren Schlüssel hinzufügen](https://reactnative.dev/docs/signed-apk-android), testen Sie den Build mit `npx react-native run-android --mode deviceTest`.',
    Limits: 'Grenzen',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 oder neuer: Mit einer älteren Version lassen sich die generierten Bridges nicht mehr kompilieren, mit Fehlern zu `facebook::jsi::UUID` oder `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Builds für den iOS-Simulator gibt es nur für arm64, daher brauchen sie einen Mac mit Apple Chip.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Eine Funktion, die neu aus der Header-Datei einer Bibliothek importiert wird, funktioniert erst nach dem nächsten nativen Build; bis dahin schlägt der Aufruf mit `... is not bound in the native module` fehl.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) und [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) sind vollständige Apps.',
};
