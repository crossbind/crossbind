// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Indonesian, keyed by its English.
export default {
    'How it works': 'Cara kerja',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Apa yang berjalan saat Anda membangun: target, bridge, batas toolchain, dan cache.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Anda tidak pernah memanggil kompiler sendiri, jadi ada baiknya mengetahui apa yang dilakukan build crossbind, dari `crossbind build` sampai file yang diambil bundler Anda.',
    'The pipeline': 'Alur build',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Konfigurasi.** `crossbind.config.js` dibaca, lalu digabungkan dengan ekstensi yang dicantumkan proyek dan pengaturan mesin di `~/.crossbind/config.json`. Dependensi dari dependensi ikut terbawa; jika salah satunya multithread, proyek dibangun sebagai `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Target.** Opsi CLI mempersempit matriks target menjadi kombinasi `{platform, arch, threading, output, buildType}` yang dapat dibangun mesin ini.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Pustaka.** Untuk setiap target, C++ Anda dikompilasi menjadi pustaka statis (static library) dengan CMake atau configure: di Docker untuk wasm, Android, dan WASI, serta melalui Xcode untuk iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Bridge.** Setiap file header yang diimpor menjadi sumber bridge yang mendaftarkan binding untuk file header tersebut; itulah yang membuat kelas dan fungsi muncul di JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Penautan.** Arsip ditautkan ke dalam modul wasm atau perintah WASI, arsip crate Rust disiapkan, dan untuk iOS, Xcode menautkan arsip yang dicantumkan build.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Pemuat.** Pemuat (loader) JavaScript untuk lingkungan runtime ditulis di samping biner.',
    'Targets are the unit of work': 'Target adalah unit kerja',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Semua tahap setelah konfigurasi berlaku per target, dan target tercantum di setiap nama file: `myapp-wasm-wasm32-st-release.browser.js` berisi platform, arsitektur, runtime, tipe build, dan lingkungan runtime. Jadi build `st` dan `mt` tidak mungkin tertukar, dan mencampur keduanya dalam satu bundel akan gagal secara terang-terangan.',
    'The JavaScript runtime layer': 'Lapisan runtime JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'Pemuat terdiri dari satu inti dengan adaptor kecil per lingkungan: cara file ditemukan (URL di browser, sistem file di Node.js dan di edge), OPFS dan pemasangan file di browser, dan bridge ke worker. Karena itu, `initNative()` berperilaku sama di mana pun.',
    'Where the toolchain lives': 'Tempat toolchain berada',
    Target: 'Target',
    'Runs in': 'Berjalan di',
    Needs: 'Kebutuhan',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'image Docker yang dikunci dengan digest',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, atau wasi-sdk lokal jika dikonfigurasi',
    'Docker or wasi-sdk 34+': 'Docker atau wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'mesin host',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'Image alat Rust di samping image platform; host untuk iOS dan macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; di Mac, toolchain cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker melihat akar workspace proyek, yaitu folder terdekat di atasnya yang berisi `pnpm-workspace.yaml` atau `package.json` dengan `workspaces`, atau folder proyek jika tidak ada, serta setiap paket yang ditautkan dari luarnya, hanya-baca.',
    'Cache and rebuilds': 'Cache dan build ulang',
    Path: 'Jalur',
    'What it holds': 'Isi',
    'Safe to delete': 'Aman dihapus',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'cache build: keluaran CMake, arsip milik proyek sendiri, bridge yang dihasilkan, tipe yang dihasilkan',
    'yes; the next build remakes it': 'ya; build berikutnya membuatnya ulang',
    "a library's static archive and headers, which other packages link against":
        'arsip statis dan file header pustaka, yang ditautkan oleh paket lain',
    'yes, but dependents must rebuild': 'ya, tetapi paket yang bergantung padanya harus dibangun ulang',
    'what your app loads': 'yang dimuat aplikasi Anda',
    yes: 'ya',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Build dilewati jika keluarannya lebih baru daripada sumbernya. Saat pengembangan, plugin bundler membangun ulang ketika file `.h` atau `.cpp` berubah.',
    'When a change is not picked up': 'Jika perubahan tidak terdeteksi',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Mulai ulang server pengembangan terlebih dahulu. Artefak yang usang hampir selalu berarti sumbernya lebih lama daripada keluarannya, atau `nativeDir` tidak mengarah ke tempat yang Anda kira.',
    'The override hierarchy': 'Hierarki override',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Untuk mengubah apa yang dilakukan build, gunakan lapisan **tertinggi** yang berhasil: makin tinggi lapisannya, makin sedikit bagian build yang menjadi tanggung jawab Anda.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Persempit target yang dibangun: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Opsi kompiler dan linker: `compileFlags` dan `linkFlags` menerima daftar atau fungsi dari target.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'Seluruh proyek: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Pembuatan paket: hook `library.recipe` (pengambilan sumber, patch, parameter build, pustaka tambahan).',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Untuk seluruh mesin: `~/.crossbind/config.json` (runner, tim Xcode, wasi-sdk lokal).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Lapisan pertama sampai ketiga ada di [Konfigurasi](/reference/config/crossbind-config/), lapisan keempat di [Menerbitkan paket](/guide/publishing-a-library/#build-hooks). Semua lapisan selengkapnya: [Titik penimpaan](/reference/config/overrides/).',
};
