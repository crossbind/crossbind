// The rust extension's page, its README (extensions/rust/README.md), in Polish, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        "Rust w takiej postaci, w jakiej crossbind udostępnia go w kodzie JavaScript: pliki `.rs`, crate'y deklarowane przez `@crossbind/extension-cargo`, importy `cargo:` i pakiety cargo.",
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        '[Przewodnik](/guide/rust/) opisuje trzy sposoby importowania kodu Rust, a dokumentacja referencyjna – [to, na co mapowany jest zwykły kod Rust](/reference/bindings/rust/), oraz [wiersze licencji](/reference/extension-options/rust/#licenses).',
    Platforms: 'Platformy',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Kompilacje web, Android i iOS oraz addony Node.js dla systemów Linux, macOS i Windows; `platforms: ['wasi']` pomija kod Rust. Budowanie w obrazie łańcucha narzędzi uruchamia obok niego obraz narzędzi Rust, a kompilacje dla systemów iOS i macOS, jak każde budowanie z `RUNNER=local`, używają łańcucha narzędzi Rust z Twojego komputera. [Przewodnik](/guide/rust/#setup) opisuje, czego to wymaga.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Język mogą dostarczać tylko własne rozszerzenia crossbind, więc żadne rozszerzenie wymienione w `crossbind.config.js` nie zajmie miejsca tego rozszerzenia.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        "Plik `.rs` w katalogu `src/native` jest udostępniany w kodzie JavaScript bez zmian. Crate'y pochodzą z `cargo({ … })`:",
};
