// The guide's "React Native" page (src/guide/pages/react-native.js) in Indonesian, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Panggil C++ dari aplikasi React Native dan Expo melalui JSI: penginstalan, Metro, iOS, Android, dan Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Di Android dan iOS, C++ Anda dikompilasi menjadi pustaka (library) native di dalam build Gradle dan Xcode milik aplikasi, dan JavaScript memanggilnya melalui JSI, tanpa WebAssembly. Anda mengimpor file header dari komponen, seperti di web, lalu memanggilnya setelah `initNative()`.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Jalankan `crossbind build -o react-native -p ios` untuk arsip Xcode atau `crossbind build -o react-native -p android` untuk aplikasi Android. Gradle dan pod crossbind meminta `react-native-module` untuk mesin yang dipilih. Pod menulis satu daftar tautan untuk SDK tersebut, sehingga pustaka tidak memerlukan podspec masing-masing. Jangan masukkan `dist/` dan `.crossbind/` ke kontrol versi.',
    'Set up': 'Penyiapan',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Instal paket (package) runtime sebagai dependensi, agar React Native menautkannya secara otomatis, dan `crossbind` sebagai dependensi pengembangan.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Build Android memerlukan Docker atau [runner jarak jauh](/guide/remote-builds/); build iOS berjalan di Mac. Keduanya memerlukan alat seluler di [Prasyarat](/guide/quick-start/#prerequisites). Tambahkan `crossbind.config.mjs` di root proyek; `crossbind add @crossbind/extension-zlib` menginstal sebuah pustaka beserta paket `-android` dan `-ios` miliknya dan mencantumkannya:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'C++ Anda ditempatkan di `src/native`. Impor file header dari komponen, lalu panggil setelah `initNative()` selesai (`Native` adalah kelas di `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Untuk memulai dari templat: `{create} -- my-app Mobile "React Native" "Native CLI"`, atau `Expo` sebagai argumen terakhir.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` membungkus konfigurasi Metro, sebagai pembungkus terluar; [Metro](/guide/metro/) membahas konfigurasi Anda sendiri, pembungkus lain, dan workspace:',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Pustaka iOS dibangun di Mac itu sendiri, dengan Xcode di `/Applications/Xcode.app`, untuk iOS 15.1 dan yang lebih baru. Instal pod, lalu jalankan aplikasi:',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        'Jalankan `pod install` untuk menambahkan fase-fase build crossbind. Saat Xcode membangun aplikasi, fase-fase tersebut membangun modul native untuk SDK yang dipilih dan menyalin file datanya ke dalam aplikasi.',
    'An app on Swift Package Manager': 'Aplikasi dengan Swift Package Manager',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'Sisi iOS crossbind diinstal dengan CocoaPods. Di Mac, `npx @react-native-community/cli init` menyiapkan aplikasi baru dengan React Native 0.87 atau yang lebih baru memakai Swift Package Manager, bukan CocoaPods: buat aplikasi dengan `--skip-spm`, atau kembalikan aplikasi yang dibuat seperti itu ke CocoaPods dengan `npx react-native spm deinit`, lalu jalankan `pod install`.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'Runner macOS yang di-host di CI juga tidak memerlukan Docker: di Mac, crossbind membuat bridge iOS dengan `@crossbind/bridge-tools`, yang diinstal npm bersama crossbind di sana.',
    'Xcode cannot find Node.js': 'Xcode tidak dapat menemukan Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'Fase build `crossbind` menjalankan `node` berdasarkan namanya, dari lingkungan Xcode, bukan dari lingkungan shell Anda. Jika Node.js tidak ditemukan di sana, tautkan sekali: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Tidak ada langkah terpisah: `npm run android` membangun bridge dan C++ Anda di dalam Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a` dan `x86_64`, dipersempit sesuai `reactNativeArchitectures` milik aplikasi. Aplikasi untuk TV, dengan `react-native-tvos`, juga dibangun untuk `armeabi-v7a` 32-bit, satu-satunya yang dijalankan banyak TV.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 atau yang lebih baru, yang diwajibkan skrip CMake milik ekstensi.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '`ndkVersion` aplikasi adalah NDK yang dipakai image crossbind untuk membangun, atau yang lebih baru: pustaka Android crossbind menautkan `libc++_shared.so` milik NDK tersebut. Dengan versi yang lebih lama, atau jika tidak diatur, build berhenti dan menyebutkan versi yang harus diatur di `android/build.gradle`; prebuild aplikasi Expo mengaturnya.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        'C++ Anda dikompilasi dengan NDK milik aplikasi pada `minSdkVersion` aplikasi, yaitu 24 jika aplikasi tidak mengaturnya. Pustaka siap pakai tersedia dari image Android crossbind, yang dibangun dengan API level 31.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go tidak dapat memuat C++ Anda, sehingga aplikasi memerlukan proyek native sendiri, yang dihasilkan oleh `expo prebuild`. Instal paket yang sama seperti di atas, tambahkan `crossbind` ke plugin di `app.json`, dan cantumkan ekstensi React Native di `crossbind.config.mjs` sebelum menjalankan prebuild; `crossbind add @crossbind/extension-react-native` menginstal dan mencantumkannya dalam satu langkah.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Selama prebuild, ekstensi menyiapkan proyek iOS untuk crossbind: hanya simulator arm64, minimal iOS 15.1, dan siklus hidup UIScene yang diwajibkan iOS 27. Bungkus konfigurasi Metro milik Expo dengan cara yang sama:',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        'Build web Expo mengompilasi impor yang sama ke WebAssembly dengan perintah Expo sendiri, setelah `react-native-web` diinstal: [Build web Expo](/guide/metro/#web) menjelaskan apa yang dilakukan setiap perintah.',
    'Threads and files': 'Thread dan file',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Build Android dan iOS selalu multithread dengan thread milik perangkat itu sendiri: header tidak diperlukan, dan `useWorker` tidak berlaku. `threading` hanya mengubah build web Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ membuka file sungguhan di sandbox aplikasi; tidak ada `/opfs` atau `/memfs` yang dipasang.',
    'Release builds': 'Build rilis',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ dikompilasi di dalam build aplikasi itu sendiri, sehingga build rilis tidak memerlukan langkah tambahan:',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'Proyek React Native CLI dari create-crossbind tidak memiliki kunci rilis Android, dan perangkat tidak memasang aplikasi yang tidak ditandatangani. Sebelum Anda [menambahkan kunci Anda](https://reactnative.dev/docs/signed-apk-android), coba build dengan `npx react-native run-android --mode deviceTest`.',
    Limits: 'Batasan',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 atau yang lebih baru: pada versi yang lebih lama, bridge yang dihasilkan gagal dikompilasi, dengan kesalahan tentang `facebook::jsi::UUID` atau `getRuntimeData`.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Build simulator iOS hanya untuk arm64, sehingga memerlukan Mac dengan Apple silicon.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Fungsi yang baru diimpor dari file header pustaka hanya berfungsi setelah build native berikutnya; sampai saat itu, panggilan gagal dengan `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) dan [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) adalah aplikasi lengkap.',
};
