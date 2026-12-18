// The rust extension's page, its README (extensions/rust/README.md), in German, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'Rust, wie crossbind es in JavaScript verfügbar macht: `.rs`-Dateien, die Crates, die `@crossbind/extension-cargo` deklariert, `cargo:`-Importe und cargo-Pakete.',
    npm: 'npm',
    Source: 'Quelle',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind hat sie als Abhängigkeit: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        '[Der Leitfaden](/guide/rust/) enthält die drei Wege, Rust zu importieren, und die Referenz, [worauf reines Rust abgebildet wird](/reference/bindings/rust/), und [die Lizenzzeilen](/reference/extension-options/rust/#licenses).',
    Platforms: 'Plattformen',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Web-, Android- und iOS-Builds sowie Node.js-Add-ons für Linux, macOS und Windows; `platforms: ['wasi']` überspringt Rust. Ein Build in einem Toolchain-Image führt daneben das Tool-Image von Rust aus, und iOS- und macOS-Builds nutzen, wie jeder Build unter `RUNNER=local`, das Rust auf deinem Rechner. [Der Leitfaden](/guide/rust/#setup) sagt, was dafür nötig ist.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Nur die eigenen Erweiterungen von crossbind liefern eine Sprache, daher nimmt keine Erweiterung, die `crossbind.config.js` auflistet, den Platz dieser ein.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Eine `.rs`-Datei unter `src/native` wird so, wie sie ist, in JavaScript verfügbar. Crates kommen aus `cargo({ … })`:',
};
