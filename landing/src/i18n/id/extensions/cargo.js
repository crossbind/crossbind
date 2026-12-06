// The cargo extension's page, its README (extensions/cargo/README.md), in Indonesian, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Crate dari crates.io, yang digunakan kode Rust sebuah proyek dan diimpor dengan awalan `cargo:`, seperti `cargo:uuid`.',
    npm: 'npm',
    Source: 'Kode sumber',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Perintah itu menginstalnya dengan pengelola paket proyek dan mencantumkannya di `crossbind.config.js`, tempat ekstensi ini menerima crate yang digunakan proyek:',
    Use: 'Penggunaan',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Sebuah crate menerima versi sebagai teks, seperti di Cargo.toml (`'0.10'`, bukan `0.1`), atau `{ version, features, defaultFeatures }`. Pustaka juga dapat mendeklarasikan crate: build mengambil setiap crate sekali, pada versi yang dideklarasikan proyek, jika tidak ada pada versi tertinggi yang dipenuhi caret, dengan setiap feature yang diaktifkan salah satunya. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) berisi tiga cara mengimpor Rust dan baris lisensinya.",
};
