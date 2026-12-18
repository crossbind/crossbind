// The rust extension's page, its README (extensions/rust/README.md), in French, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'Rust tel que crossbind l’expose à JavaScript\u00a0: fichiers `.rs`, crates que déclare `@crossbind/extension-cargo`, imports `cargo:` et paquets cargo.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        '[Le guide](/guide/rust/) décrit les trois façons d’importer du Rust, et la référence, [ce à quoi correspond le Rust pur](/reference/bindings/rust/) et [les lignes de licence](/reference/extension-options/rust/#licenses).',
    Platforms: 'Plateformes',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Builds web, Android et iOS, et addons Node.js pour Linux, macOS et Windows\u202f; `platforms: ['wasi']` ignore Rust. Un build dans une image de toolchain lance à côté l’image d’outils de Rust, et les builds iOS et macOS, comme tout build sous `RUNNER=local`, utilisent le Rust de votre machine. [Le guide](/guide/rust/#setup) indique ce qu’il faut pour cela.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Seules les extensions propres à crossbind fournissent un langage\u00a0: aucune extension déclarée dans `crossbind.config.js` ne prend donc la place de celle-ci.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Un fichier `.rs` sous `src/native` est exposé à JavaScript tel quel. Les crates viennent de `cargo({ … })`\u00a0:',
};
