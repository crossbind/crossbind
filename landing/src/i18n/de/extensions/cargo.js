// The cargo extension's page, its README (extensions/cargo/README.md), in German, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Crates von crates.io, die der Rust-Code eines Projekts nutzt und mit dem Präfix `cargo:` importiert, etwa `cargo:uuid`.',
    npm: 'npm',
    Source: 'Quelle',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Das installiert sie mit dem Paketmanager des Projekts und listet sie in `crossbind.config.js`, wo sie die Crates aufnimmt, die das Projekt nutzt:',
    Use: 'Verwendung',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Ein Crate nimmt eine Version als Text, wie Cargo.toml (`'0.10'`, nie `0.1`), oder `{ version, features, defaultFeatures }`. Auch eine Bibliothek kann Crates deklarieren: Der Build nimmt jedes Crate einmal, in der Version, die das Projekt deklariert, sonst in der höchsten, die Caret erfüllt, mit jedem Feature, das eine von ihnen einschaltet. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) zeigt die drei Wege, Rust zu importieren, und die Lizenzzeilen.",
};
