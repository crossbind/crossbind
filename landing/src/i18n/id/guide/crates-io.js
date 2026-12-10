// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Indonesian, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Impor crate Rust dari crates.io ke JavaScript dengan skema cargo:, tanpa menulis Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Deklarasikan crate di `cargo({ … })` di `crossbind.config.js` dan impor dengan awalan `cargo:`. crossbind membaca kode sumber crate dan menghasilkan bridge: Anda tidak menulis Rust maupun kode perekat.',
    'What you need': 'Yang Anda perlukan',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'Sama seperti untuk [Rust](/guide/rust/#setup): dengan runner Docker default, Anda hanya memerlukan Rust di mesin Anda untuk build iOS dan macOS. Build pertama sebuah crate memerlukan jaringan untuk menjangkau crates.io.',
    'Declare the crate': 'Deklarasikan crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` menginstal cargo, yang membawa Rust, dan mencantumkannya. Deklarasikan crate di pemanggilannya: kuncinya adalah nama crate; nilainya berupa persyaratan versi, seperti yang ditulis `Cargo.toml`, atau `{ version, features, defaultFeatures }`.',
    'Import it': 'Impor crate',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'Awalan ini membedakan crate dari paket (package) npm dengan nama yang sama, seperti yang dilakukan `node:`. Satu `initNative()` menyediakan semua modul di JavaScript. Mengimpor crate yang tidak dideklarasikan di `cargo({ … })` membuat build gagal.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'Di browser, modul berjalan di worker secara default, sehingga setiap panggilan mengembalikan promise ([Browser](/guide/browser/#runtime)). Node.js tanpa bundler menangani impor `cargo:` melalui hook yang ditulis `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Dua crate dapat mengekspor nama yang sama, seperti `semver::Version` dan `uuid::Version`. Impor masing-masing dari modul `cargo:` miliknya dan ganti namanya dengan `as`; pada objek modul yang dihasilkan `initNative()`, keduanya memiliki nama berawalan.',
    'One module at a time': 'Satu modul pada satu waktu',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Crate yang menyimpan API di dalam modul diimpor satu modul publik pada satu waktu, dengan `/` di antara crate dan setiap tingkat modul. xxhash-rust tidak mengekspor apa pun dari akarnya:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'Modul harus publik di sepanjang jalur dari akar crate dan diaktifkan oleh fitur yang Anda deklarasikan; blok `mod x { ... }` inline tidak dapat diimpor. Semua impor dari satu crate berbagi satu bridge, sehingga sebuah tipe adalah kelas JavaScript yang sama melalui modul mana pun Anda menjangkaunya.',
    'Through your own .rs file': 'Melalui file .rs Anda sendiri',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Crate yang dideklarasikan juga menjadi dependensi file `.rs` Anda di `src/native`. Tulis antarmuka Rust kecil di atasnya untuk menjangkau API yang tidak dapat tersedia di JavaScript apa adanya, seperti API generik. Lihat [Rust](/guide/rust/#local-rs).',
    'What binds': 'Apa yang tersedia di JavaScript',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind membaca kode sumber crate itu sendiri, dengan mengikuti pohon `mod`, ekspor ulang `pub use`, dan modul yang dideklarasikan di dalam makro, dengan fitur yang Anda aktifkan. Item di balik fitur yang dinonaktifkan tidak tersedia di JavaScript, dan item yang hanya dikompilasi oleh sebagian target (`target_arch`, `target_os`) dihilangkan di semua platform, sehingga satu bridge dapat dibangun di setiap platform.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Tipe dipetakan seperti di halaman [Rust](/guide/rust/#mapping). Crate dengan API generik, atau yang hanya mengekspor ulang crate lain, mungkin tidak memiliki apa pun yang dapat disediakan di JavaScript; dalam hal itu build memberi peringatan.',
    'Where it builds': 'Tempat crate dibangun',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Crate diunduh ke `~/.crossbind/cache/cargo`, yang digunakan bersama oleh semua proyek, dan dibangun untuk:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` dan `mt`.',
    'React Native on Android and iOS.': 'React Native di Android dan iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Addon Node.js untuk macOS, Linux (glibc dan musl), dan Windows.',
    'Versions and the lockfile': 'Versi dan lockfile',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Nilai tersebut menjadi baris crate di `Cargo.toml` yang dihasilkan, sehingga aturan Cargo berlaku: `'1'` menerima rilis 1.x apa pun, dan `features` serta `default-features` berfungsi di tabel inline.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'Build pertama menulis `crossbind.cargo.lock` di samping `crossbind.config.js`. File ini mengunci setiap crate yang ditautkan build, termasuk dependensinya: commit file tersebut. Build berikutnya mengikutinya; hapus file tersebut untuk menentukan ulang setiap versi.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Setiap impor `cargo:` mendapatkan tipe dari modul ambient, `declare module 'cargo:uuid'`, di bawah `.crossbind/rust-crates/types/`, yang disertakan oleh `@crossbind/typescript-config`. tsconfig yang mendefinisikan `include` sendiri menggantikan daftar tersebut alih-alih menambahkannya, jadi pertahankan folder tersebut di tsconfig Anda:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Untuk mode worker, atur `dts: 'promise'`; lihat [Runtime API](/reference/js/init-native/#types).",
    Limits: 'Batasan',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Tanpa build WASI: belum ada target Rust `wasm32-wasip3`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'Di React Native, Metro mengenali impor `cargo:<crate>/<module>` dengan memindai kode sumber Anda saat dimulai, sehingga jalur impor yang disusun saat runtime, atau yang ditulis dalam paket di luar aplikasi, gagal pada awalnya dan baru ditemukan saat Metro dimulai berikutnya.',
};
