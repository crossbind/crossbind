// The guide's "Rust" page (src/guide/pages/rust.js) in French, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Écrivez du Rust à côté de votre C++ et importez un fichier .rs depuis JavaScript, comme vous importez un fichier d’en-tête.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Le code Rust est exposé à JavaScript comme un fichier d’en-tête C++\u00a0: les `struct`, les blocs `impl` et les `pub fn` deviennent des classes et des fonctions, sans macros ni code de liaison à écrire. Écrivez le fichier à côté de vos autres sources natives et importez-le.',
    Setup: 'Mise en place',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Avec le runner Docker par défaut, les builds pour le Web, Android, Linux et Windows ne demandent pas d’installer Rust sur votre machine\u00a0: cargo s’exécute dans l’image de la toolchain. Les builds iOS et macOS exécutent cargo sur votre Mac, comme tout build sous `RUNNER=LOCAL`\u00a0: il leur faut donc `cargo` et les cibles de la plateforme. Le code inchangé n’est pas recompilé.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'La couche de binding tient en une seule dépendance de développement. Les plugins Vite, Rollup, Webpack et React Native l’apportent déjà, si bien que la plupart des projets en disposent\u00a0:',
    'Two limits': 'Deux limites',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` ignore Rust\u00a0: il n’existe pas encore de cible Rust `wasm32-wasip3`. Et sous `RUNNER=LOCAL`, le runtime wasm `mt` a besoin d’une std compilée avec les opérations atomiques\u00a0: avec le `rustc` épinglé, crossbind en télécharge une\u202f; avec tout autre, il recompile std avec nightly, ce qui demande d’exécuter une fois `rustup toolchain install nightly --component rust-src`.",
    'Import a .rs file': 'Importer un fichier .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Écrivez du Rust à côté de votre C++ dans `src/native` et importez le fichier comme un fichier d’en-tête\u00a0:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'Le bridge lit les éléments publics de ce fichier. Les crates qu’utilise le fichier vont dans `packages.cargo` de `crossbind.config.js`, le même objet qui vous permet d’importer directement une crate ([crates.io](/guide/crates-io/))\u00a0:',
    'What plain Rust maps to': 'Ce que devient le Rust pur',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + méthodes `impl`',
    'class with methods (`Type::new` becomes the constructor)':
        'classe avec ses méthodes (`Type::new` devient le constructeur)',
    '`&str` / `&String` parameters, `String` returns': 'paramètres `&str` / `&String`, valeurs de retour `String`',
    strings: 'chaînes',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'Number / booléen',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, dans les deux sens',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'valeurs de retour `Result<T, E>`',
    'throws an `Error` on `Err`': 'lève une exception `Error` si le résultat est `Err`',
    'free `pub fn`': '`pub fn` libre',
    'plain exported function': 'fonction exportée ordinaire',
    '`&OtherClass` parameters': 'paramètres `&OtherClass`',
    "pass the other class's instance": 'passer l’instance de l’autre classe',
    'real JS values, deep-copied at the boundary': 'vraies valeurs JS, copiées en profondeur à la frontière',
    'shared ownership across several JS handles': 'propriété partagée entre plusieurs handles JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS':
        'valeurs JS vivantes, avec leur identité, et fonctions de rappel vers JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Les slices, les collections, les types serde et les flux `std::io` figurent dans le [tableau complet](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Une fonction que le bridge ne peut pas transporter, par exemple une fonction de plus de six paramètres (sept pour `new`), est laissée de côté.',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue et JsFunction exigent un environnement synchrone',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Ils fonctionnent sur React Native, dans un addon Node.js et en wasm `st` sur le thread de la page (`useWorker: false` dans un navigateur). Derrière un worker, le choix par défaut du navigateur, utilisez `serde_json::Value`\u00a0: les fonctions ne peuvent pas passer et l’identité est perdue.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Une panique arrive en JavaScript sous forme d’objet `Error` portant le message de la panique. Traitez-la comme un plantage\u00a0: en wasm, l’instance est ensuite inutilisable, alors démarrez un nouveau module. Un build wasm qui lie du Rust reçoit une pile de 1\u00a0MiB au lieu des 64\u00a0KiB d’Emscripten\u202f; pour davantage, définissez `-sSTACK_SIZE` dans `binary.emccFlags` de `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Pour fournir du Rust que d’autres projets installeront, publiez la crate sous forme de paquet\u00a0: voir [Publication de paquets](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Un import `.rs` est typé comme un fichier d’en-tête, via `@crossbind/typescript-config`\u202f; configurez-le comme indiqué dans [API d’exécution](/guide/runtime-api/#types).',
};
