// The rust extension's page, its README (extensions/rust/README.md), in Indonesian, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'Rust sebagaimana crossbind menyediakannya di JavaScript: file `.rs`, crate yang dideklarasikan `@crossbind/extension-cargo`, impor `cargo:`, dan paket cargo.',
    npm: 'npm',
    Source: 'Kode sumber',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Ekstensi ini sudah menjadi dependensi crossbind: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        '[Panduan](/guide/rust/) berisi tiga cara mengimpor Rust, dan referensi berisi [padanan Rust biasa di JavaScript](/reference/bindings/rust/) serta [baris lisensi](/reference/extension-options/rust/#licenses).',
    Platforms: 'Platform',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Build web, Android, dan iOS, serta addon Node.js untuk Linux, macOS, dan Windows; `platforms: ['wasi']` melewati Rust. Build di dalam image toolchain menjalankan image alat Rust di sampingnya, dan build iOS serta macOS, seperti setiap build dengan `RUNNER=local`, menggunakan Rust di mesin Anda. [Panduan](/guide/rust/#setup) menjelaskan apa yang diperlukan untuk itu.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Hanya ekstensi milik crossbind sendiri yang menyediakan bahasa, sehingga tidak ada ekstensi yang dicantumkan di `crossbind.config.js` yang dapat menggantikan ekstensi ini.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'File `.rs` di bawah `src/native` tersedia di JavaScript apa adanya. Crate berasal dari `cargo({ … })`:',
};
