// The guide's "React Native" page (src/guide/pages/react-native.js) in Indonesian, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'Panggil C++ dari aplikasi React Native dan Expo melalui JSI: penginstalan, Metro, iOS, Android, dan Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Di Android dan iOS, C++ Anda dikompilasi menjadi pustaka (library) native di dalam build Gradle dan Xcode milik aplikasi, dan JavaScript memanggilnya melalui JSI, tanpa WebAssembly. Anda mengimpor file header dari komponen, seperti di web, lalu memanggilnya setelah `initNative()`.',
    'Set up': 'Penyiapan',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'Instal paket (package) runtime sebagai dependensi, agar React Native menautkannya secara otomatis, dan `crossbind` sebagai dependensi pengembangan.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/port-zlib` installs a port with its `-android` and `-ios` packages and lists it:':
        'Build Android memerlukan Docker atau [runner jarak jauh](/guide/remote-builds/); build iOS berjalan di Mac. Keduanya memerlukan alat seluler di [Prasyarat](/guide/quick-start/#prerequisites). Tambahkan `crossbind.config.mjs` di root proyek; `crossbind add @crossbind/port-zlib` menginstal sebuah port beserta paket `-android` dan `-ios`-nya dan mencantumkannya:',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'C++ Anda ditempatkan di `src/native`. Impor file header dari komponen, lalu panggil setelah `initNative()` selesai (`Native` adalah kelas di `src/native/native.h`):',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        'Untuk memulai dari templat: `{create} -- my-app Mobile "React Native" "Native CLI"`, atau `Expo` sebagai argumen terakhir.',
    Metro: 'Metro',
    '`crossbind()` turns header, `.i` and `.rs` imports into JavaScript modules and writes the C++ bridge for each header while Metro bundles. Metro has no plugin list, so it wraps the config, as the outermost wrapper:':
        '`crossbind()` mengubah impor file header, `.i`, dan `.rs` menjadi modul JavaScript dan menulis bridge C++ untuk setiap file header saat Metro membundel. Metro tidak memiliki daftar plugin, jadi fungsi ini membungkus konfigurasi, sebagai pembungkus terluar:',
    'A config of your own merges inside it: `crossbind(mergeConfig(getDefaultConfig(__dirname), config))`. In a monorepo, also add the workspace root to `watchFolders`, or Metro cannot resolve the workspace packages.':
        'Konfigurasi Anda sendiri digabungkan di dalamnya: `crossbind(mergeConfig(getDefaultConfig(__dirname), config))`. Di monorepo, tambahkan juga folder akar workspace ke `watchFolders`; jika tidak, Metro tidak dapat menemukan paket workspace.',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'Pustaka iOS dibangun di Mac itu sendiri, dengan Xcode di `/Applications/Xcode.app`, untuk iOS 15.1 dan yang lebih baru. Instal pod, lalu jalankan aplikasi:',
    '`pod install` compiles your C++ into the `react-native-crossbind` pod, and a `crossbind` build phase rebuilds what changed before every Xcode build. Run `pod install` again when `conan({ … })` changes.':
        '`pod install` mengompilasi C++ Anda ke dalam pod `react-native-crossbind`, dan fase build `crossbind` membangun ulang bagian yang berubah sebelum setiap build Xcode. Jalankan `pod install` lagi saat `conan({ … })` berubah.',
    'Xcode cannot find Node.js': 'Xcode tidak dapat menemukan Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        'Fase build `crossbind` menjalankan `node` berdasarkan namanya, dari lingkungan Xcode, bukan dari lingkungan shell Anda. Jika Node.js tidak ditemukan di sana, tautkan sekali: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        'Tidak ada langkah terpisah: `npm run android` membangun bridge dan C++ Anda di dalam Gradle.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`.":
        'ABI: `arm64-v8a` dan `x86_64`, dipersempit sesuai `reactNativeArchitectures` milik aplikasi.',
    "CMake 3.28 or newer, which the extension's CMake script requires.":
        'CMake 3.28 atau yang lebih baru, yang diwajibkan skrip CMake milik ekstensi.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The port libraries come prebuilt from crossbind's Android image, built against API level 33.":
        'C++ Anda dikompilasi dengan NDK milik aplikasi pada `minSdkVersion` aplikasi, yaitu 24 jika aplikasi tidak mengaturnya. Pustaka port tersedia dalam bentuk siap pakai dari image Android crossbind, yang dibangun dengan API level 33.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go tidak dapat memuat C++ Anda, sehingga aplikasi memerlukan proyek native sendiri, yang dihasilkan oleh `expo prebuild`. Instal paket yang sama seperti di atas, tambahkan `crossbind` ke plugin di `app.json`, dan cantumkan ekstensi React Native di `crossbind.config.mjs` sebelum menjalankan prebuild; `crossbind add @crossbind/extension-react-native` menginstal dan mencantumkannya dalam satu langkah.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'Selama prebuild, ekstensi menyiapkan proyek iOS untuk crossbind: hanya simulator arm64, minimal iOS 15.1, dan siklus hidup UIScene yang diwajibkan iOS 27. Bungkus konfigurasi Metro milik Expo dengan cara yang sama:',
    "Expo's web build compiles the same imports to WebAssembly, single-threaded unless `target.runtime` is `'mt'`, which needs COOP/COEP headers from the host. With `react-native-web` installed, Expo's own commands do it all: `crossbind()` stages the web dependencies as Metro starts, and Expo's export carries the compiled module.":
        "Build web Expo mengompilasi impor yang sama menjadi WebAssembly, single-thread kecuali `target.runtime` bernilai `'mt'`, yang memerlukan header COOP/COEP dari server. Dengan `react-native-web` terinstal, perintah Expo sendiri sudah menangani semuanya: `crossbind()` menyiapkan dependensi web saat Metro dimulai, dan ekspor Expo membawa modul yang sudah dikompilasi.",
    'Threads and files': 'Thread dan file',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `target.runtime` changes only the Expo web build.":
        'Build Android dan iOS selalu multithread dengan thread milik perangkat itu sendiri: header tidak diperlukan, dan `useWorker` tidak berlaku. `target.runtime` hanya mengubah build web Expo.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ membuka file sungguhan di sandbox aplikasi; tidak ada `/opfs` atau `/memfs` yang dipasang.',
    'Release builds': 'Build rilis',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ dikompilasi di dalam build aplikasi itu sendiri, sehingga build rilis tidak memerlukan langkah tambahan:',
    Limits: 'Batasan',
    'React Native 0.81 or newer.': 'React Native 0.81 atau yang lebih baru.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'Build simulator iOS hanya untuk arm64, sehingga memerlukan Mac dengan Apple silicon.',
    "A function newly imported from a port's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        'Fungsi yang baru diimpor dari file header port hanya berfungsi setelah build native berikutnya; sampai saat itu, panggilan gagal dengan `... is not bound in the native module`.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) dan [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) adalah aplikasi lengkap.',
};
