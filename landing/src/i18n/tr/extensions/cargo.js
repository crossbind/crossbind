// The cargo extension's page, its README (extensions/cargo/README.md), in Turkish, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        "crates.io'dan crate'ler; bir projenin Rust kodu bunları kullanır ve `cargo:uuid` gibi `cargo:` önekiyle içe aktarır.",
    npm: 'npm',
    Source: 'Kaynak',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        "Bu, onu projenin paket yöneticisiyle kurar ve projenin kullandığı crate'leri aldığı `crossbind.config.js` dosyasında listeler:",
    Use: 'Kullanım',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Bir crate, sürümü Cargo.toml'daki gibi metin olarak (`'0.10'`, asla `0.1` değil) ya da `{ version, features, defaultFeatures }` olarak alır. Bir kütüphane de crate bildirebilir: derleme her crate'i bir kez alır; projenin bildirdiği sürümde, o yoksa caret'in karşıladığı en yüksek sürümde, herhangi birinin açtığı her özellikle birlikte. Rust'ı içe aktarmanın üç yolu ve lisans satırları [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) içinde.",
};
