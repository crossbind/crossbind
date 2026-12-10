// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Indonesian, keyed by its English.
export default {
    'Customizing a build': 'Menyesuaikan build',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Ubah apa yang dibangun crossbind: pengaturan per target, dependensi yang dibangun dengan cara Anda, atau resep pustaka sendiri, dimulai dari yang paling sedikit mengubah.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind memilih nilai default untuk setiap flag build, variabel lingkungan, jalur, dan toolchain. Jika salah satunya tidak cocok, ubah sesedikit mungkin: entri `targetSpecs` sebelum penimpaan dependensi, dan penimpaan sebelum resep Anda sendiri.',
    'Start with the least invasive': 'Mulai dari yang paling sedikit mengubah',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Setiap penimpaan membuat build berbeda dari default dengan cara yang mudah terlewat: hook `crossbind.build.js` yang melakukan apa yang dapat dilakukan `targetSpecs[].specs.binary.emccFlags` membuat proyek lebih sulit dipelihara dan dipahami. Berdasarkan urutan preferensi:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Tanpa penimpaan: nyatakan ulang batasan sebagai [filter target](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, untuk perubahan deklaratif per target, termasuk variabel lingkungan modul yang berjalan ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Hook `crossbind.build.js`, yang ditulis pembuat pustaka untuk mengambil kode sumber dan menjalankan build pustaka tersebut ([di bawah](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`, untuk nilai default mesin ini.',
    'You want to': 'Anda ingin',
    Use: 'Penggunaan',
    'Change something for every build': 'Mengubah sesuatu untuk setiap build',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Kemungkinan tidak ada: entri `targetSpecs` dengan filter yang tepat',
    'Change something for one platform, runtime or build type':
        'Mengubah sesuatu untuk satu platform, runtime, atau jenis build',
    'A `targetSpecs` entry with that filter': 'Entri `targetSpecs` dengan filter tersebut',
    'Pass an environment variable to the running module': 'Meneruskan variabel lingkungan ke modul yang berjalan',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, berupa fungsi jika bergantung pada status',
    'Build a dependency another way, or leave it out': 'Membangun dependensi dengan cara lain, atau mengecualikannya',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` atau `without` di `crossbind.config.js` ([di bawah](#dependencies))',
    'Patch the source of a library you wrap': 'Menambal kode sumber pustaka yang Anda bungkus',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` atau `sourceReplaceList` di `crossbind.build.js` pustaka tersebut',
    'Set the Xcode team, or pick a runner other than Docker': 'Mengatur tim Xcode, atau memilih runner selain Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Setiap titik penimpaan, dengan apa yang diubahnya dan contohnya: [Titik penimpaan](/reference/config/overrides/).',
    'Build a dependency your way': 'Membangun dependensi dengan cara Anda',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Aplikasi yang memerlukan pustaka, seperti `@crossbind/extension-zlib`, dibangun dengan cara lain daripada versi siap pakai yang diterbitkan (versi lain, flag build tambahan, kode sumber yang ditambal, fitur yang tidak ada di versi siap pakainya), atau dikecualikan atau diganti, menyatakannya dengan `overrides` dan `without` di `crossbind.config.js` miliknya. crossbind kemudian membangun ulang pustaka yang disebutkan dari kode sumber di setiap platform, wasm melalui plugin bundler, Android melalui plugin Gradle React Native, dan iOS melalui `pod install`, lalu menautkannya sebagai pengganti pustaka siap pakai. Keduanya hanya dibaca di proyek yang sedang dibangun: konfigurasi milik pustaka itu sendiri tidak mengubah apa pun bagi aplikasi yang menautkannya.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Fitur milik pustaka sendiri, seperti `gdal({ features: { jpeg2000: true, curl: false } })`, tidak memerlukan penimpaan: pemanggilannya meminta fitur tersebut, dan versi siap pakai yang dibangun dengan cara lain dibangun ulang dari kode sumber seperti pustaka dengan penimpaan resep ([Pustaka](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Kunci resep yang dapat ditimpa: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (secara default ditambahkan; `{ set: [...] }` untuk mengganti), `getBuildParams` (berantai: pertama-tama menerima fungsi resep dasar, lalu argumen resep itu sendiri, yang harus diteruskannya ke `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Build ulang sekali jalan tanpa file: `CROSSBIND_REBUILD_DEPS=all` (atau daftar nama yang dipisahkan koma) sebagai variabel lingkungan, atau `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'Dalam build milik pustaka sendiri, penimpaan atau `without` yang mengubah dependensi diberitahukan pada setiap build, dan menghentikan build yang dijalankan npm sebelum penerbitan (`prepublishOnly`, `prepack`): pengguna pustaka tersebut akan menautkan dependensi sesuai resepnya. `crossbind.overrides.js` yang lama menghentikan build, dengan menyebutkan ke mana entrinya kini dipindahkan.',
    'How a rebuild works': 'Cara kerja build ulang',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'Build mengompilasi dependensi dari kode sumber ke `<app>/.crossbind/deps/<name>/` dan menulis penanda `.crossbind-rebuild.json`, dengan kunci berupa hash dari namanya, `nativeVersion`, versi paket, dan penimpaan. Rilis baru paket dependensi tersebut membangunnya ulang, karena resepnya dapat membangun rilis upstream yang sama dengan cara lain, seperti resep yang menambahkan patch.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Setiap pemuatan konfigurasi mengambil penanda yang kuncinya masih cocok, dan jalur dependensi beralih ke `dist` hasil build ulang. Ini berlaku lintas proses: Android membangun ulang saat Gradle melakukan konfigurasi, dan langkah konfigurasi CMake mengambil jalur yang baru.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Plugin Android meneruskan penanda kumpulan hasil build ulang ke CMake (`-DCROSSBIND_DEPS_STAMP`), sehingga mengubah penimpaan menjalankan langkah konfigurasi CMake lagi, tanpa folder `.cxx` yang perlu dibersihkan secara manual.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Build ulang berjalan per target: menambahkan platform atau ABI belakangan hanya mengompilasi target yang belum ada. Build dependensi yang sama yang berjalan bersamaan saling menunggu melalui file kunci (`<name>.lock`).',
    'Removing an override': 'Menghapus penimpaan',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Penimpaan yang mengubah resep, apa pun selain `rebuild: true`, mengubah kunci penanda, sehingga menghapusnya mengembalikan artefak siap pakai pada build berikutnya.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        '`{ rebuild: true }` saja memiliki kunci yang sama dengan tanpa penimpaan, karena keluarannya sama, sehingga artefaknya tetap dipakai setelah Anda menghapusnya. Untuk mengembalikan artefak siap pakai, hapus cache:',
    'Sharp edges': 'Hal yang perlu diwaspadai',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Fungsi penimpaan dikunci berdasarkan teks sumbernya.** Nilai dari luar yang ditangkapnya tidak mengubah kunci, sehingga mengeditnya tetap memakai cache lama: tulis setiap nilai di dalam fungsi.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Build ulang yang tidak lengkap, seperti yang ditinggalkan build yang dihentikan paksa atau yang tidak memiliki `dist/prebuilt/CMakeLists.txt`, dianggap tidak ada dan dibangun lagi; proses yang hanya membacanya menulis satu baris log dan beralih ke artefak siap pakai.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Dependensi tanpa resep `crossbind.build`, yang tidak menerbitkan build dari kode sumber, menulis log `using prebuilt` dan tidak dibangun ulang.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS menerapkan penimpaan saat pod diinstal:** perintah prepare milik podspec menjalankan build ulang dan menyertakan salinan xcframework. Setelah mengubah `overrides` atau `without`, jalankan `pod install` lagi, karena build Xcode saja tetap memakai artefak sebelumnya.',
    "A library's recipe": 'Resep pustaka',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '`crossbind.build.js` milik pustaka menyatakan cara mengambil dan membangun kode upstream yang dibungkusnya; aplikasi tidak pernah menulisnya. Di pustaka crossbind sendiri, setiap varian platform memiliki satu, di `extensions/<name>/<platform>/crossbind.build.js`, yang mengimpor atau memperluas resep bersama di `extensions/<name>/base/build.mjs`. Build menggabungkan ekspornya ke `config.build` milik `crossbind.config.js` di sampingnya.',
    'You need to': 'Anda perlu',
    'Download an upstream tarball': 'Mengunduh tarball upstream',
    'Pass CMake or configure flags': 'Meneruskan flag CMake atau configure',
    'Patch source files between the download and the build': 'Menambal file sumber di antara pengunduhan dan build',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`, atau `sourceReplaceList` per target dalam build `configure`',
    'Backport an upstream fix the pinned release lacks':
        'Menerapkan perbaikan upstream yang belum ada di rilis yang dikunci',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Mulailah dengan hook paling sederhana yang berfungsi: sebagian besar pustaka hanya memerlukan `getURL`, `buildType`, dan `getBuildParams`. zlib, yang paling kecil:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Build autotools, seperti milik OpenSSL, menyebutkan program configure yang dipakainya dan meneruskan flag per platform:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` menambal kode sumber hasil ekstraksi sekali, untuk setiap target. Build `configure` juga dapat menambal salinan setiap target: `sourceReplaceList(target, depPaths)` berjalan setelah kode sumber disalin ke direktori build target, dan `paths` miliknya relatif terhadap direktori tersebut.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Setiap hook, dengan argumennya: [crossbind.build.js](/reference/config/crossbind-build/), serta `state` dan `target` yang diterimanya: [State build dan target](/reference/config/build-state/). Membuat paket pustaka Anda sendiri: [Menerbitkan paket](/guide/publishing-a-library/).',
    'Anti-patterns': 'Antipola',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Mengganti runner build dengan `build: async (state)` padahal `getBuildParams` sudah cukup: Anda mengimplementasikan ulang apa yang sudah dilakukan crossbind. Timpa flag terlebih dahulu.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Pengaturan proyek di `~/.crossbind/config.json`: file itu milik mesin ini, dan CI tidak memilikinya. Pengaturan tersebut seharusnya berada di `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Flag Emscripten di `targetSpecs` dan `getBuildParams` sekaligus: pilih satu tempat.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Mengedit kode sumber upstream hasil ekstraksi secara manual alih-alih dengan `replaceList`: patch `replaceList` tetap berlaku saat versi dinaikkan, sedangkan editan manual tidak.',
};
