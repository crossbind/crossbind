// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Indonesian, keyed by its English.
export default {
    'Build state and targets': 'State build dan target',
    'The state and target objects a build hook receives, and every built-in target.':
        'Objek state dan target yang diterima hook build, dan setiap target bawaan.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Hook `crossbind.build.js` menerima objek `state` dan objek `target`. Halaman ini mencantumkan setiap kunci keduanya dan target bawaan.',
    'The state object': 'Objek state',
    'state.config (the resolved configuration)': 'state.config (konfigurasi hasil resolusi)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'Keluaran `loadConfig()` di `src/state/loadConfig.js`. Setiap kunci:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'Disimpan ke `.crossbind/cache.json` di antara build:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` memeriksa mtime terhadap cache ini untuk memutuskan apakah sebuah target perlu dibangun ulang.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Selain `cache.json`, build menulis file sidik jari di samping artefaknya dan menganggap ketidakcocokan sebagai cache miss meskipun artefaknya ada:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Kumpulan file bridge milik pustaka Bridge (nama + isi, dan `.key` setiap bridge: hash dari bahan pembuatnya, termasuk file header bridge tersebut), sehingga pustaka yang dibangun dari kumpulan bridge yang lebih kecil, atau dari file header yang telah berubah sejak itu, tidak dapat memenuhi build berikutnya.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '`emccFlags` di konfigurasi, yang juga memengaruhi state saat kompilasi (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Masukan penautan akhir: `emccFlags` hasil resolusi, daftar pustaka beserta ukuran+mtime setiap arsip, peta data yang dimuat lebih dulu, aset runtime yang dibundel ke dalam artefak (`assets/js-runtime` + `assets/cpp-runtime`, dengan hash isi), dan tata letak penautan (arsip mana yang ditautkan dengan `--whole-archive`, sehingga mengubah `export.wholeArchive` otomatis memicu penautan ulang).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Jadi, mengubah `emccFlags`, menambahkan atau menghapus impor `.h`, membangun ulang paket dependensi, atau mengedit runtime crossbind akan memicu penautan ulang dengan sendirinya, tanpa perlu mengosongkan `.crossbind`. `crossbind build` juga tidak berhenti pada file dist yang sudah ada: sidik jari penautan yang menentukan, dan dist yang dihapus memaksa penautan baru. Kosongkan `.crossbind` hanya jika toolchain itu sendiri berubah (image Docker atau emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Dimuat dari `~/.crossbind/config.json`, digabungkan dengan nilai default dari `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'Objek target',
    'A single entry from `state.targets[]`. Every key:': 'Satu entri dari `state.targets[]`. Setiap kunci:',
    'The 32 built-in targets': '32 target bawaan',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Dari `core/crossbind/src/utils/targets.js` (satu-satunya sumber; state dan runner bin wasi sama-sama membacanya):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt tidak memiliki runtimeEnv `edge`.** Runtime edge (Cloudflare Workers, Deno Deploy) tidak menyediakan Web Workers / SharedArrayBuffer. Lihat [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; sumbu yang sama)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Bentuknya sama dengan wasm32 di atas, tetapi `arch: 'wasm64'`. Dipakai jika Anda memerlukan memori linear >4GB. Dukungan browser masih sebagian (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Build satu modul** (`wasm32-wasip3`): `wasi` membuat perintah dan `http` membuat komponen HTTP (ekspor `wasi:http/handler`) dari arsip yang sama; keduanya berjalan di runtime WASI seperti wasmtime, bukan host JS. Lihat [Program native dan WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android selalu `mt`.** Tidak ada varian single-thread. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS selalu `mt`.** Tidak ada varian single-thread. Target deployment iOS 15.1 (Xcode 27 tidak menerima apa pun di bawah 15.0; batas bawah React Native adalah 15.1); bitcode disematkan.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Entri `targetSpecs[]` ada di halaman konfigurasi: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Saat menulis hook, inilah yang perlu dilakukan',
    'You want to': 'Anda ingin',
    'Use this': 'Gunakan ini',
    'Read which target is being built': 'Membaca target yang sedang dibangun',
    'Find where source code is': 'Menemukan lokasi kode sumber',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (kode sumber upstream yang diekstrak ditempatkan di sini)',
    'Find where artifacts go': 'Menemukan tujuan artefak',
    "Find a dep's installed headers/libs": 'Menemukan file header/pustaka dependensi yang terinstal',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build': 'Menambahkan flag configure CMake (`-D…`) ke build resep',
    '`getBuildParams` return value': 'Nilai kembalian `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Menambahkan flag kompiler ke kode sumber yang dikompilasi crossbind sendiri',
    'Add an emcc flag': 'Menambahkan flag emcc',
    'Inject env to the running Wasm': 'Menyuntikkan env ke Wasm yang sedang berjalan',
    'Patch upstream source': 'Menambal kode sumber upstream',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'Hook `replaceList` atau `sourceReplaceList(target, depPaths)` di `crossbind.build.js`',
    'Bundle data files into the .data preload': 'Membundel file data ke preload .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` atau `data: {}` varian platform',
    'Run something before cmake': 'Menjalankan sesuatu sebelum cmake',
};
