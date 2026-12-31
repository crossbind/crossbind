// The guide's "React Native" page (src/guide/pages/react-native.js) in Italian, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Chiama C++ da app React Native ed Expo tramite JSI: installazione, Metro, iOS, Android ed Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Su Android e iOS il tuo C++ viene compilato in librerie native dentro le build Gradle e Xcode dell’app, e JavaScript le chiama tramite JSI, senza WebAssembly. Importi un file di intestazione (header) da un componente, come sul web, e lo chiami dopo `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Esegui `crossbind build -o react-native -p ios` per l’archivio Xcode o `crossbind build -o react-native -p android` per l’applicazione Android. Gradle e il pod di crossbind richiedono `react-native-module` per la macchina selezionata. Il pod scrive un elenco di linking per quell’SDK, così le librerie non hanno bisogno di podspec proprie. Tieni `dist/` e `.crossbind/` fuori dal controllo di versione.',
    'Set up': 'Configurazione',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Installa i pacchetti runtime come dipendenze, così React Native li collega automaticamente (autolinking), e `crossbind` come dipendenza di sviluppo.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Le build Android richiedono Docker o un [runner remoto](/guide/remote-builds/); le build iOS girano sul Mac. Entrambe richiedono gli strumenti mobile dei [Prerequisiti](/guide/quick-start/#prerequisites). Aggiungi un `crossbind.config.mjs` nella radice del progetto; `crossbind add @crossbind/extension-zlib` installa una libreria con i suoi pacchetti `-android` e `-ios` e la elenca:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Il tuo C++ va in `src/native`. Importa il suo file di intestazione da un componente e chiamalo quando `initNative()` si risolve (`Native` è una classe in `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Per partire invece da un template: `{create} -- my-app Mobile "React Native" "Native CLI"`, oppure `Expo` come ultimo argomento.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` avvolge la configurazione di Metro, come wrapper più esterno; [Metro](/guide/metro/) tratta una tua configurazione, altri wrapper e i workspace:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Le librerie iOS si compilano sul Mac stesso, con l’Xcode in `/Applications/Xcode.app`, per iOS 15.1 e versioni successive. Installa i pod, poi esegui l’app:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Esegui `pod install` per aggiungere le fasi di build di crossbind. Quando Xcode compila l’app, queste compilano il modulo nativo per l’SDK selezionato e copiano i suoi file di dati nell’app.',
    'An app on Swift Package Manager': 'Un’app con Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'La parte iOS di crossbind si installa con CocoaPods. Su un Mac, `npx @react-native-community/cli init` configura una nuova app React Native 0.87 o successiva con Swift Package Manager invece che con CocoaPods: crea l’app con `--skip-spm`, oppure riporta a CocoaPods un’app creata così con `npx react-native spm deinit`, poi esegui `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Anche un runner macOS ospitato nella CI non ha bisogno di Docker: su un Mac, crossbind crea i bridge iOS con `@crossbind/bridge-tools`, che lì npm installa insieme a crossbind.',
    'Xcode cannot find Node.js': 'Xcode non trova Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'La fase di build `crossbind` esegue `node` per nome, dall’ambiente di Xcode invece che da quello della tua shell. Se lì non viene trovato, crea una volta un collegamento: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Non c’è un passaggio separato: `npm run android` compila i bridge e il tuo C++ dentro Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a` e `x86_64`, ristrette alle `reactNativeArchitectures` dell’app. Un’app per TV, basata su `react-native-tvos`, viene compilata anche per `armeabi-v7a` a 32 bit, l’unica che molte TV eseguono.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 o versioni successive, richiesto dallo script CMake dell’estensione.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'Il `ndkVersion` dell’app è l’NDK con cui compilano le immagini di crossbind, o uno più recente: le librerie Android di crossbind collegano la `libc++_shared.so` di quell’NDK. Con uno più vecchio, o senza alcuno impostato, la build si ferma e indica la versione da impostare in `android/build.gradle`; il prebuild di un’app Expo la imposta.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'Il tuo C++ viene compilato con l’NDK dell’app al suo `minSdkVersion`, 24 se l’app non ne imposta uno. Le librerie precompilate arrivano dall’immagine Android di crossbind, compilate per il livello API 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go non può caricare il tuo C++, quindi l’app ha bisogno di propri progetti nativi, che `expo prebuild` genera. Installa gli stessi pacchetti di sopra, aggiungi `crossbind` ai plugin di `app.json` ed elenca l’estensione React Native in `crossbind.config.mjs` prima del prebuild; `crossbind add @crossbind/extension-react-native` la installa e la elenca in un solo passaggio.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Durante il prebuild l’estensione configura il progetto iOS per crossbind: solo simulatori arm64, almeno iOS 15.1 e il ciclo di vita UIScene richiesto da iOS 27. Avvolgi allo stesso modo la configurazione Metro di Expo:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'La build web di Expo compila gli stessi import in WebAssembly con i comandi di Expo stessi, una volta installato `react-native-web`: [La build web di Expo](/guide/metro/#web) spiega cosa fa ciascuno.',
    'Threads and files': 'Thread e file',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Le build Android e iOS sono sempre multithread, con i thread del dispositivo stesso: non servono intestazioni, e `useWorker` non si applica. `threading` cambia solo la build web di Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'Il C++ apre file reali nella sandbox dell’app; non ci sono montaggi `/opfs` o `/memfs`.',
    'Release builds': 'Build di release',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'Il C++ viene compilato dentro la build dell’app stessa, quindi una build di release non richiede passaggi aggiuntivi:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Un progetto React Native CLI creato con create-crossbind non ha una chiave di release per Android, e un dispositivo non installa un’app non firmata. Finché non [aggiungi la tua chiave](https://reactnative.dev/docs/signed-apk-android), prova la build con `npx react-native run-android --mode deviceTest`.',
    Limits: 'Limiti',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 o successivo: con uno più vecchio i bridge generati smettono di compilarsi, con errori su `facebook::jsi::UUID` o `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Le build per il simulatore iOS sono solo arm64, quindi richiedono un Mac con Apple silicon.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Una funzione appena importata dal file di intestazione di una libreria funziona solo dopo la build nativa successiva; fino ad allora la chiamata fallisce con `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) e [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) sono app complete.',
};
