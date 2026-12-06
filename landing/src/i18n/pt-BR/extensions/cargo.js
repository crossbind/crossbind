// The cargo extension's page, its README (extensions/cargo/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Crates do crates.io, que o código Rust de um projeto usa e importa com o prefixo `cargo:`, como `cargo:uuid`.',
    npm: 'npm',
    Source: 'Código-fonte',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Isso a instala com o gerenciador de pacotes do projeto e a lista em `crossbind.config.js`, onde ela recebe os crates que o projeto usa:',
    Use: 'Uso',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Um crate aceita uma versão como texto, como o Cargo.toml faz (`'0.10'`, nunca `0.1`), ou `{ version, features, defaultFeatures }`. Uma biblioteca também pode declarar crates: a compilação pega cada crate uma vez, na versão que o projeto declara, senão na mais alta que o caret aceita, com cada feature que qualquer uma delas ativa. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) traz as três formas de importar Rust e as linhas de licença.",
};
