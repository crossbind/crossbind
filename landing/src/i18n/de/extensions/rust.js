// The rust extension's page, its README (extensions/rust/README.md), in German, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust, wie crossbind es in JavaScript verfügbar macht: `.rs`-Dateien, die Crates, die [`@crossbind/extension-cargo`](../cargo/README.md) deklariert, `cargo:`-Importe und cargo-Pakete.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) enthält die drei Wege, Rust zu importieren, worauf einfaches Rust abgebildet wird, und die Lizenzzeilen.',
    Platforms: 'Plattformen',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Web-, Android- und iOS-Builds sowie Node.js-Add-ons für Linux, macOS und Windows; `platform: 'wasi'` überspringt Rust. Ein Build in einem Toolchain-Image führt daneben das Tool-Image von Rust aus, und iOS- und macOS-Builds nutzen, wie jeder Build unter `RUNNER=LOCAL`, das Rust auf deinem Rechner. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) sagt, was dafür nötig ist.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Nur die eigenen Erweiterungen von crossbind liefern eine Sprache, daher nimmt keine Erweiterung, die `crossbind.config.js` auflistet, den Platz dieser ein.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Eine `.rs`-Datei unter `src/native` wird so, wie sie ist, in JavaScript verfügbar. Crates kommen aus `cargo({ … })`:',
};
