// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Italian, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Importa in JavaScript un crate Rust da crates.io con lo schema cargo:, senza scrivere Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Dichiara un crate in `cargo({ … })` in `crossbind.config.js` e importalo con il prefisso `cargo:`. crossbind legge i sorgenti del crate e genera il bridge: non scrivi né Rust né codice di collegamento.',
    'What you need': 'Cosa ti serve',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'Lo stesso che per [Rust](/guide/rust/#setup): con il runner Docker predefinito, Rust sulla tua macchina serve solo per le build iOS e macOS. La prima build di un crate richiede la rete per raggiungere crates.io.',
    'Declare the crate': 'Dichiarare il crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` installa cargo, che porta con sé Rust, e lo elenca. Dichiara i crate nella sua chiamata: la chiave è il nome del crate; il valore è un requisito di versione, come lo scrive un `Cargo.toml`, oppure `{ version, features, defaultFeatures }`.',
    'Import it': 'Importarlo',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'Il prefisso distingue un crate da un pacchetto npm con lo stesso nome, come fa `node:`. Un solo `initNative()` avvia tutti i moduli. Importare un crate che `cargo({ … })` non dichiara fa fallire la build.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'In un browser il modulo gira per impostazione predefinita in un worker, quindi ogni chiamata restituisce una Promise ([Browser](/guide/browser/#runtime)). Node.js senza un bundler risolve gli import `cargo:` tramite gli hook che scrive `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Due crate possono esportare lo stesso nome, come fanno `semver::Version` e `uuid::Version`. Importa ciascuno dal suo modulo `cargo:` e rinominalo con `as`; nell’oggetto modulo restituito da `initNative()` hanno nomi con prefisso.',
    'One module at a time': 'Un modulo alla volta',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Un crate che tiene la sua API nei moduli si importa un modulo pubblico alla volta, con `/` tra il crate e ogni livello di modulo. xxhash-rust non esporta nulla dalla sua radice:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'Il modulo deve essere pubblico lungo tutto il percorso dalla radice del crate e abilitato dalle feature che dichiari; un blocco inline `mod x { ... }` non può essere importato. Tutti gli import di un crate condividono un solo bridge, quindi un tipo è la stessa classe JavaScript da qualunque modulo tu lo raggiunga.',
    'Through your own .rs file': 'Tramite un tuo file .rs',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Un crate dichiarato è anche una dipendenza dei tuoi file `.rs` in `src/native`. Scrivi sopra di esso una piccola interfaccia Rust per raggiungere un’API che non si può esporre così com’è, come una generica. Vedi [Rust](/guide/rust/#local-rs).',
    'What binds': 'Cosa viene esposto',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind legge i sorgenti del crate stesso, seguendo i suoi alberi `mod`, le riesportazioni `pub use` e i moduli dichiarati dentro le macro, con le feature che hai abilitato. Un elemento dietro una feature disabilitata non viene esposto, e uno che solo alcuni target compilano (`target_arch`, `target_os`) viene escluso ovunque, così un solo bridge si compila su ogni piattaforma.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'I tipi si mappano come nella pagina [Rust](/guide/rust/#mapping). Un crate la cui API è generica, o che si limita a riesportare altri crate, potrebbe non avere nulla da esporre; in tal caso la build mostra un avviso.',
    'Where it builds': 'Dove si compila',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'I crate vengono scaricati in `~/.crossbind/cache/cargo`, una cartella condivisa da tutti i progetti, e compilati per:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` e `mt`.',
    'React Native on Android and iOS.': 'React Native su Android e iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Addon Node.js per macOS, Linux (glibc e musl) e Windows.',
    'Versions and the lockfile': 'Versioni e lockfile',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Il valore diventa la riga del crate in un `Cargo.toml` generato, quindi valgono le regole di Cargo: `'1'` accetta qualsiasi versione 1.x, e `features` e `default-features` funzionano nella tabella inline.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'La prima build scrive `crossbind.cargo.lock` accanto a `crossbind.config.js`. Fissa ogni crate che la build collega, dipendenze comprese: esegui il commit del file. Le build successive lo seguono; eliminalo per risolvere di nuovo ogni versione.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Ogni import `cargo:` è tipizzato da un modulo ambient, `declare module 'cargo:uuid'`, in `.crossbind/rust-crates/types/`, che `@crossbind/typescript-config` include. Un tsconfig che definisce un proprio `include` sostituisce quell’elenco invece di aggiungervi voci, quindi mantieni la cartella nel tuo:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Per la modalità worker, imposta `dts: 'promise'`; vedi [API runtime](/reference/js/init-native/#types).",
    Limits: 'Limiti',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Nessuna build WASI: non esiste ancora un target Rust `wasm32-wasip3`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'In React Native, Metro riconosce gli import `cargo:<crate>/<module>` analizzando i tuoi sorgenti all’avvio, quindi uno specificatore composto in fase di esecuzione, o scritto in un pacchetto esterno all’app, all’inizio non viene trovato e lo è dal successivo avvio di Metro.',
};
