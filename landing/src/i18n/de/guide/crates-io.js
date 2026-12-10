// The guide's "crates.io" page (src/guide/pages/crates-io.js) in German, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Importiere ein Rust-Crate von crates.io mit dem Schema cargo: in JavaScript, ohne Rust zu schreiben.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Deklariere ein Crate in `cargo({ … })` in `crossbind.config.js` und importiere es mit dem Präfix `cargo:`. crossbind liest die Quellen des Crates und generiert die Bridge: Du schreibst weder Rust noch Glue-Code.',
    'What you need': 'Was du brauchst',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'Dasselbe wie für [Rust](/guide/rust/#setup): Mit dem standardmäßigen Docker-Runner brauchst du Rust auf deinem Rechner nur für Builds für iOS und macOS. Der erste Build eines Crates braucht das Netzwerk, um crates.io zu erreichen.',
    'Declare the crate': 'Das Crate deklarieren',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` installiert cargo, das Rust mitbringt, und listet es. Deklariere Crates in seinem Aufruf: Der Schlüssel ist der Name des Crates; der Wert ist eine Versionsanforderung, wie eine `Cargo.toml` sie schreibt, oder `{ version, features, defaultFeatures }`.',
    'Import it': 'Es importieren',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'Das Präfix hält ein Crate von einem gleichnamigen npm-Paket getrennt, wie es `node:` tut. Ein einziges `initNative()` macht jedes Modul verfügbar. Der Import eines Crates, das `cargo({ … })` nicht deklariert, lässt den Build fehlschlagen.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'Im Browser läuft das Modul standardmäßig in einem Worker, daher gibt jeder Aufruf ein Promise zurück ([Browser](/guide/browser/#runtime)). Node.js ohne Bundler löst `cargo:`-Importe über die Hooks auf, die `crossbind build -e node` schreibt ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Zwei Crates können denselben Namen exportieren, wie es `semver::Version` und `uuid::Version` tun. Importiere jeden aus seinem `cargo:`-Modul und benenne ihn mit `as` um; auf dem Modulobjekt, zu dem `initNative()` aufgelöst wird, haben sie Namen mit Präfix.',
    'One module at a time': 'Ein Modul nach dem anderen',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Ein Crate, das seine API in Modulen hält, wird ein öffentliches Modul nach dem anderen importiert, mit `/` zwischen dem Crate und jeder Modulebene. xxhash-rust exportiert nichts aus seiner Wurzel:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'Das Modul muss von der Wurzel des Crates an durchgehend öffentlich und durch die Features aktiviert sein, die du deklarierst; ein Inline-Block `mod x { ... }` kann nicht importiert werden. Alle Importe eines Crates teilen sich eine Bridge, daher ist ein Typ dieselbe JavaScript-Klasse, egal über welches Modul du ihn erreichst.',
    'Through your own .rs file': 'Über eine eigene .rs-Datei',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Ein deklariertes Crate ist auch eine Abhängigkeit deiner `.rs`-Dateien in `src/native`. Schreibe eine kleine Rust-Schnittstelle darüber, um eine API zu erreichen, die so, wie sie ist, nicht verfügbar wird, etwa eine generische. Siehe [Rust](/guide/rust/#local-rs).',
    'What binds': 'Was verfügbar wird',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind liest die eigenen Quellen des Crates und folgt dabei seinen `mod`-Bäumen, `pub use`-Re-Exporten und in Makros deklarierten Modulen, mit den Features, die du aktiviert hast. Ein Element hinter einem deaktivierten Feature wird nicht verfügbar, und eines, das nur manche Ziele kompilieren (`target_arch`, `target_os`), wird überall weggelassen, sodass eine Bridge auf jeder Plattform gebaut wird.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Typen werden wie auf der Seite [Rust](/guide/rust/#mapping) abgebildet. Ein Crate, dessen API generisch ist oder das nur andere Crates reexportiert, hat womöglich nichts, was verfügbar werden kann; der Build warnt dann.',
    'Where it builds': 'Wofür es gebaut wird',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Crates werden nach `~/.crossbind/cache/cargo` heruntergeladen, das sich alle Projekte teilen, und gebaut für:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` und `mt`.',
    'React Native on Android and iOS.': 'React Native auf Android und iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Node.js-Add-ons für macOS, Linux (glibc und musl) und Windows.',
    'Versions and the lockfile': 'Versionen und das Lockfile',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Der Wert wird zur Zeile des Crates in einer generierten `Cargo.toml`, daher gelten die Regeln von Cargo: `'1'` akzeptiert jede 1.x-Version, und `features` und `default-features` funktionieren in der Inline-Tabelle.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'Der erste Build schreibt `crossbind.cargo.lock` neben `crossbind.config.js`. Es legt jedes Crate fest, das der Build linkt, Abhängigkeiten eingeschlossen: Committe es. Spätere Builds folgen ihm; lösche es, um jede Version neu aufzulösen.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Jeder `cargo:`-Import wird durch ein Ambient-Modul typisiert, `declare module 'cargo:uuid'`, unter `.crossbind/rust-crates/types/`, das `@crossbind/typescript-config` einbindet. Eine tsconfig, die ihr eigenes `include` definiert, ersetzt diese Liste, statt sie zu ergänzen, daher behalte den Ordner in deiner:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Setze für den Worker-Modus `dts: 'promise'`; siehe [Runtime-API](/reference/js/init-native/#types).",
    Limits: 'Grenzen',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Keine WASI-Builds: Es gibt noch kein Rust-Ziel `wasm32-wasip3`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'In React Native lernt Metro `cargo:<crate>/<module>`-Importe, indem es beim Start deine Quellen durchsucht; ein Modulbezeichner, der zur Laufzeit zusammengesetzt wird oder in einem Paket außerhalb der App steht, schlägt daher zunächst fehl und wird ab dem nächsten Start von Metro gefunden.',
};
