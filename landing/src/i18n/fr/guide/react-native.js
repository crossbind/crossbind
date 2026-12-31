// The guide's "React Native" page (src/guide/pages/react-native.js) in French, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Appelez du C++ depuis des apps React Native et Expo via JSI\u00a0: installation, Metro, iOS, Android et Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Sur Android et iOS, votre C++ est compilé en bibliothèques natives dans les builds Gradle et Xcode de l’app, et JavaScript les appelle via JSI, sans WebAssembly. Vous importez un fichier d’en-tête depuis un composant, comme sur le Web, et vous l’appelez après `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Exécutez `crossbind build -o react-native -p ios` pour l’archive Xcode ou `crossbind build -o react-native -p android` pour l’application Android. Gradle et le pod crossbind demandent `react-native-module` pour la machine sélectionnée. Le pod écrit une liste d’édition de liens pour ce SDK, si bien que les bibliothèques n’ont pas besoin de podspecs propres. Gardez `dist/` et `.crossbind/` hors du contrôle de version.',
    'Set up': 'Mise en place',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Installez les paquets d’exécution comme dépendances, pour que l’autolinking de React Native les prenne en charge, et `crossbind` comme dépendance de développement.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Les builds Android demandent Docker ou un [runner distant](/guide/remote-builds/)\u202f; les builds iOS s’exécutent sur le Mac. Les deux demandent les outils mobiles des [Prérequis](/guide/quick-start/#prerequisites). Ajoutez un `crossbind.config.mjs` à la racine du projet\u202f; `crossbind add @crossbind/extension-zlib` installe une bibliothèque avec ses paquets `-android` et `-ios` et la liste\u00a0:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Votre C++ va dans `src/native`. Importez son fichier d’en-tête depuis un composant et appelez-le une fois la promesse de `initNative()` résolue (`Native` est une classe de `src/native/native.h`)\u00a0:',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Pour partir plutôt d’un modèle\u00a0: `{create} -- my-app Mobile "React Native" "Native CLI"`, ou `Expo` comme dernier argument.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` enveloppe la configuration de Metro, en tant que surcouche la plus externe\u202f; [Metro](/guide/metro/) traite de votre propre configuration, des autres surcouches et des espaces de travail\u00a0:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Les bibliothèques iOS se compilent sur le Mac lui-même, avec le Xcode situé dans `/Applications/Xcode.app`, pour iOS 15.1 et versions ultérieures. Installez les pods, puis lancez l’app\u00a0:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Exécutez `pod install` pour ajouter les phases de build de crossbind. Quand Xcode compile l’app, elles compilent le module natif pour le SDK sélectionné et copient ses fichiers de données dans l’app.',
    'An app on Swift Package Manager': 'Une app sous Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'La partie iOS de crossbind s’installe avec CocoaPods. Sur un Mac, `npx @react-native-community/cli init` configure une nouvelle app React Native 0.87 ou plus récente avec Swift Package Manager au lieu de CocoaPods\u00a0: créez l’app avec `--skip-spm`, ou ramenez à CocoaPods une app créée ainsi avec `npx react-native spm deinit`, puis lancez `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Un runner macOS hébergé en CI n’a pas non plus besoin de Docker\u00a0: sur un Mac, crossbind crée les bridges iOS avec `@crossbind/bridge-tools`, que npm y installe avec crossbind.',
    'Xcode cannot find Node.js': 'Xcode ne trouve pas Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'La phase de build `crossbind` lance `node` par son nom, depuis l’environnement de Xcode et non celui de votre shell. S’il n’y est pas trouvé, créez une fois pour toutes un lien symbolique\u00a0: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Il n’y a pas d’étape séparée\u00a0: `npm run android` compile les bridges et votre C++ dans Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI\u00a0: `arm64-v8a` et `x86_64`, restreintes aux `reactNativeArchitectures` de l’app. Une app pour téléviseurs, basée sur `react-native-tvos`, se compile aussi pour `armeabi-v7a` en 32 bits, le seul que de nombreux téléviseurs exécutent.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 ou version ultérieure, que requiert le script CMake de l’extension.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'Le `ndkVersion` de l’app est le NDK avec lequel compilent les images de crossbind, ou un plus récent\u00a0: les bibliothèques Android de crossbind lient le `libc++_shared.so` de ce NDK. Avec un NDK plus ancien, ou sans valeur définie, le build s’arrête et nomme la version à définir dans `android/build.gradle`\u202f; le prebuild d’une app Expo la définit.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'Votre C++ se compile avec le NDK de l’app, pour son `minSdkVersion` (24 si l’app n’en définit pas). Les bibliothèques précompilées arrivent depuis l’image Android de crossbind, compilées pour le niveau d’API 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go ne peut pas charger votre C++\u00a0: l’app a donc besoin de ses propres projets natifs, que génère `expo prebuild`. Installez les mêmes paquets que ci-dessus, ajoutez `crossbind` aux plugins de `app.json` et déclarez l’extension React Native dans `crossbind.config.mjs` avant le prebuild\u202f; `crossbind add @crossbind/extension-react-native` l’installe et la déclare en une seule étape.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Pendant le prebuild, l’extension prépare le projet iOS pour crossbind\u00a0: simulateurs arm64 uniquement, iOS 15.1 au minimum, et le cycle de vie UIScene qu’exige iOS 27. Enveloppez de la même façon la configuration Metro d’Expo\u00a0:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'Le build web d’Expo compile les mêmes imports en WebAssembly avec les propres commandes d’Expo, une fois `react-native-web` installé\u00a0: [Le build web d’Expo](/guide/metro/#web) décrit ce que fait chacune.',
    'Threads and files': 'Threads et fichiers',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Un build Android ou iOS est toujours multithread, avec les threads de l’appareil lui-même\u00a0: aucun en-tête HTTP n’est nécessaire, et `useWorker` ne s’applique pas. `threading` ne change que le build web d’Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'Le C++ ouvre de vrais fichiers dans le bac à sable de l’app\u202f; il n’y a pas de points de montage `/opfs` ni `/memfs`.',
    'Release builds': 'Builds de production',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'Le C++ se compile dans le build de l’app elle-même, si bien qu’un build de production ne demande aucune étape supplémentaire\u00a0:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Un projet React Native CLI créé avec create-crossbind n’a pas de clé de production Android, et un appareil n’installe pas d’app non signée. En attendant d’[ajouter votre clé](https://reactnative.dev/docs/signed-apk-android), essayez le build avec `npx react-native run-android --mode deviceTest`.',
    Limits: 'Limites',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 ou version ultérieure\u00a0: sur une version plus ancienne, les bridges générés ne se compilent plus, avec des erreurs sur `facebook::jsi::UUID` ou `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Les builds pour le simulateur iOS sont uniquement arm64\u00a0: ils exigent donc un Mac avec puce Apple.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Une fonction nouvellement importée depuis le fichier d’en-tête d’une bibliothèque ne fonctionne qu’après le build natif suivant\u202f; d’ici là, l’appel échoue avec `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) et [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) sont des apps complètes.',
};
