// The cargo extension's page, its README (extensions/cargo/README.md), in Italian, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Crate da crates.io, che il codice Rust di un progetto usa e importa con il prefisso `cargo:`, come `cargo:uuid`.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Questo la installa con il gestore di pacchetti del progetto e la elenca in `crossbind.config.js`, dove riceve i crate che il progetto usa:',
    Use: 'Utilizzo',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Un crate accetta una versione come testo, come fa Cargo.toml (`'0.10'`, mai `0.1`), oppure `{ version, features, defaultFeatures }`. Anche una libreria può dichiarare crate: la build prende ogni crate una volta, alla versione che dichiara il progetto, altrimenti alla più alta che il caret soddisfa, con ogni feature che una qualsiasi di esse attiva. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) riporta i tre modi di importare Rust e le righe di licenza.",
};
