// The guide's "React Native" page (src/guide/pages/react-native.js) in Brazilian Portuguese, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Chame C++ a partir de apps React Native e Expo via JSI: instalação, Metro, iOS, Android e Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'No Android e no iOS, o seu C++ é compilado em bibliotecas nativas dentro das compilações do Gradle e do Xcode do app, e o JavaScript as chama via JSI, sem WebAssembly. Você importa um arquivo de cabeçalho em um componente, como na web, e o chama depois de `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Execute `crossbind build -o react-native -p ios` para o arquivo do Xcode ou `crossbind build -o react-native -p android` para o aplicativo Android. O Gradle e o pod do crossbind pedem `react-native-module` para a máquina selecionada. O pod escreve uma lista de vinculação para esse SDK, então as bibliotecas não precisam de podspecs próprios. Mantenha `dist/` e `.crossbind/` fora do controle de versão.',
    'Set up': 'Configure',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Instale os pacotes de tempo de execução como dependências, para que o React Native os vincule automaticamente, e o `crossbind` como dependência de desenvolvimento.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'As compilações de Android precisam de Docker ou de um [executor remoto](/guide/remote-builds/); as de iOS rodam no Mac. As duas precisam das ferramentas mobile dos [Pré-requisitos](/guide/quick-start/#prerequisites). Adicione um `crossbind.config.mjs` na raiz do projeto; `crossbind add @crossbind/extension-zlib` instala uma biblioteca com os pacotes `-android` e `-ios` dela e a lista:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'O seu C++ fica em `src/native`. Importe o arquivo de cabeçalho dele em um componente e chame-o quando `initNative()` resolver (`Native` é uma classe em `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Para começar de um modelo: `{create} -- my-app Mobile "React Native" "Native CLI"`, ou `Expo` como último argumento.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` envolve a configuração do Metro, como o wrapper mais externo; [Metro](/guide/metro/) trata de uma configuração sua, de outros wrappers e de workspaces:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'As bibliotecas de iOS são compiladas no próprio Mac, com o Xcode em `/Applications/Xcode.app`, para o iOS 15.1 e posteriores. Instale os pods e depois rode o app:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Execute `pod install` para adicionar as fases de compilação do crossbind. Quando o Xcode compila o app, elas compilam o módulo nativo para o SDK selecionado e copiam os arquivos de dados dele para o app.',
    'An app on Swift Package Manager': 'Um app com Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'A parte de iOS do crossbind é instalada com CocoaPods. Em um Mac, o `npx @react-native-community/cli init` configura um app novo do React Native 0.87 ou posterior com Swift Package Manager em vez de CocoaPods: crie o app com `--skip-spm` ou leve de volta ao CocoaPods um app criado assim com `npx react-native spm deinit` e depois rode `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Um executor macOS hospedado na CI também não precisa de Docker: em um Mac, o crossbind cria as pontes de iOS com `@crossbind/bridge-tools`, que o npm instala junto com o crossbind lá.',
    'Xcode cannot find Node.js': 'O Xcode não encontra o Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'A fase de compilação `crossbind` roda o `node` pelo nome, a partir do ambiente do Xcode, e não do seu shell. Se ele não for encontrado ali, crie o link uma vez: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Não há uma etapa separada: `npm run android` compila as pontes e o seu C++ dentro do Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABIs: `arm64-v8a` e `x86_64`, limitadas às `reactNativeArchitectures` do app. Um app para TVs, com `react-native-tvos`, também é compilado para `armeabi-v7a` de 32 bits, o único que muitas TVs executam.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 ou mais recente, que o script CMake da extensão exige.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'O `ndkVersion` do app é o NDK com que as imagens do crossbind compilam, ou um mais novo: as bibliotecas Android do crossbind vinculam o `libc++_shared.so` desse NDK. Com um mais antigo, ou sem nenhum definido, a compilação para e indica a versão a definir em `android/build.gradle`; o prebuild de um app Expo a define.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'O seu C++ é compilado com o NDK do app no `minSdkVersion` dele, 24 quando o app não define nenhum. As bibliotecas pré-compiladas vêm da imagem Android do crossbind, compiladas para o nível de API 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'O Expo Go não consegue carregar o seu C++, então o app precisa de projetos nativos próprios, que o `expo prebuild` gera. Instale os mesmos pacotes de cima, adicione `crossbind` aos plugins do `app.json` e liste a extensão do React Native no `crossbind.config.mjs` antes do prebuild; `crossbind add @crossbind/extension-react-native` a instala e a lista em um passo.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Durante o prebuild, a extensão prepara o projeto iOS para o crossbind: só simuladores arm64, iOS 15.1 no mínimo e o ciclo de vida UIScene que o iOS 27 exige. Envolva a própria configuração do Metro do Expo do mesmo jeito:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'A compilação web do Expo compila as mesmas importações para WebAssembly com os próprios comandos do Expo, assim que `react-native-web` está instalado: [A compilação web do Expo](/guide/metro/#web) mostra o que cada um faz.',
    'Threads and files': 'Threads e arquivos',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'As compilações de Android e iOS são sempre multithread, com as próprias threads do dispositivo: nenhum cabeçalho é necessário, e `useWorker` não se aplica. `threading` só muda a compilação web do Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'O C++ abre arquivos reais no sandbox do app; não há montagens `/opfs` nem `/memfs`.',
    'Release builds': 'Compilações de produção',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'O C++ é compilado dentro da própria compilação do app, então uma compilação de produção não precisa de etapa extra:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Um projeto React Native CLI criado com o create-crossbind não tem chave de produção para Android, e um dispositivo não instala um app sem assinatura. Até você [adicionar sua chave](https://reactnative.dev/docs/signed-apk-android), teste a compilação com `npx react-native run-android --mode deviceTest`.',
    Limits: 'Limites',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 ou mais recente: em um mais antigo, as pontes geradas deixam de compilar, com erros sobre `facebook::jsi::UUID` ou `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'As compilações para o simulador de iOS são só arm64, então precisam de um Mac com Apple silicon.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Uma função recém-importada do arquivo de cabeçalho de uma biblioteca só funciona depois da próxima compilação nativa; até lá, a chamada falha com `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) e [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) são apps completos.',
};
