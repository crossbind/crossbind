// The guide's "React Native" page (src/guide/pages/react-native.js) in Arabic, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'استدعاء C++\u200e من تطبيقات React Native و Expo عبر JSI: التثبيت، و Metro، و iOS، و Android، و Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'على Android و iOS، يُحوَّل كود C++\u200e لديك برمجيًا إلى مكتبات أصلية داخل عمليات البناء في Gradle و Xcode الخاصة بالتطبيق، ويستدعيها JavaScript عبر JSI، دون WebAssembly. ويُستورد ملف رأس من مكوّن، كما في الويب، ويُستدعى بعد `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'يُشغَّل `crossbind build -o react-native -p ios` لأرشيف Xcode، أو `crossbind build -o react-native -p android` لتطبيق Android. ويطلب Gradle وحزمة pod المسماة crossbind الوحدة `react-native-module` للجهاز المختار. وتكتب حزمة pod قائمة ربط واحدة لحزمة SDK تلك، لذا لا تحتاج المكتبات إلى ملفات podspec منفردة. ويُبقى `dist/` و `.crossbind/` خارج نظام التحكم في الإصدارات.',
    'Set up': 'الإعداد',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'تُثبَّت حزم وقت التشغيل كتبعيات، ليربطها React Native تلقائيًا (autolinking)، ويُثبَّت `crossbind` كتبعية تطوير.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'تحتاج عمليات بناء Android إلى Docker أو [مشغّل بعيد](/guide/remote-builds/)؛ وتعمل عمليات بناء iOS على جهاز Mac. وتحتاج الاثنتان إلى أدوات الأجهزة المحمولة الواردة في [المتطلبات المسبقة](/guide/quick-start/#prerequisites). ويُضاف `crossbind.config.mjs` في جذر المشروع؛ ويثبّت `crossbind add @crossbind/extension-zlib` مكتبة مع حزمتي `-android` و `-ios` الخاصتين بها ويدرجها:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'يوضع كود C++\u200e لديك في `src/native`. ويُستورد ملف الرأس الخاص به من مكوّن ويُستدعى بعد اكتمال `initNative()` (والفئة `Native` موجودة في `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'وللبدء من قالب بدلًا من ذلك: `{create} -- my-app Mobile "React Native" "Native CLI"`، أو `Expo` كآخر وسيط.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        'يغلّف `crossbind()` إعدادات Metro، كالغلاف الخارجي؛ وفي صفحة [Metro](/guide/metro/) تفاصيل الإعدادات الخاصة والأغلفة الأخرى ومساحات العمل:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'تُبنى مكتبات iOS على جهاز Mac نفسه، باستخدام Xcode الموجود في `/Applications/Xcode.app`، لنظام iOS 15.1 وما بعده. تُثبَّت حزم pods، ثم يُشغَّل التطبيق:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'يُشغَّل `pod install` لإضافة مراحل بناء crossbind. وعندما يبني Xcode التطبيق، تبني هذه المراحل الوحدة الأصلية لحزمة SDK المختارة، وتنسخ ملفات بياناتها إلى التطبيق.',
    'An app on Swift Package Manager': 'تطبيق يستخدم Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'يُثبَّت جانب iOS من crossbind عبر CocoaPods. على جهاز Mac، يُعِدّ الأمر `npx @react-native-community/cli init` التطبيقات الجديدة بإصدار React Native 0.87 أو أحدث باستخدام Swift Package Manager بدلًا من CocoaPods: يُنشأ التطبيق مع `--skip-spm`، أو يُعاد تطبيق أُنشئ بهذه الطريقة إلى CocoaPods بالأمر `npx react-native spm deinit` ثم يُشغَّل `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'ولا يحتاج مشغّل macOS المستضاف في CI إلى Docker أيضًا: فعلى جهاز Mac، يصنع crossbind جسور iOS باستخدام `@crossbind/bridge-tools`، التي يثبّتها npm مع crossbind هناك.',
    'Xcode cannot find Node.js': 'لا يجد Xcode بيئة Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'تشغّل مرحلة البناء `crossbind` الأمر `node` باسمه، من بيئة Xcode لا من بيئة الطرفية لديك. وإذا لم يُعثر عليه هناك، يُنشأ رابط له مرة واحدة: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'لا توجد خطوة منفصلة: يبني `npm run android` الجسور وكود C++\u200e لديك داخل Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'واجهات ABI: `arm64-v8a` و `x86_64`، مضيَّقة إلى `reactNativeArchitectures` الخاصة بالتطبيق. ويُبنى تطبيق التلفاز المعتمد على `react-native-tvos` لمعمارية `armeabi-v7a` بنظام 32 بت أيضًا، وهي الوحيدة التي تشغّلها أجهزة تلفاز كثيرة.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 أو أحدث، كما يتطلب نص CMake البرمجي في الملحق.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        'قيمة `ndkVersion` في التطبيق هي حزمة NDK التي تبني بها صور crossbind، أو إصدار أحدث: إذ تربط مكتبات crossbind لنظام Android الملف `libc++_shared.so` من حزمة NDK تلك. ومع إصدار أقدم، أو دون تعيين قيمة، يتوقف البناء ويذكر الإصدار الذي يجب تعيينه في `android/build.gradle`؛ وتعيّنه خطوة prebuild في تطبيق Expo.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 33.":
        'يُحوَّل كود C++\u200e لديك برمجيًا باستخدام NDK الخاص بالتطبيق عند قيمة `minSdkVersion` فيه، أو 24 إذا لم يعيّن التطبيق قيمة. وتأتي المكتبات المبنية مسبقًا من صورة Android في crossbind، على مستوى API 33.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'لا يستطيع Expo Go تحميل كود C++\u200e لديك، لذا يحتاج التطبيق إلى مشروعات أصلية خاصة به، يولّدها `expo prebuild`. وتُثبَّت الحزم نفسها الواردة أعلاه، ويُضاف `crossbind` إلى المكوّنات الإضافية في `app.json`، ويُدرج ملحق React Native في `crossbind.config.mjs` قبل تشغيل prebuild؛ ويثبّته `crossbind add @crossbind/extension-react-native` ويدرجه في خطوة واحدة.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'أثناء prebuild يُعدّ الملحق مشروع iOS من أجل crossbind: محاكيات arm64 فقط، و iOS 15.1 على الأقل، ودورة حياة UIScene التي يتطلبها iOS 27. وتُغلَّف إعدادات Metro الخاصة بأداة Expo بالطريقة نفسها:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'ويحوّل بناء الويب في Expo عمليات الاستيراد نفسها برمجيًا إلى WebAssembly عبر أوامر Expo نفسها، بعد تثبيت `react-native-web`: وفي [بناء الويب في Expo](/guide/metro/#web) ما يفعله كل أمر.',
    'Threads and files': 'سلاسل التنفيذ والملفات',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'عمليات بناء Android و iOS متعددة سلاسل التنفيذ دائمًا، بسلاسل تنفيذ الجهاز نفسه: فلا حاجة إلى ترويسات، ولا ينطبق `useWorker`. ولا يغيّر `threading` إلا بناء الويب في Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'يفتح C++\u200e ملفات حقيقية في البيئة المعزولة للتطبيق؛ ولا توجد نقاط تركيب `/opfs` أو `/memfs`.',
    'Release builds': 'بناء الإصدار',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'يُحوَّل كود C++\u200e برمجيًا داخل بناء التطبيق نفسه، لذا لا يحتاج بناء الإصدار إلى خطوة إضافية:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'لا يحتوي مشروع React Native CLI المُنشأ عبر create-crossbind على مفتاح إصدار لنظام Android، ولا يثبّت الجهاز تطبيقًا غير موقَّع. إلى أن [تضيف مفتاحك](https://reactnative.dev/docs/signed-apk-android)، جرّب البناء بالأمر `npx react-native run-android --mode deviceTest`.',
    Limits: 'القيود',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 أو أحدث: فمع إصدار أقدم يتوقف تحويل الجسور المولَّدة برمجيًا، مع أخطاء عن `facebook::jsi::UUID` أو `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'عمليات بناء محاكي iOS بمعمارية arm64 فقط، لذا تحتاج إلى جهاز Mac بمعالج Apple silicon.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'الدالة المستوردة حديثًا من ملف رأس مكتبة لا تعمل إلا بعد البناء الأصلي التالي؛ وحتى ذلك الحين يفشل الاستدعاء بالخطأ `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        'يضم [examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) و [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) تطبيقين كاملين.',
};
