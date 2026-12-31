// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Indonesian, keyed by its English.
export default {
    Configuration: 'Konfigurasi',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Atur default build di crossbind.config.js atau crossbind.config.mjs di akar proyek.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Atur default build di `crossbind.config.js` atau `crossbind.config.mjs` di akar proyek. File tersebut mengekspor satu objek. Opsi runtime termasuk dalam [initNative](/reference/js/init-native/).',
    'A browser project': 'Proyek browser',
    'Project and extensions': 'Proyek dan ekstensi',
    'Base name for files. Defaults to the package name without its scope.':
        'Nama dasar untuk file. Default-nya nama paket tanpa cakupannya (scope).',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Array deskriptor ekstensi atau fungsi dari `{ platform }` yang mengembalikannya. Impor paket dan panggil ekspor default-nya dengan opsinya.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nama ekstensi yang dikecualikan, misalnya `['deb', 'zip']`. Paket yang wajib dapat membuat pilihan tersebut tidak valid.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Ubah [pengaturan pustaka](/reference/config/overrides/) berdasarkan nama ekstensi.',
    Directories: 'Direktori',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Satu folder atau daftar folder yang berisi kode sumber native. Jalur relatif terhadap proyek.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Folder untuk file yang sudah jadi. Default-nya `dist`. Gunakan `release` untuk aplikasi yang alat web-nya menulis ke `dist`. Kedua direktori harus terpisah, termasuk melalui symlink.',
    'C++ sources': 'Kode sumber C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Berikan direktori tambahan kepada [ekstensi C++](/reference/extension-options/cpp/), misalnya `cpp({ headerDir: ['include'] })`.",
    Targets: 'Target',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Nama atau daftar. Pilihan bawaan mencakup `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli`, dan `wasi-http`. Ekstensi dapat menambahkan keluaran seperti `app` dan `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Daftar platform. Gunakan `host` untuk mesin ini atau pilih `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm`, atau `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Arsitektur, array, atau fungsi yang memilih arsitektur. Aplikasi macOS menggabungkan arm64 dan x64 secara default.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Pilih `st` atau `mt`, atau sebuah array, untuk keluaran yang mendukung pilihan.',
    'Settings that vary by target': 'Pengaturan yang bergantung pada target',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Pengaturan berikut juga menerima fungsi dari target. Mengembalikan `null` atau `undefined` membiarkan pengaturan pada nilai default-nya untuk target tersebut. Beri pengaturan literal nilai dengan tipe yang dideklarasikan.',
    'List of compiler arguments for project sources.': 'Daftar argumen kompiler untuk kode sumber proyek.',
    'List of linker arguments.': 'Daftar argumen linker.',
    'Map environment names to string values.': 'Memetakan nama lingkungan ke nilai string.',
    'Map data files to their destinations in the build.': 'Memetakan file data ke tujuannya di dalam build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nama atau prefiks yang diakhiri `*` untuk diteruskan ke program WASI. Hanya proyek aplikasi yang dapat mengizinkan setiap variabel dengan `['*']`.",
    'Apps and stores': 'Aplikasi dan toko aplikasi',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Pilih alat berdasarkan nama jika beberapa alat memiliki file konfigurasi. Untuk build kustom, berikan array perintah seperti `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Daftar nama toko aplikasi yang digunakan secara default oleh perintah unggah, rilis, dan toko aplikasi.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Pengaturan `page` berlaku untuk semua keluaran halaman. Abaikan agar setiap keluaran statis memakai `source` sendiri bersama bundler. Di `files`, cantumkan jalur relatif yang tepat dengan nama berkas ASCII tetap tanpa spasi.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Ekstensi keluaran mendeklarasikan apa yang dihasilkannya. Atur identitas aplikasi dan opsi tampilan di [app()](/reference/app/window/). Atur arsip pustaka dan detail resep di [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Gunakan [ekstensi QuickJS](/extensions/quickjs/) untuk membuat berkas eksekusi versi rilis di macOS atau untuk Linux ARM64. Sediakan berkas Rust, berkas header C++ dengan deklarasi dalam namespace `quickjs_api`, atau keduanya. Contoh ini menggunakan Rust di Mac dengan Apple silicon.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Skrip ini mencetak `42`. Setiap skrip berjalan dalam konteksnya sendiri. Untuk menggunakan C++, tambahkan `header` ke `quickjs()` dan cantumkan folder kode sumber di `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS menjalankan tugas Promise dalam antrean. Pada tingkat teratas, `await` harus selesai tanpa peristiwa eksternal.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Untuk menyimpan arsip kode sumber QuickJS, isi `CROSSBIND_QUICKJS_CACHE` dengan jalur absolut ke direktori di luar `node_modules`. Jalur bawaannya adalah `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Ekstensi Lambda](/extensions/lambda/) mengemas `index.mjs` dengan titik masuk `index.handler`. Gunakan `handler` untuk memilih berkas sumber lain. Hilangkan `prebuilt` untuk [membangun dari kode sumber](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Untuk Lambda dan Vercel, `prebuilt` menentukan direktori relatif terhadap direktori akar proyek. Untuk setiap `{arch}`, sertakan `<name>.linux-<arch>.node`, `<name>.native.cjs`, dan semua berkas dalam `data/` jika ada. Ganti `<name>` dengan nama proyek.',
    'Lambda and Vercel dependencies': 'Dependensi Lambda dan Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'Dalam dependensi yang terinstal, proses build membundel JavaScript dan JSON yang dimuat lewat `import` atau `require` dengan jalur literal. `#imports` harus mengarah ke berkas dalam paket yang sama. Kode proyek tidak dapat mengimpor berkas `.json` dengan jalur relatif.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Gunakan `runtimePackages` untuk paket yang membaca berkas saat runtime, menghitung jalur `require`, atau menggunakan `__dirname` atau `__filename`. Petakan setiap dependensi langsung ke jalur berkas relatif terhadap paket. Proses build otomatis menyertakan `package.json` dan mengganti `{arch}` dengan arsitektur CPU target.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Untuk berkas JSON di `runtimePackages`, gunakan `with { type: \'json\' }` saat mengimpor lewat ESM. JSON hanya mengekspor `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Hanya handler yang dibangun dengan `prebuilt` yang dapat mengimpor binding dari modul virtual `crossbind/native`. Node.js tidak dapat memuatnya secara langsung. Contoh berikut menggunakan addon yang mengekspor `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Ekstensi Vercel](/extensions/vercel/) membundel ekspor bawaan `serve.mjs` untuk runtime Node.js. Atur `handler` untuk mengganti berkas sumber. Setiap arsitektur memiliki direktori Build Output API v3 tersendiri.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Ekstensi Raspberry Pi](/extensions/raspberry-pi/) membangun aplikasi kios layar penuh Linux ARM64 sebagai paket Debian. `labwc: true` menulis cuplikan konfigurasi ke berkas `.labwc` terpisah dan membiarkan pengaturan mulai otomatis tetap sama. Jika aplikasi Anda sudah memakai bundler, panggil `piDeb()` dan atur `without` ke `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'Di `piKiosk()`, gunakan fungsi sinkron `prepare(directory)` untuk mengedit hanya salinan yang terdaftar.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[Ekstensi FreeBSD](/extensions/freebsd/) menggunakan Clang di FreeBSD amd64. Untuk kompilasi silang, tambahkan `clang`, `clang++`, dan `ld.lld` ke `PATH`. Tetapkan jalur absolut ke sistem dasar FreeBSD 14.4 amd64 yang sudah diekstrak pada `CROSSBIND_FREEBSD_SYSROOT` atau opsi `sysroot`.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Ekstensi Fastly](/extensions/fastly/) mengemas handler HTTP secara lokal. Gunakan nama proyek yang sama dengan yang tercantum di `fastly.toml`. Modul Wasm yang sudah dikompilasi harus mengekspor `_start` dan mengimpor `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'Proses build mengunduh arsip yang belum tersedia dan memeriksa hash sebelum menjalankan `Fastly CLI 18.0.0` serta `WASI SDK 35` untuk C++. Build Rust juga mengunduh pustaka standar `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Jalankan `npx crossbind build` untuk membuat `handler.tar.gz`. Untuk membangun dari kode sumber, pilih `fastly-cpp` jika menggunakan `main.cpp` atau `fastly-rust` jika menggunakan `main.rs` bersama `Cargo.toml` dan `Cargo.lock`. Gunakan `cpp` atau `rust` untuk mengubah jalur tersebut dan cantumkan berkas sumber tambahan di `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` memerlukan Rust 1.99.1. Untuk mengubah direktori cache bawaan `~/.crossbind/cache/fastly`, isi `CROSSBIND_FASTLY_CACHE` dengan jalur absolut. Dengan `CROSSBIND_FASTLY_OFFLINE=1`, proses build berhenti jika ada arsip yang tidak tersedia dan Cargo menggunakan `--frozen`.',
    'Browser extensions': 'Ekstensi browser',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[Paket ekstensi browser](/extensions/web-extension/) menyalin berkas yang Anda cantumkan dari folder `source`. Sertakan popup dan service worker sesuai dengan Manifest V3. Firefox menggunakan service worker tersebut sebagai skrip latar belakang. Nyatakan data yang benar-benar dikumpulkan oleh ekstensi Anda.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Tambahkan `zip` ke `PATH` untuk Chrome dan Firefox. Ketiga peramban menggunakan profil luring. Atur `connect-src \'self\'` dan `script-src \'self\' \'wasm-unsafe-eval\'` persis seperti contoh.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Jalankan `npx crossbind build` untuk membuat kedua berkas ZIP dan arsip kode sumber ekstensi Firefox. Di macOS dengan Xcode, impor juga `safari`, tambahkan `safari` ke `output`, lalu tambahkan pemanggilan berikut ke `extensions`. Letakkan gambar PNG berukuran 1024 × 1024 piksel di direktori utama proyek. Aplikasi macOS dan iOS yang dihasilkan belum ditandatangani.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Ketiga ekstensi dapat mengedit salinan berkas dan manifes di `prepare(directory, context, manifest)`. Kembalikan `{ files: [...] }` yang mencantumkan berkas baru.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Ekstensi Figma](/extensions/figma/) menyalin file yang tercantum ke `figma/`. Di `src/manifest.json`, tetapkan `main` ke `code.js` dan `ui` ke `ui.html`. Sisipkan `new Uint8Array([/* crossbind.wasm */])` tepat satu kali dalam skrip antarmuka.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Ekstensi Obsidian](/extensions/obsidian/) menggunakan nilai `id` di `manifest.json` sebagai nama folder plugin. Sisipkan `new Uint8Array([/* crossbind.wasm */])` tepat satu kali di `main.js`. Hapus `styles.css` dari `files` jika Anda tidak menggunakannya.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Untuk Figma dan Obsidian, `wasm` menerima jalur relatif terhadap `root` atau fungsi yang menerima konteks build dan mengembalikan `Uint8Array` secara langsung atau melalui Promise. Abaikan `wasm` jika skrip sudah berisi byte tersebut.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[Ekstensi VS Code](/extensions/vscode/) membuat dua paket VSIX dengan `vsce` yang tersedia di `PATH`. Bundel terlebih dahulu skrip yang ditentukan oleh `main` dan `browser` di `package.json`. Setiap paket menyertakan skrip masing-masing dan file bersama dari `files`. Cantumkan aset tambahan di `host` atau `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Jalankan build di macOS atau Linux dengan `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'Di macOS, [ekstensi Adobe UXP](/extensions/uxp/) membaca manifes Photoshop versi 6. Atur `host.app` ke `PS`, `host.minVersion` ke `24.2.0` atau versi yang lebih baru, `requiredPermissions.enableAddon` ke `true`, dan `addon.name` ke `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Petakan setiap jalur plugin di `files` ke berkas sumber di bawah `root`. Atur `main` ke `main.js`. Daftarkan modul Node-API hanya jika `CROSSBIND_NODE_CHECK` telah didefinisikan. Jalankan `npx crossbind build` untuk membuat `dist/counter.node` bagi pengujian lokal. Atur `NODE_INCLUDE_DIR` jika header Node berada di lokasi lain.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Untuk Photoshop, pilih `uxp` dan arahkan `UXP_HYBRID_SDK` ke SDK yang telah diekstrak. Anda juga dapat mengganti `cpp`, `headers`, dan `rust` dengan `prebuilt: "counter.uxpaddon"`. Plugin lokal di `dist/<id>/` menyertakan `mac/<arch>/counter.uxpaddon`. Buat paket `.ccx` secara terpisah.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` menguji kode native di Node.js. Uji plugin secara terpisah di Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[Ekstensi TV](/extensions/tv/) mengemas satu halaman untuk Samsung dan LG. Letakkan `config.xml`, `appinfo.json`, dan gambar PNG persegi di direktori utama proyek. Kedua manifes harus merujuk ke `index.html` dan `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Kedua keluaran menerima jalur `manifest` khusus. Kembalikan `{ files: [...] }` dari `prepare(directory, context)` untuk aset yang dihasilkan. Di Tizen, `archive` menentukan nama berkas widget.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Dengan `source: null`, webOS memakai kembali halaman yang dipilih di `page`. Cantumkan aset di `files` dan jangan sertakan `exclude` dalam `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Widget Tizen tanpa tanda tangan memerlukan `zip` dan `unzip`. IPK webOS memerlukan `ares-package` dan profil `tv` di `ares-config`. Jalankan `npx crossbind build` untuk membuat kedua arsip.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Untuk Android TV dan Wear OS, arahkan `ANDROID_HOME` ke SDK dengan platform 36, Build Tools 37.0.0, dan NDK 30.0.16248370. Instal JDK 17 atau yang lebih baru dan Gradle 9.8.1. Gradle berjalan secara luring dan memerlukan dependensinya di cache. Periksa alat dengan `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'Di macOS atau Linux, jalankan perintah untuk target Anda sekali saat daring. `prepare()` mengunduh dependensi Gradle ke `GRADLE_USER_HOME` (bawaan `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'Di dalam `main`, sertakan `AndroidManifest.xml`, `java/`, `res/`, dan `assets/` jika ada. Gunakan namespace Java sebagai `id`. Cantumkan berkas sumber JNI di `cpp` dan header tambahan di `headers`. Nama bawaan untuk `library` adalah `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Pilih `arm64` sekali untuk membangun aplikasi bagi kedua ABI. Setiap keluaran menghasilkan `<name>-<output>.apk` dan `<name>-<output>.aab` di `dist/` yang ditandatangani dengan kunci debug untuk pengujian.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Di samping [`app()`](/guide/apps/#config), `androidTV({ banner })` memberi aplikasi paket tersendiri untuk TV. Banner adalah PNG berukuran 320 × 180 yang dipakai TV untuk menampilkan aplikasi.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` hanya membangun paket itu: `<name>-android-tv.apk`, dan `.aab` bila ada kunci unggahan. Paket ini berjalan mulai dari Android 12 dan juga berisi kode 32-bit, satu-satunya yang dijalankan banyak TV. Google Play menerimanya terpisah dari paket ponsel, di jalur TV dan dengan nomor build tersendiri.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'Dalam kode 32-bit, `std::fstream` tidak dapat berpindah ke posisi di atas 2 GiB dalam sebuah file, dan `std::filesystem::resize_file` tidak dapat memperbesar file melebihi ukuran itu. Ini batasan pustaka C++ milik NDK. Gunakan `fopen` dan `fseeko` untuk file seperti itu.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Di halaman, `takeArrows()` dari `@crossbind/extension-android-tv/page` membuat tombol panah remote memindahkan fokus dari satu kontrol ke kontrol lain. Di perangkat lain, fungsi ini tidak melakukan apa pun.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Tanpa `app()`, ekstensi membangun aplikasi TV dari sumber Android Anda sendiri. Siapkan sekali saja:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Aplikasi ini dibangun untuk ARMv7 dan ARM64 mulai dari API 31. Di manifes, wajibkan `android.software.leanback` dan jadikan `android.hardware.touchscreen` opsional. Deklarasikan aktivitas dengan kategori `LEANBACK_LAUNCHER` serta banner.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Ekstensi Wear OS](/extensions/wear-os/) membangun aplikasi untuk ARM64 dan x64 mulai dari API 33. Di manifes, wajibkan `android.hardware.type.watch`, deklarasikan aktivitas dengan kategori `LAUNCHER`, dan tetapkan `com.google.android.wearable.standalone` ke `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Di Mac, instal Xcode, SDK yang dipilih, dan XcodeGen. Panggil `swiftui()` sekali untuk ketiga platform. Tentukan berkas `swift`, sumber `cpp`, dan header penghubung `header` dengan jalur relatif terhadap `root`. Gunakan `headers` untuk header tambahan dan `resources` untuk berkas yang akan disalin ke direktori akar bundel aplikasi.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'Versi minimum sistem mengikuti versi masing-masing SDK. `deployment` mengubahnya untuk semua platform. Cantumkan berkas satu per satu dengan nama unik di `resources`.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Anda juga dapat mengatur `rust` ke direktori crate `no_std` dengan berkas `Cargo.lock`. Berkas objeknya tidak boleh memuat simbol yang belum terselesaikan. Instal Rust nightly dengan `rust-src` dan pilih rantai alat dengan `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` menulis `Counter.app` dan `lib<sdk>-arm64.a` di `dist/<platform>/<arch>/`. Aplikasi perangkat tanpa tanda tangan. Aplikasi simulator menggunakan tanda tangan ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[Ekstensi visionOS](/extensions/visionos/) menggunakan `xros` untuk perangkat dan `xrsimulator` untuk simulator.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[Ekstensi tvOS](/extensions/tvos/) menggunakan `appletvos` untuk Apple TV dan `appletvsimulator` untuk simulator.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[Ekstensi watchOS](/extensions/watchos/) menggunakan `watchos` untuk Apple Watch dan `watchsimulator` untuk simulator. Build untuk perangkat ARM64 memerlukan watchOS 26.0 atau yang lebih baru.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[Ekstensi HarmonyOS](/extensions/harmonyos/) menyiapkan modul ARM64 di `dist/entry/` tanpa SDK. Setiap kunci modul menentukan nama pustaka native. Impor `libcounter.so` dan `librustcounter.so` di ArkTS. Bridge menerima nama modul melalui `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Gabungkan `dist/entry/` ke modul aplikasi yang sudah ada.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Untuk membangun `dist/arm64-v8a/*.so`, pilih `harmonyos-native` dan arahkan `OHOS_NDK_HOME` ke direktori `openharmony/native` di SDK. Rust memerlukan target `aarch64-unknown-linux-ohos`. Atur `OHOS_RUST_SYSROOT` jika Anda memakai sysroot khusus. Bangun HAP secara terpisah di DevEco Studio. Aplikasi harus menyertakan versi `libc++_shared.so` yang sesuai dengan SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Untuk menguji dengan Node-API 7, pilih keluaran `harmonyos-node`, platform `macos` atau `linux`, dan `arch: process.arch`. Gunakan `CROSSBIND_HARMONY_NODE` untuk memilih kode Node di bridge. CMake 3.18 atau yang lebih baru membangun `dist/host/*.node` untuk pengujian lokal.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Pasang [ekstensi Godot](/extensions/godot/) dan templat ekspor yang sesuai. Aktifkan plugin crossbind di Godot. Untuk Gradle dan [OpenXR](/reference/js/xr/#godot), tetap gunakan `godot()` agar ekspor menghasilkan APK ARM64, atau app bundle untuk Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Untuk ponsel Android, konfigurasi ini mencakup `arm64-v8a` dan `x86_64`. Gunakan templat APK bawaan, nonaktifkan Gradle, lalu isi `package/unique_name` dengan ID eksplisit seperti `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Pasang JDK 17 dan `python3`. Arahkan `ANDROID_HOME` ke SDK dengan Build Tools 35 atau yang lebih baru.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Build debug dan rilis tanpa kunci unggahan menghasilkan APK yang ditandatangani untuk pengujian. Untuk menghasilkan APK dan AAB rilis, konfigurasikan [kunci unggahan](/guide/google-play/#upload-key) dan atur `BUNDLETOOL_CLASSPATH` agar menunjuk ke JAR bundletool beserta dependensinya.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Untuk AAB, gunakan Godot 4.6.3 dengan templat yang sesuai. Build memerlukan `targetSdkVersion` minimal 36 dan `compileSdkVersion` yang sama atau lebih tinggi.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Untuk TV, pertahankan `godot()` dan tetapkan `arch: ['arm64', 'arm']`, karena banyak TV hanya menjalankan kode 32-bit. Di preset, pilih `arm64-v8a` dan `armeabi-v7a`, gunakan build Gradle, atur `gradle_build/min_sdk` ke `31`, dan aktifkan `package/show_in_android_tv`. Untuk Google Play, tambahkan banner dan `android.hardware.touchscreen` opsional ke manifes templat build Android proyek.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Ubah `platforms` untuk target lain. Secara default, build macOS bersifat universal. Di Windows dan Linux, setiap preset memilih satu arsitektur CPU melalui `binary_format/architecture` (`x86_64` atau `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux dan Windows memakai x64 secara bawaan. Untuk ARM64, berikan `-a arm64` dan atur `binary_format/architecture` ke `arm64` dalam preset. Dalam proyek yang punya preset untuk tiap CPU, `-a` memilih presetnya.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Di Mac dengan Xcode, atur `application/export_project_only=true` dan `application/bundle_identifier` di preset iOS. Build untuk perangkat menghasilkan `.xcarchive` tanpa tanda tangan dan build untuk simulator menghasilkan `.app` tanpa tanda tangan.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Templat simulator iOS di Godot 4.6.1 hanya berisi `x86_64`. Simulator `arm64` memerlukan templat dan GDExtension yang kompatibel.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Dependensi Rust memerlukan templat simulator `arm64`. Gunakan `-a device` untuk membuat arsip perangkat saja.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'Di macOS, [ekstensi Unity](/extensions/unity/) mengemas skrip C# dan pustaka native untuk Unity 6000.3. Setiap kunci dalam `libraries` menentukan nama pustaka. Sertakan file sumber C++, file Rust mandiri, atau file `.dylib` yang sesuai dengan arsitektur komputer Anda.',
    'The package `displayName` defaults to `assembly`.':
        'Nilai bawaan `displayName` paket adalah `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Cantumkan header C++ tambahan dalam `headers` dan pengujian C# dalam `tests`. Jalankan `npx crossbind build` untuk membuat `dist/org.example.counter-1.0.0.tgz` yang berisi `libcounter.dylib` dengan tanda tangan ad hoc. Pengemasan tidak memerlukan Unity Editor.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Ekstensi Unreal Engine](/extensions/unreal/) menggunakan `zip` untuk mengemas kode sumber plugin dan DLL Win64 yang sudah dikompilasi ke dalam `Counter-Win64.zip`. Deklarasikan DLL dalam `RuntimeDependencies` di aturan build. Proses pengemasan tidak menjalankan UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'Dalam `Counter.uplugin`, tetapkan `FileVersion` ke `3` dan `SupportedTargetPlatforms` ke `["Win64"]`. Deklarasikan satu modul `Runtime` bernama `Counter` dan tetapkan `PlatformAllowList` ke `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Di Mac dengan Apple silicon, [ekstensi Defold](/extensions/defold/) membangun `libcounter.a` untuk `arm64-osx` tanpa memanggil Extender. Samakan nama dalam `ext.manifest` dengan nama yang dideklarasikan melalui `DM_DECLARE_EXTENSION` pada penghubung C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Tentukan file sumber C++ dalam `cpp`, file sumber Rust mandiri dalam `rust`, atau keduanya. Secara default, opsi `library` menggunakan nilai `name`. Salin salah satu folder saja ke dalam game, yaitu `dist/cpp/counter/` atau `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'Di macOS, [ekstensi Cocos Creator](/extensions/cocos/) memetakan setiap tujuan dalam `files` ke file sumber di bawah `root`. Ekstensi ini mengemas file TypeScript, CMake, dan kode sumber native ke dalam `Counter-Creator-3.8.7.zip` tanpa mengompilasinya.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Setiap file sumber harus berisi data dan berukuran maksimal 1 MiB, dengan batas total 32 MiB. Ekspor proyek macOS terlebih dahulu agar `native/engine/mac/CMakeLists.txt` tersedia.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Instal `zip` dan `unzip`. Untuk menambahkan arsip tepercaya ke proyek yang diekspor dari Creator 3.8.7, panggil ekspor bernama `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Perubahan lokal Anda tetap dipertahankan.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Ekstensi Steam Deck](/extensions/steam-deck/) menggunakan `tar` di macOS atau Linux untuk mengemas seluruh direktori `export/`. Sediakan file eksekusi Linux x64 yang ditautkan secara statis atau ke glibc. Jangan sertakan tautan simbolis dan sisihkan nama `launch.sh` untuk peluncur.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Ganti ID contoh dengan ID Anda. Arsip `.steam.tar.gz` menyertakan pratinjau lokal SteamPipe. Build berjalan tanpa login atau pengunggahan file. Jika aplikasi Linux x64 Anda sudah mendeklarasikan file eksekusi, pertahankan nilai `output` saat ini dan panggilan `steamDeck({ appId, depotId })` dan hapus `deckGame()`.',
    'Type declarations': 'Deklarasi tipe',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Gunakan `sync` atau `promise` untuk gaya deklarasi yang dihasilkan. Dengan `-sJSPI` di `linkFlags`, nilainya otomatis `promise`.',
    'License metadata': 'Metadata lisensi',
    'Tag identifying the source revision in the license information.':
        'Tag yang mengidentifikasi revisi kode sumber dalam informasi lisensi.',
    'Runtime settings': 'Pengaturan runtime',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Build dapat menargetkan beberapa platform sekaligus. [Pilih keluaran di baris perintah](/reference/cli/build/) untuk mempersempitnya. Konfigurasikan worker dan file saat Anda menginisialisasi modul.',
    none: 'tidak ada',
    App: 'Aplikasi',
    Export: 'Ekspor',
};
