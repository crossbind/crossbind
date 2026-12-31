// The guide's "React Native" page (src/guide/pages/react-native.js) in Polish, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Wywołuj kod C++ z aplikacji React Native i Expo przez JSI: instalacja, Metro, iOS, Android i Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'W systemach Android i iOS Twój kod C++ jest kompilowany do bibliotek natywnych, gdy Gradle i Xcode budują aplikację, a kod JavaScript wywołuje je przez JSI, bez WebAssembly. Importujesz plik nagłówkowy w komponencie, tak jak w aplikacji webowej, i wywołujesz go po `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Uruchom `crossbind build -o react-native -p ios`, aby uzyskać archiwum dla środowiska Xcode, lub `crossbind build -o react-native -p android`, aby uzyskać aplikację dla systemu Android. Narzędzie Gradle i pod crossbind żądają `react-native-module` dla wybranej maszyny. Pod zapisuje jedną listę linkowania dla tego SDK, więc biblioteki nie potrzebują własnych plików podspec. Trzymaj `dist/` i `.crossbind/` poza kontrolą wersji.',
    'Set up': 'Konfiguracja',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Zainstaluj pakiety środowiska uruchomieniowego jako zależności, aby React Native połączył je automatycznie (autolinking), a pakiet `crossbind` jako zależność deweloperską.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Budowanie dla systemu Android wymaga narzędzia Docker lub [zdalnego runnera](/guide/remote-builds/); budowanie dla systemu iOS działa na komputerze Mac. Oba wymagają narzędzi mobilnych z sekcji [Wymagania wstępne](/guide/quick-start/#prerequisites). Dodaj plik `crossbind.config.mjs` w katalogu głównym projektu; `crossbind add @crossbind/extension-zlib` instaluje bibliotekę z jej pakietami `-android` i `-ios` i wpisuje ją na listę:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Twój kod C++ trafia do `src/native`. Zaimportuj jego plik nagłówkowy w komponencie i wywołaj go, gdy Promise zwrócony przez `initNative()` się rozwiąże (`Native` to klasa w `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Aby zamiast tego zacząć od szablonu: `{create} -- my-app Mobile "React Native" "Native CLI"` albo `Expo` jako ostatni argument.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` opakowuje konfigurację narzędzia Metro jako najbardziej zewnętrzne opakowanie; strona [Metro](/guide/metro/) opisuje własną konfigurację, inne opakowania i obszary robocze:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Biblioteki dla systemu iOS są budowane na samym komputerze Mac, przy użyciu środowiska Xcode z `/Applications/Xcode.app`, dla systemu iOS 15.1 i nowszych. Zainstaluj pody, a potem uruchom aplikację:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Uruchom `pod install`, aby dodać fazy budowania crossbind. Gdy środowisko Xcode buduje aplikację, fazy te budują moduł natywny dla wybranego SDK i kopiują jego pliki danych do aplikacji.',
    'An app on Swift Package Manager': 'Aplikacja na Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'Część crossbind dla systemu iOS instaluje się przez CocoaPods. Na komputerze Mac polecenie `npx @react-native-community/cli init` konfiguruje nową aplikację React Native 0.87 lub nowszą nie przez CocoaPods, lecz przez Swift Package Manager: utwórz aplikację z `--skip-spm` albo przywróć tak utworzoną aplikację do CocoaPods poleceniem `npx react-native spm deinit`, a potem uruchom `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Hostowany runner macOS w CI też nie potrzebuje kontenera Docker: na komputerze Mac crossbind tworzy mosty iOS za pomocą `@crossbind/bridge-tools`, które npm instaluje tam razem z crossbind.',
    'Xcode cannot find Node.js': 'Xcode nie może znaleźć środowiska Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'Faza budowania `crossbind` uruchamia `node` po nazwie, w środowisku Xcode, a nie w Twojej powłoce. Jeśli nie zostanie tam znaleziony, utwórz raz dowiązanie: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Nie ma osobnego kroku: `npm run android` buduje mosty i Twój kod C++ w ramach Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a` i `x86_64`, zawężone do `reactNativeArchitectures` aplikacji. Aplikacja dla telewizorów, oparta na `react-native-tvos`, jest budowana także dla 32-bitowego `armeabi-v7a`, jedynego, które działa na wielu telewizorach.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 lub nowszy, którego wymaga skrypt CMake rozszerzenia.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '`ndkVersion` aplikacji to NDK, z którym budują obrazy crossbind, albo nowsze: biblioteki crossbind dla systemu Android linkują `libc++_shared.so` z tego NDK. Przy starszym albo gdy nie jest ustawione, budowanie zatrzymuje się i podaje wersję do ustawienia w `android/build.gradle`; w aplikacji Expo ustawia ją generowanie projektów natywnych (prebuild).',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'Twój kod C++ kompiluje się z NDK aplikacji przy jej `minSdkVersion`, czyli 24, gdy aplikacja jej nie ustawia. Gotowe biblioteki pochodzą z obrazu Android platformy crossbind i są zbudowane dla poziomu API 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go nie może załadować Twojego kodu C++, więc aplikacja potrzebuje własnych projektów natywnych, które generuje `expo prebuild`. Zainstaluj te same pakiety co wyżej, dodaj `crossbind` do wtyczek w `app.json` i przed generowaniem projektów natywnych wpisz rozszerzenie React Native w `crossbind.config.mjs`; `crossbind add @crossbind/extension-react-native` instaluje je i wpisuje w jednym kroku.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Podczas generowania projektów natywnych rozszerzenie konfiguruje projekt iOS dla platformy crossbind: tylko symulatory arm64, co najmniej iOS 15.1 i cykl życia UIScene wymagany przez system iOS 27. Własną konfigurację Metro frameworka Expo opakuj w ten sam sposób:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'Kompilacja webowa Expo kompiluje te same importy do WebAssembly własnymi poleceniami Expo, gdy zainstalowany jest `react-native-web`: [Kompilacja webowa Expo](/guide/metro/#web) opisuje, co robi każde z nich.',
    'Threads and files': 'Wątki i pliki',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Kompilacje dla systemów Android i iOS są zawsze wielowątkowe i korzystają z wątków urządzenia: nagłówki nie są potrzebne, a `useWorker` nie ma zastosowania. `threading` zmienia tylko kompilację webową frameworka Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'Kod C++ otwiera prawdziwe pliki w izolowanym środowisku (sandbox) aplikacji; nie ma punktów montowania `/opfs` ani `/memfs`.',
    'Release builds': 'Kompilacje produkcyjne',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'Kod C++ kompiluje się w ramach budowania samej aplikacji, więc kompilacja produkcyjna nie wymaga dodatkowego kroku:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Projekt React Native CLI utworzony przez create-crossbind nie ma klucza produkcyjnego dla Androida, a urządzenie nie zainstaluje niepodpisanej aplikacji. Dopóki nie [dodasz własnego klucza](https://reactnative.dev/docs/signed-apk-android), wypróbuj kompilację poleceniem `npx react-native run-android --mode deviceTest`.',
    Limits: 'Ograniczenia',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 lub nowszy: w starszym wygenerowane mosty przestają się kompilować z błędami dotyczącymi `facebook::jsi::UUID` lub `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Kompilacje dla symulatora iOS są tylko arm64, więc wymagają komputera Mac z czipem Apple.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Funkcja nowo zaimportowana z pliku nagłówkowego biblioteki działa dopiero po następnym budowaniu natywnym; do tego czasu wywołanie kończy się błędem `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) i [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) to kompletne aplikacje.',
};
