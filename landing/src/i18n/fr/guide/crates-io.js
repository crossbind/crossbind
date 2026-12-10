// The guide's "crates.io" page (src/guide/pages/crates-io.js) in French, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Importez une crate Rust de crates.io dans JavaScript avec le schéma cargo:, sans écrire de Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Déclarez une crate dans `cargo({ … })` dans `crossbind.config.js` et importez-la avec le préfixe `cargo:`. crossbind lit les sources de la crate et génère le bridge\u00a0: vous n’écrivez ni Rust ni code de liaison.',
    'What you need': 'Prérequis',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'Les mêmes que pour [Rust](/guide/rust/#setup)\u00a0: avec le runner Docker par défaut, Rust n’est nécessaire sur votre machine que pour les builds iOS et macOS. Le premier build d’une crate a besoin du réseau pour joindre crates.io.',
    'Declare the crate': 'Déclarer la crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` installe cargo, qui apporte Rust, et le liste. Déclarez les crates dans son appel\u00a0: la clé est le nom de la crate\u202f; la valeur est une exigence de version, telle qu’un `Cargo.toml` l’écrit, ou `{ version, features, defaultFeatures }`.',
    'Import it': 'Importer la crate',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'Le préfixe distingue une crate d’un paquet npm du même nom, comme le fait `node:`. Un seul `initNative()` expose tous les modules à JavaScript. Importer une crate que `cargo({ … })` ne déclare pas fait échouer le build.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'Dans un navigateur, le module s’exécute par défaut dans un worker\u00a0: chaque appel renvoie donc une promesse ([Navigateur](/guide/browser/#runtime)). Node.js sans bundler résout les imports `cargo:` grâce aux hooks qu’écrit `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Deux crates peuvent exporter le même nom, comme `semver::Version` et `uuid::Version`. Importez chacun depuis son module `cargo:` et renommez-le avec `as`\u202f; sur l’objet module avec lequel se résout `initNative()`, ils portent des noms préfixés.',
    'One module at a time': 'Un module à la fois',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Une crate qui range son API dans des modules s’importe un module public à la fois, avec `/` entre la crate et chaque niveau de module. xxhash-rust n’exporte rien depuis sa racine\u00a0:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'Le module doit être public sur tout le chemin depuis la racine de la crate et activé par les features que vous déclarez\u202f; un bloc `mod x { ... }` en ligne ne peut pas être importé. Tous les imports d’une même crate partagent un seul bridge\u00a0: un type est donc la même classe JavaScript, quel que soit le module par lequel vous y accédez.',
    'Through your own .rs file': 'Par votre propre fichier .rs',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Une crate déclarée est aussi une dépendance de vos fichiers `.rs` dans `src/native`. Écrivez par-dessus une petite surcouche Rust pour atteindre une API qui ne peut pas être exposée telle quelle, comme une API générique. Voir [Rust](/guide/rust/#local-rs).',
    'What binds': 'Ce qui est exposé',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind lit les sources de la crate elle-même, en suivant ses arbres `mod`, ses réexportations `pub use` et les modules déclarés dans des macros, avec les features que vous avez activées. Un élément derrière une feature désactivée n’est pas exposé, et un élément que seules certaines cibles compilent (`target_arch`, `target_os`) est omis partout, afin qu’un même bridge se compile sur toutes les plateformes.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Les types se convertissent comme sur la page [Rust](/guide/rust/#mapping). Une crate dont l’API est générique, ou qui ne fait que réexporter d’autres crates, peut n’avoir rien à exposer\u202f; le build émet alors un avertissement.',
    'Where it builds': 'Cibles de build',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Les crates se téléchargent dans `~/.crossbind/cache/cargo`, que partagent tous les projets, et se compilent pour\u00a0:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` et `mt`.',
    'React Native on Android and iOS.': 'React Native sur Android et iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Addons Node.js pour macOS, Linux (glibc et musl) et Windows.',
    'Versions and the lockfile': 'Versions et fichier de verrouillage',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "La valeur devient la ligne de la crate dans un `Cargo.toml` généré, si bien que les règles de Cargo s’appliquent\u00a0: `'1'` accepte toute version 1.x, et `features` et `default-features` fonctionnent dans la table en ligne.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'Le premier build écrit `crossbind.cargo.lock` à côté de `crossbind.config.js`. Ce fichier de verrouillage (lockfile) épingle chaque crate que lie le build, dépendances comprises\u00a0: commitez-le. Les builds suivants le respectent\u202f; supprimez-le pour résoudre à nouveau toutes les versions.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Chaque import `cargo:` est typé par un module ambiant, `declare module 'cargo:uuid'`, sous `.crossbind/rust-crates/types/`, qu’inclut `@crossbind/typescript-config`. Un tsconfig qui définit son propre `include` remplace cette liste au lieu de la compléter\u202f; gardez donc le dossier dans le vôtre\u00a0:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "En mode worker, définissez `dts: 'promise'`\u202f; voir [API d’exécution](/reference/js/init-native/#types).",
    Limits: 'Limites',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Pas de builds WASI\u00a0: il n’existe pas encore de cible Rust `wasm32-wasip3`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'Dans React Native, Metro découvre les imports `cargo:<crate>/<module>` en analysant vos sources à son démarrage\u00a0: un spécificateur de module assemblé à l’exécution, ou écrit dans un paquet extérieur à l’app, échoue donc d’abord et n’est trouvé qu’au démarrage suivant de Metro.',
};
