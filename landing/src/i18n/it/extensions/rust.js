// The rust extension's page, its README (extensions/rust/README.md), in Italian, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust come crossbind lo espone a JavaScript: file `.rs`, i crate che [`@crossbind/extension-cargo`](../cargo/README.md) dichiara, import `cargo:` e pacchetti cargo.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) riporta i tre modi di importare Rust, a cosa corrisponde il semplice Rust e le righe delle licenze.',
    Platforms: 'Piattaforme',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Build web, Android e iOS, e addon Node.js per Linux, macOS e Windows; `platform: 'wasi'` salta Rust. Una build in un’immagine della toolchain esegue accanto a sé l’immagine degli strumenti di Rust, e le build iOS e macOS, come ogni build con `RUNNER=LOCAL`, usano il Rust della tua macchina. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) indica cosa serve.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Solo le estensioni di crossbind forniscono un linguaggio, quindi nessuna estensione elencata in `crossbind.config.js` prende il posto di questa.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Un file `.rs` sotto `src/native` viene esposto a JavaScript così com’è. I crate vengono da `cargo({ … })`:',
};
