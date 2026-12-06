// The cargo extension's page, its README (extensions/cargo/README.md), in Spanish, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Crates de crates.io que el código Rust de un proyecto usa e importa con el prefijo `cargo:`, como `cargo:uuid`.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Eso la instala con el gestor de paquetes del proyecto y la incluye en `crossbind.config.js`, donde recibe los crates que usa el proyecto:',
    Use: 'Uso',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Un crate toma una versión como texto, como hace Cargo.toml (`'0.10'`, nunca `0.1`), o `{ version, features, defaultFeatures }`. Una biblioteca también puede declarar crates: la compilación toma cada crate una vez, en la versión que declara el proyecto, si no en la más alta que cumple el caret, con cada feature que active cualquiera de ellas. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) explica las tres formas de importar Rust y las filas de licencia.",
};
