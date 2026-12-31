// The guide's "React Native" page (src/guide/pages/react-native.js) in Spanish, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Llama a C++ desde apps de React Native y Expo mediante JSI: instalación, Metro, iOS, Android y Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'En Android e iOS tu C++ se compila en bibliotecas nativas dentro de las compilaciones de Gradle y Xcode de la app, y JavaScript las llama mediante JSI, sin WebAssembly. Importas un archivo de encabezado desde un componente, como en la web, y lo llamas después de `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Ejecuta `crossbind build -o react-native -p ios` para el archivo de Xcode o `crossbind build -o react-native -p android` para la aplicación de Android. Gradle y el pod de crossbind solicitan `react-native-module` para el equipo seleccionado. El pod escribe una lista de enlazado para ese SDK, así que las bibliotecas no necesitan podspecs propios. Deja `dist/` y `.crossbind/` fuera del control de versiones.',
    'Set up': 'Configuración',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Instala los paquetes de tiempo de ejecución como dependencias, para que React Native los vincule automáticamente, y `crossbind` como dependencia de desarrollo.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Las compilaciones de Android necesitan Docker o un [ejecutor remoto](/guide/remote-builds/); las de iOS se ejecutan en el Mac. Ambas necesitan las herramientas móviles de [Requisitos previos](/guide/quick-start/#prerequisites). Añade un `crossbind.config.mjs` en la raíz del proyecto; `crossbind add @crossbind/extension-zlib` instala una biblioteca con sus paquetes `-android` e `-ios` y la incluye:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Tu C++ va en `src/native`. Importa su archivo de encabezado desde un componente y llámalo cuando se resuelva `initNative()` (`Native` es una clase de `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Para empezar con una plantilla: `{create} -- my-app Mobile "React Native" "Native CLI"`, o `Expo` como último argumento.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` envuelve la configuración de Metro, como el wrapper más externo; [Metro](/guide/metro/) explica una configuración propia, otros wrappers y los workspaces:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Las bibliotecas de iOS se compilan en el propio equipo Mac, con el Xcode de `/Applications/Xcode.app`, para iOS 15.1 y posterior. Instala los pods y luego ejecuta la app:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Ejecuta `pod install` para añadir las fases de compilación de crossbind. Cuando Xcode compila la app, estas compilan el módulo nativo para el SDK seleccionado y copian sus archivos de datos en la app.',
    'An app on Swift Package Manager': 'Una app con Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'La parte de iOS de crossbind se instala con CocoaPods. En un Mac, `npx @react-native-community/cli init` configura una app nueva de React Native 0.87 o posterior con Swift Package Manager en lugar de CocoaPods: crea la app con `--skip-spm`, o devuelve a CocoaPods una app creada así con `npx react-native spm deinit` y luego ejecuta `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Un ejecutor de macOS alojado en CI tampoco necesita Docker: en un Mac, crossbind crea los puentes de iOS con `@crossbind/bridge-tools`, que npm instala allí junto con crossbind.',
    'Xcode cannot find Node.js': 'Xcode no encuentra Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'La fase de compilación `crossbind` ejecuta `node` por su nombre, desde el entorno de Xcode y no desde el de tu shell. Si no lo encuentra allí, enlázalo una vez: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'No hay un paso aparte: `npm run android` compila los puentes y tu C++ dentro de Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a` y `x86_64`, limitadas a las `reactNativeArchitectures` de la app. Una app para televisores, sobre `react-native-tvos`, compila también `armeabi-v7a` de 32 bits, lo único que ejecutan muchos televisores.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 o posterior, que requiere el script de CMake de la extensión.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'El `ndkVersion` de la app es el NDK con el que compilan las imágenes de crossbind, o uno más reciente: las bibliotecas de Android de crossbind enlazan el `libc++_shared.so` de ese NDK. Con uno más antiguo, o sin ninguno definido, la compilación se detiene e indica la versión que hay que definir en `android/build.gradle`; el prebuild de una app de Expo la define.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'Tu C++ se compila con el NDK de la app en su `minSdkVersion`, 24 cuando la app no define ninguno. Las bibliotecas precompiladas vienen desde la imagen de Android de crossbind, compiladas con el nivel de API 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go no puede cargar tu C++, así que la app necesita proyectos nativos propios, que genera `expo prebuild`. Instala los mismos paquetes de arriba, añade `crossbind` a los plugins de `app.json` y enumera la extensión de React Native en `crossbind.config.mjs` antes del prebuild; `crossbind add @crossbind/extension-react-native` la instala y la enumera en un solo paso.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Durante el prebuild, la extensión prepara el proyecto de iOS para crossbind: solo simuladores arm64, iOS 15.1 como mínimo y el ciclo de vida UIScene que requiere iOS 27. Envuelve la configuración de Metro de Expo de la misma forma:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'La compilación web de Expo compila las mismas importaciones a WebAssembly con los propios comandos de Expo, una vez instalado `react-native-web`: [La compilación web de Expo](/guide/metro/#web) explica lo que hace cada uno.',
    'Threads and files': 'Hilos y archivos',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Las compilaciones de Android e iOS son siempre multihilo, con los propios hilos del dispositivo: no se necesitan encabezados, y `useWorker` no se aplica. `threading` solo cambia la compilación web de Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ abre archivos reales en el sandbox de la app; no hay montajes `/opfs` ni `/memfs`.',
    'Release builds': 'Compilaciones de producción',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'El C++ se compila dentro de la propia compilación de la app, así que una compilación de producción no necesita ningún paso adicional:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Un proyecto de React Native CLI creado con create-crossbind no tiene clave de producción para Android, y un dispositivo no instala una app sin firmar. Hasta que [añadas tu clave](https://reactnative.dev/docs/signed-apk-android), prueba la compilación con `npx react-native run-android --mode deviceTest`.',
    Limits: 'Límites',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 o posterior: con uno anterior, los puentes generados dejan de compilar, con errores sobre `facebook::jsi::UUID` o `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Las compilaciones para el simulador de iOS son solo arm64, así que necesitan un equipo Mac con Apple silicon.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Una función recién importada del archivo de encabezado de una biblioteca solo funciona después de la siguiente compilación nativa; hasta entonces la llamada falla con `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) y [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) son apps completas.',
};
