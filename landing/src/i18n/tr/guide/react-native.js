// The guide's "React Native" page (src/guide/pages/react-native.js) in Turkish, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'React Native ve Expo uygulamalarından JSI üzerinden C++ çağırın: kurulum, Metro, iOS, Android ve Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        "Android ve iOS'ta C++ kodunuz, uygulamanın Gradle ve Xcode derlemelerinin içinde native kütüphanelere derlenir; JavaScript onları WebAssembly olmadan, JSI üzerinden çağırır. Webde olduğu gibi bir bileşenden bir başlık dosyasını (header) içe aktarır ve `initNative()` sonrasında çağırırsınız.",
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        "Xcode arşivi için `crossbind build -o react-native -p ios`, Android uygulaması için `crossbind build -o react-native -p android` çalıştırın. Gradle ve crossbind pod'u seçilen makine için `react-native-module` ister. Pod o SDK için tek bir bağlama listesi yazar; bu yüzden kütüphanelerin ayrı ayrı podspec'e ihtiyacı olmaz. `dist/` ve `.crossbind/` klasörlerini sürüm kontrolünün dışında tutun.",
    'Set up': 'Kurulum',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Çalışma zamanı paketlerini, React Native onları otomatik bağlasın diye bağımlılık olarak; `crossbind` paketini ise geliştirme bağımlılığı olarak kurun.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        "Android derlemeleri Docker ya da bir [uzak çalıştırıcı (runner)](/guide/remote-builds/) gerektirir; iOS derlemeleri Mac'te çalışır. İkisi de [Ön koşullar](/guide/quick-start/#prerequisites) bölümündeki mobil araçları ister. Proje köküne bir `crossbind.config.mjs` ekleyin; `crossbind add @crossbind/extension-zlib` bir kütüphaneyi `-android` ve `-ios` paketleriyle birlikte kurar ve listeler:",
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'C++ kodunuz `src/native` içine yazılır. Başlık dosyasını bir bileşenden içe aktarın ve `initNative()` tamamlanınca çağırın (`Native`, `src/native/native.h` içindeki bir sınıftır):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Bunun yerine bir şablondan başlamak için: `{create} -- my-app Mobile "React Native" "Native CLI"`; son argüman olarak `Expo` da verebilirsiniz.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        "`crossbind()`, Metro'nun yapılandırmasını en dıştaki sarmalayıcı olarak sarar; kendi yapılandırmanız, diğer sarmalayıcılar ve workspace'ler [Metro](/guide/metro/) sayfasında:",
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        "iOS kütüphaneleri Mac'in kendisinde, `/Applications/Xcode.app` konumundaki Xcode ile, iOS 15.1 ve sonrası için derlenir. Pod'ları kurun, sonra uygulamayı çalıştırın:",
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'crossbind derleme aşamalarını eklemek için `pod install` çalıştırın. Xcode uygulamayı derlerken bu aşamalar native modülü seçilen SDK için derler ve veri dosyalarını uygulamaya kopyalar.',
    'An app on Swift Package Manager': 'Swift Package Manager kullanan bir uygulama',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        "crossbind'ın iOS tarafı CocoaPods ile kurulur. Mac'te `npx @react-native-community/cli init`, React Native 0.87 ve sonrasındaki yeni bir uygulamayı CocoaPods yerine Swift Package Manager ile kurar: uygulamayı `--skip-spm` ile oluşturun ya da böyle oluşturulmuş bir uygulamayı `npx react-native spm deinit` ile CocoaPods'a geri alıp `pod install` çalıştırın.",
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        "CI'daki barındırılan bir macOS çalıştırıcısı (runner) da Docker gerektirmez: Mac'te crossbind iOS köprülerini, npm'in orada crossbind ile birlikte kurduğu `@crossbind/bridge-tools` ile üretir.",
    'Xcode cannot find Node.js': "Xcode Node.js'i bulamıyor",
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        "`crossbind` derleme aşaması `node` komutunu adıyla, sizin kabuğunuzun değil Xcode'un ortamından çalıştırır. Orada bulunamıyorsa bir kez bağlantısını oluşturun: `ln -s $(which node) /usr/local/bin/node`.",
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Ayrı bir adım yok: `npm run android`, köprüleri ve C++ kodunuzu Gradle içinde derler.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        "ABI'ler: `arm64-v8a` ve `x86_64`; uygulamanın `reactNativeArchitectures` değerine göre daraltılır. `react-native-tvos` üzerindeki bir TV uygulaması 32 bit `armeabi-v7a` için de derlenir; birçok TV yalnızca onu çalıştırır.",
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'Uzantının CMake betiğinin gerektirdiği CMake 3.28 ya da sonrası.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        "Uygulamanın `ndkVersion` değeri, crossbind imajlarının derlerken kullandığı NDK ya da daha yenisidir: crossbind'ın Android kütüphaneleri o NDK'nın `libc++_shared.so` dosyasını bağlar. Daha eski bir NDK'da ya da hiçbiri ayarlanmamışsa derleme durur ve `android/build.gradle` içinde ayarlanacak sürümü adlandırır; bir Expo uygulamasında bunu prebuild ayarlar.",
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        "C++ kodunuz uygulamanın NDK'sıyla, uygulamanın `minSdkVersion` değerine göre derlenir; uygulama bir değer belirlemezse 24'e. Hazır kütüphaneler, API düzeyi 31'e karşı derlenmiş olarak crossbind'ın Android imajından gelir.",
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go C++ kodunuzu yükleyemez; bu yüzden uygulamanın `expo prebuild` ile üretilen kendi native projelerine ihtiyacı vardır. Yukarıdaki paketlerin aynısını kurun, `app.json` dosyasının eklentilerine `crossbind` ekleyin ve prebuild öncesinde React Native uzantısını `crossbind.config.mjs` içinde listeleyin; `crossbind add @crossbind/extension-react-native` onu tek adımda kurar ve listeler.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        "Prebuild sırasında uzantı iOS projesini crossbind için hazırlar: yalnızca arm64 simülatörler, en az iOS 15.1 ve iOS 27'nin gerektirdiği UIScene yaşam döngüsü. Expo'nun kendi Metro yapılandırmasını da aynı şekilde sarın:",
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        "Expo'nun web derlemesi, `react-native-web` kurulduktan sonra aynı içe aktarmaları Expo'nun kendi komutlarıyla WebAssembly'ye derler: her birinin ne yaptığı [Expo'nun web derlemesi](/guide/metro/#web) bölümünde.",
    'Threads and files': 'İş parçacıkları ve dosyalar',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Android ve iOS derlemeleri her zaman cihazın kendi iş parçacıklarıyla çok iş parçacıklıdır: HTTP başlığı gerekmez ve `useWorker` geçerli değildir. `threading` yalnızca Expo web derlemesini değiştirir.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        "C++ uygulamanın sandbox'ındaki gerçek dosyaları açar; `/opfs` ya da `/memfs` bağlama noktaları yoktur.",
    'Release builds': 'Release derlemeleri',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ kodu uygulamanın kendi derlemesinin içinde derlendiği için bir release derlemesi ek bir adım gerektirmez:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'create-crossbind ile oluşturulan bir React Native CLI projesinde Android release anahtarı yoktur ve cihazlar imzasız uygulamayı yüklemez. [Anahtarınızı ekleyene](https://reactnative.dev/docs/signed-apk-android) kadar derlemeyi `npx react-native run-android --mode deviceTest` ile deneyin.',
    Limits: 'Sınırlar',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 ya da daha yenisi gerekir: daha eskisinde üretilen köprüler `facebook::jsi::UUID` ya da `getRuntimeData` ile ilgili hatalarla derlenmez.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        "iOS simülatör derlemeleri yalnızca arm64'tür; bu yüzden Apple silicon bir Mac gerektirir.",
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Bir kütüphanenin başlık dosyasından yeni içe aktarılan bir fonksiyon ancak bir sonraki native derlemeden sonra çalışır; o zamana kadar çağrı `... is not bound in the native module` hatasıyla başarısız olur.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) ve [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) eksiksiz uygulamalardır.',
};
