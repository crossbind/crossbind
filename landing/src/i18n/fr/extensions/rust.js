// The rust extension's page, its README (extensions/rust/README.md), in French, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust tel que crossbind l’expose à JavaScript\u00a0: fichiers `.rs`, crates que déclare [`@crossbind/extension-cargo`](../cargo/README.md), imports `cargo:` et paquets cargo.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) décrit les trois façons d’importer du Rust, ce à quoi correspond le Rust pur et les lignes de licence.',
    Platforms: 'Plateformes',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Builds web, Android et iOS, et addons Node.js pour Linux, macOS et Windows\u202f; `platform: 'wasi'` ignore Rust. Un build dans une image de toolchain lance à côté l’image d’outils de Rust, et les builds iOS et macOS, comme tout build sous `RUNNER=LOCAL`, utilisent le Rust de votre machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) indique ce qu’il faut pour cela.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Seules les extensions propres à crossbind fournissent un langage\u00a0: aucune extension déclarée dans `crossbind.config.js` ne prend donc la place de celle-ci.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Un fichier `.rs` sous `src/native` est exposé à JavaScript tel quel. Les crates viennent de `cargo({ … })`\u00a0:',
};
