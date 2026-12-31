// The guide's "React Native" page (src/guide/pages/react-native.js) in Russian, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Вызывайте C++ из приложений React Native и Expo через JSI: установка, Metro, iOS, Android и Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'На Android и iOS ваш C++ компилируется в нативные библиотеки внутри сборок Gradle и Xcode самого приложения, а JavaScript вызывает их через JSI, без WebAssembly. Вы импортируете заголовочный файл из компонента, как в вебе, и вызываете его после `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Запустите `crossbind build -o react-native -p ios`, чтобы получить архив для Xcode, или `crossbind build -o react-native -p android`, чтобы получить приложение для Android. Gradle и pod crossbind запрашивают `react-native-module` для выбранной машины. Pod записывает один список линковки для этого SDK, поэтому библиотекам не нужны отдельные podspec. Не добавляйте `dist/` и `.crossbind/` в систему контроля версий.',
    'Set up': 'Настройка',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Установите пакеты рантайма как зависимости, чтобы React Native связал их автоматически (autolinking), а `crossbind`\u00a0— как dev-зависимость.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Сборкам для Android нужен Docker или [удалённый раннер](/guide/remote-builds/); сборки для iOS выполняются на Mac. Обоим нужны мобильные инструменты из раздела [Требования](/guide/quick-start/#prerequisites). Добавьте `crossbind.config.mjs` в корень проекта; `crossbind add @crossbind/extension-zlib` устанавливает библиотеку с её пакетами `-android` и `-ios` и добавляет её в список:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'Ваш C++ лежит в `src/native`. Импортируйте его заголовочный файл из компонента и вызывайте его, когда завершится `initNative()` (`Native`\u00a0— класс в `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Чтобы начать с шаблона: `{create} -- my-app Mobile "React Native" "Native CLI"` или `Expo` последним аргументом.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` оборачивает конфигурацию Metro как самая внешняя обёртка; о собственной конфигурации, других обёртках и рабочих пространствах\u00a0— в разделе [Metro](/guide/metro/):',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Библиотеки для iOS собираются на самом Mac, с Xcode из `/Applications/Xcode.app`, для iOS 15.1 и новее. Установите поды, затем запустите приложение:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Выполните `pod install`, чтобы добавить фазы сборки crossbind. Когда Xcode собирает приложение, они собирают нативный модуль для выбранного SDK и копируют его файлы данных в приложение.',
    'An app on Swift Package Manager': 'Приложение на Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'iOS-часть crossbind устанавливается через CocoaPods. На Mac команда `npx @react-native-community/cli init` настраивает новое приложение на React Native 0.87 и новее не через CocoaPods, а через Swift Package Manager: создайте приложение с `--skip-spm` или верните созданное так приложение на CocoaPods командой `npx react-native spm deinit`, а затем выполните `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Размещённому раннеру macOS в CI Docker тоже не нужен: на Mac crossbind создаёт мосты для iOS с помощью `@crossbind/bridge-tools`, который npm устанавливает там вместе с crossbind.',
    'Xcode cannot find Node.js': 'Xcode не находит Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'Этап сборки `crossbind` запускает `node` по имени, из окружения Xcode, а не вашей оболочки. Если там его нет, один раз создайте ссылку: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Отдельного шага нет: `npm run android` собирает мосты и ваш C++ внутри Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a` и `x86_64`, сужаемые до `reactNativeArchitectures` приложения. Приложение для телевизоров на `react-native-tvos` собирается и для 32-битного `armeabi-v7a`: многие телевизоры выполняют только его.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 или новее, которого требует CMake-скрипт расширения.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '`ndkVersion` приложения\u00a0— это NDK, с которым собирают образы crossbind, или более новый: библиотеки crossbind для Android линкуют `libc++_shared.so` этого NDK. С более старым или когда он не задан, сборка останавливается и называет версию, которую нужно указать в `android/build.gradle`; в приложении Expo её задаёт prebuild.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 33.":
        'Ваш C++ компилируется с NDK приложения при его `minSdkVersion`\u00a0— 24, если приложение его не задаёт. Готовые библиотеки поставляются из Android-образа crossbind, собранными под API level 33.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go не может загрузить ваш C++, поэтому приложению нужны собственные нативные проекты, которые генерирует `expo prebuild`. Установите те же пакеты, что выше, добавьте `crossbind` в плагины `app.json` и перечислите расширение React Native в `crossbind.config.mjs` до prebuild; `crossbind add @crossbind/extension-react-native` устанавливает и перечисляет его за один шаг.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Во время prebuild расширение настраивает проект iOS для crossbind: только симуляторы arm64, iOS не ниже 15.1 и жизненный цикл UIScene, которого требует iOS 27. Оберните собственную конфигурацию Metro в Expo так же:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'Веб-сборка Expo компилирует те же импорты в WebAssembly собственными командами Expo, когда установлен `react-native-web`: что делает каждая из них, описано в разделе [Веб-сборка Expo](/guide/metro/#web).',
    'Threads and files': 'Потоки и файлы',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Сборки для Android и iOS всегда многопоточные, с собственными потоками устройства: заголовки не нужны, а `useWorker` не действует. `threading` меняет только веб-сборку Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ открывает настоящие файлы в изолированной среде приложения; монтирований `/opfs` и `/memfs` нет.',
    'Release builds': 'Релизные сборки',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ компилируется внутри собственной сборки приложения, поэтому релизной сборке не нужен дополнительный шаг:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'В проекте React Native CLI, созданном через create-crossbind, нет релизного ключа Android, а устройство не устанавливает неподписанное приложение. Пока вы не [добавите свой ключ](https://reactnative.dev/docs/signed-apk-android), проверяйте сборку командой `npx react-native run-android --mode deviceTest`.',
    Limits: 'Ограничения',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 или новее: на более старой версии сгенерированные мосты перестают компилироваться с ошибками о `facebook::jsi::UUID` или `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Сборки для симулятора iOS только arm64, поэтому им нужен Mac на Apple silicon.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Функция, только что импортированная из заголовочного файла библиотеки, работает только после следующей нативной сборки; до тех пор вызов завершается ошибкой `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) и [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo)\u00a0— готовые приложения.',
};
