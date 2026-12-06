// The cargo extension's page, its README (extensions/cargo/README.md), in French, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Des crates de crates.io, que le code Rust d’un projet utilise et importe avec le préfixe `cargo:`, comme `cargo:uuid`.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Cela l’installe avec le gestionnaire de paquets du projet et la liste dans `crossbind.config.js`, où elle reçoit les crates qu’utilise le projet\u00a0:',
    Use: 'Utilisation',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Une crate prend une version sous forme de texte, comme Cargo.toml (`'0.10'`, jamais `0.1`), ou `{ version, features, defaultFeatures }`. Une bibliothèque peut aussi déclarer des crates\u00a0: le build prend chaque crate une fois, à la version que déclare le projet, sinon à la plus haute que satisfait le caret, avec chaque feature que l’une d’elles active. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) donne les trois façons d’importer du Rust et les lignes de licence.",
};
