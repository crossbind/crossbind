// The cargo extension's page, its README (extensions/cargo/README.md), in Polish, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        "Crate'y z crates.io, których kod Rust projektu używa i które importuje z prefiksem `cargo:`, na przykład `cargo:uuid`.",
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        "To polecenie instaluje je menedżerem pakietów projektu i wpisuje na listę w pliku `crossbind.config.js`, gdzie przyjmuje crate'y używane przez projekt:",
    Use: 'Użycie',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Crate przyjmuje wersję jako tekst, tak jak Cargo.toml (`'0.10'`, nigdy `0.1`), albo `{ version, features, defaultFeatures }`. Biblioteka też może deklarować crate'y: budowanie bierze każdy crate raz, w wersji zadeklarowanej przez projekt, a w przeciwnym razie w najwyższej, którą spełnia zakres caret, z każdą funkcją (feature) włączoną przez którąkolwiek z deklaracji. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) opisuje trzy sposoby importowania kodu Rust i wiersze licencji.",
};
