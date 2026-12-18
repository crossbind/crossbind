// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Indonesian, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migrasi dari cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Apa yang berubah antara cpp.js 1.0.4 dan crossbind 2.0: nama, paket, konfigurasi, CLI, dan runtime API, beserta langkah-langkah untuk memindahkan proyek.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind adalah cpp.js dengan nama baru, dengan model impor file header yang sama. Ikuti langkah-langkahnya secara berurutan; sebagian besar proyek memerlukan lima langkah pertama. [Dokumentasi cpp.js 1.x](https://v1.crossbind.dev) tetap dapat diakses secara online.',
    'What was renamed': 'Apa saja yang berganti nama',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, CLI dan paket inti',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, ketujuh plugin',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` dari `crossbind`, satu plugin untuk semua bundler ([langkah 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, semua platform dalam satu paket',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, dipisah per platform: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, khusus pembuat paket',
    '`.cppjs/` cache directory': 'folder cache `.cppjs/`',
    '`~/.cppjs.json` system config': 'konfigurasi sistem `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'tempat penampung `_CPPJS_DATA_PATH_` di `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'Bundle ID dan pengidentifikasi kerangka kerja iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'image Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` dan `ghcr.io/crossbind/android`, dikunci dengan digest di dalam CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, dari Januari 2025, adalah rilis 1.x terakhir. crossbind {release} adalah versi saat ini, di tag npm `{tag}`; [log perubahan](/changelog/) mencakup kedua lini versi.',
    'Coming from a cpp.js 2.0 beta?': 'Beralih dari beta cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Beta 2.0 yang diterbitkan sebagai cpp.js sudah memiliki konfigurasi, CLI, dan runtime API yang dijelaskan di sini; hanya penggantian nama di tabel yang berlaku untuk Anda: nama paket (package), nama file konfigurasi, nama CLI, dan pengidentifikasi native. Dokumentasi cpp.js terakhir tetap dapat diakses di [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Persyaratan',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind memerlukan **Node.js 24.20 atau yang lebih baru**; cpp.js memerlukan 18. Docker, CMake 3.28+ untuk seluler, dan Xcode dengan CocoaPods untuk iOS tidak berubah. Hingga rilis stabil pertama, paket crossbind berada di tag npm `{tag}`, sehingga perintah instalasi menyertakan `{suffix}`.',
    '2. Replace the packages': '2. Ganti paket',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Paket 1.x membawa biner Web, Android, dan iOS sekaligus. Pustaka 2.x dipecah per platform: `-wasm` untuk browser, Node.js, dan edge, `-android` dan `-ios` untuk aplikasi dan React Native, `-wasi` untuk WASI. `crossbind add` menginstal paket meta, `@crossbind/extension-gdal`, beserta varian setiap platform yang Anda build.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Kesebelas pustaka 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP, dan zlib) sudah diterbitkan, bersama pustaka-pustaka baru; [Pustaka](/extensions/#libraries) mencantumkan semuanya.',
    '3. Rename and update the config': '3. Ganti nama dan perbarui konfigurasi',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Ganti nama `cppjs.config.js` menjadi `crossbind.config.js`. Pindahkan pengaturan proyek ke tingkat teratas dan cantumkan ekstensi yang digunakan proyek.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Pustaka menjadi ekstensi.** `dependencies: [proj]` menjadi `extensions: [proj()]`, diimpor dari `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` menginstalnya beserta paketnya untuk platform yang Anda build.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Pengaturan per platform berpindah.** Pilih platform dan keluaran di proyek. Tulis data, lingkungan, dan flag sebagai fungsi jika bergantung pada target.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Untuk pengaturan yang tersedia dalam format baru, lihat [Konfigurasi](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Ganti plugin bundler',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack, dan Rspack memakai `crossbind()` yang sama di tempat plugin cpp.js sebelumnya; di Webpack dan Rspack, hapus juga baris `getRule()` dan `getDevServerConfig()` milik plugin tersebut, karena `crossbind()` sudah menambahkan keduanya. Konfigurasi Metro ditempatkan di dalam `crossbind(...)`, dan aplikasi React Native menginstal `@crossbind/extension-react-native` dan `@crossbind/extension-react-native-ios` sebagai pengganti `@cpp.js/plugin-react-native`. Lihat [Plugin bundler](/reference/extension-options/tools/) dan [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Perbarui kode JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Impor file header tetap memakai jalur yang sama, dengan nama paket baru untuk pustaka, seperti `@crossbind/extension-gdal/gdal.h`. `initNative()` menerima opsi, yang tidak diterima `initCppJs()`: mode worker, penyimpanan permanen, dan variabel lingkungan ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Fungsi bantu pada modul yang dihasilkan tetap memakai nama yang sama: `toArray`, `toVector`, `getFileBytes`, `getFileList`, dan `autoMountFiles`. Dua hal berubah:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` sekarang menjadi `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'File browser tidak lagi berada di bawah `/virtual/`. File tersebut dipasang di bawah `/memfs/<app>/`, atau `/opfs/<app>/` dengan penyimpanan permanen ([File](/guide/files/)). `autoMountFiles` mengembalikan jalur baru, sehingga kode yang hanya memakai nilai kembaliannya tetap berfungsi; jalur `/virtual/...` yang ditulis langsung di kode tidak.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM` dari beta 2.0 sebelumnya sekarang menjadi `process.env.CROSSBIND_PLATFORM` ([Halaman dan perangkat](/reference/app/page/#the-device)): build hanya mengganti nama yang baru.',
    '6. CLI and output names': '6. CLI dan nama keluaran',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Jalankan `crossbind build`. Gunakan `-p` untuk platform, `-a` untuk arsitektur, `-t` untuk threading (`st` atau `mt`), `-o` untuk keluaran, dan `-b` untuk jenis build. Misalnya, `crossbind build -p wasm -o node -t st` membangun modul Node single-thread.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Jalankan `crossbind config` untuk memeriksa pengaturan, `crossbind config set NAME value` untuk mengubah salah satunya, atau `crossbind config delete NAME` untuk menghapusnya.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Dengan `CROSSBIND_RUNNER=docker-exec crossbind build`, kontainer dimulai secara otomatis. `crossbind docker-exec delete` menghapus kontainer untuk workspace dan menghentikan build yang masih menggunakannya.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Versi sebelumnya dapat menyimpan runner default saat Anda mengubah pengaturan lain. crossbind membaca `DOCKER_RUN`, `DOCKER_EXEC`, dan `LOCAL` di `~/.crossbind/config.json` sebagai `docker`, `docker-exec`, dan `local` tanpa menulis ulang file tersebut. Untuk menyimpan nama baru, jalankan misalnya `crossbind config set RUNNER docker`. Untuk `REMOTE`, pilih `remote` untuk server Anda sendiri atau `cloud` untuk crossbind cloud. `CROSSBIND_RUNNER` lebih diutamakan daripada file tersebut dan memerlukan nama baru.',
    'New in 2.x.': 'Baru di 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: target menjadi bagian dari nama file.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, misalnya `wasm-wasm32-mt-release` atau `android-arm64-v8a-mt-release`. Hanya pustaka yang menulis folder ini: aplikasi menyimpan arsipnya sendiri di `.crossbind/prebuilt/`, dan `dist/prebuilt/` yang ditinggalkan versi sebelumnya di dalam aplikasi tidak lagi dipakai, jadi hapus folder itu.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Skrip atau Cloudflare Worker yang mengimpor modul hasil build berdasarkan nama file memerlukan jalur baru; [Node.js](/guide/node/) dan [Edge](/guide/edge/) menunjukkan nama yang berlaku saat ini.',
    '7. Rebuild native apps': '7. Bangun ulang aplikasi native',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Kerangka kerja (framework) iOS kini dikenali sebagai `dev.crossbind.<name>`, bukan `org.js.cpp.<name>`. Di proyek React Native, jalankan `pod install` lagi dan bangun ulang kedua platform; sisi JavaScript tidak memerlukan apa pun selain langkah 5.',
    'What you gain, optional': 'Yang Anda dapatkan, opsional',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): impor `.rs`, `cargo({ … })`, dan paket `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Program native](/guide/executables/): build `platform: 'wasi'` dan alat perintah `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Thread dan worker](/guide/threads/): `threading: 'mt'` dan mode worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[File](/guide/files/): penyimpanan OPFS permanen di browser.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Tipe TypeScript yang dihasilkan melalui `dts`; lihat [Konfigurasi](/reference/config/crossbind-config/).',
    Checklist: 'Daftar periksa',
    'Node.js 24.20 or newer.': 'Node.js 24.20 atau yang lebih baru.',
    'Packages swapped; one library variant per platform.':
        'Paket sudah diganti; satu varian pustaka untuk setiap platform.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        'Nama file sudah diganti menjadi `crossbind.config.js`, impor dependensi dan pengaturan target sudah diperbarui.',
    'Bundler plugin import renamed.': 'Nama impor plugin bundler sudah diganti.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` sudah menjadi `initNative`; tidak ada jalur `/virtual/` yang ditulis langsung di kode.',
    'Build scripts use the new CLI flags and output names.':
        'Skrip build memakai flag CLI dan nama keluaran yang baru.',
    'Mobile: pods reinstalled, both apps rebuilt.':
        'Seluler: pod sudah diinstal ulang, kedua aplikasi sudah dibangun ulang.',
    Versions: 'Versi',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'cpp.js 1.0.4, dari Januari 2025, adalah rilis 1.x terakhir. crossbind {release} adalah versi saat ini; [log perubahan](/changelog/) mencakup kedua lini versi.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind memerlukan **Node.js 24.20 atau yang lebih baru**; cpp.js memerlukan 18. Docker, CMake 3.28+ untuk seluler, dan Xcode dengan CocoaPods untuk iOS tidak berubah.',
};
