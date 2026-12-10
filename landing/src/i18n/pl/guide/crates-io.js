// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Polish, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Importuj crate Rust z rejestru crates.io w kodzie JavaScript przez schemat cargo:, bez pisania kodu Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        "Zadeklaruj crate w `cargo({ … })` w pliku `crossbind.config.js` i importuj go z prefiksem `cargo:`. crossbind odczytuje źródła crate'a i generuje most: nie piszesz ani kodu Rust, ani kodu łączącego.",
    'What you need': 'Czego potrzebujesz',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        "Tego samego co dla języka [Rust](/guide/rust/#setup): z domyślnym runnerem Docker łańcucha narzędzi Rust na komputerze potrzebujesz tylko do kompilacji dla systemów iOS i macOS. Pierwsze budowanie crate'a wymaga dostępu do sieci, aby połączyć się z rejestrem crates.io.",
    'Declare the crate': "Deklarowanie crate'a",
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        "`crossbind add @crossbind/extension-cargo` instaluje cargo, które przynosi Rust, i wpisuje je na listę. Deklaruj crate'y w jego wywołaniu: kluczem jest nazwa crate'a; wartością jest wymaganie wersji, zapisane tak jak w `Cargo.toml`, albo `{ version, features, defaultFeatures }`.",
    'Import it': 'Importowanie',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        "Prefiks odróżnia crate od pakietu npm o tej samej nazwie, tak jak robi to `node:`. Jedno `initNative()` udostępnia wszystkie moduły. Import crate'a, którego nie deklaruje `cargo({ … })`, kończy budowanie błędem.",
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'W przeglądarce moduł domyślnie działa w workerze, więc każde wywołanie zwraca Promise ([Przeglądarka](/guide/browser/#runtime)). Node.js bez bundlera rozwiązuje importy `cargo:` przez hooki zapisywane przez `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        "Dwa crate'y mogą eksportować tę samą nazwę, jak `semver::Version` i `uuid::Version`. Zaimportuj każdą z jej modułu `cargo:` i zmień nazwę przez `as`; w obiekcie modułu zwracanym przez `initNative()` mają nazwy z prefiksem.",
    'One module at a time': 'Po jednym module',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        "Crate, który trzyma swoje API w modułach, importuje się po jednym module publicznym, z `/` między crate'em a każdym poziomem modułu. xxhash-rust nie eksportuje niczego ze swojego poziomu głównego:",
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        "Moduł musi być publiczny na całej drodze od poziomu głównego crate'a i włączony przez zadeklarowane flagi funkcji (features); bloku `mod x { ... }` zdefiniowanego w miejscu nie można zaimportować. Wszystkie importy jednego crate'a współdzielą jeden most, więc typ jest tą samą klasą JavaScript bez względu na to, przez który moduł do niego sięgasz.",
    'Through your own .rs file': 'Przez własny plik .rs',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Zadeklarowany crate jest też zależnością Twoich plików `.rs` w `src/native`. Napisz nad nim małą warstwę w języku Rust, aby sięgnąć do API, które nie jest udostępniane w obecnej postaci, na przykład generycznego. Zobacz [Rust](/guide/rust/#local-rs).',
    'What binds': 'Co jest udostępniane',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        "crossbind czyta własne źródła crate'a, podążając za jego drzewami `mod`, ponownymi eksportami `pub use` i modułami zadeklarowanymi wewnątrz makr, z włączonymi przez Ciebie flagami funkcji. Element za wyłączoną flagą nie jest udostępniany, a element kompilowany tylko dla niektórych celów (`target_arch`, `target_os`) jest pomijany wszędzie, aby jeden most budował się na każdej platformie.",
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        "Typy są mapowane tak jak na stronie [Rust](/guide/rust/#mapping). Crate, którego API jest generyczne albo który tylko ponownie eksportuje inne crate'y, może nie mieć nic do udostępnienia; budowanie wyświetla wtedy ostrzeżenie.",
    'Where it builds': 'Gdzie jest budowany',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        "Crate'y są pobierane do `~/.crossbind/cache/cargo`, wspólnego dla wszystkich projektów, i budowane dla:",
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` i `mt`.',
    'React Native on Android and iOS.': 'React Native w systemach Android i iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Addonów Node.js dla systemów macOS, Linux (glibc i musl) i Windows.',
    'Versions and the lockfile': 'Wersje i plik blokady wersji',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "Wartość staje się wierszem crate'a w wygenerowanym `Cargo.toml`, więc obowiązują zasady Cargo: `'1'` akceptuje każde wydanie 1.x, a `features` i `default-features` działają w tabeli wbudowanej.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'Pierwsze budowanie zapisuje `crossbind.cargo.lock` obok `crossbind.config.js`. Przypina on każdy crate linkowany przez budowanie, łącznie z zależnościami: zatwierdź go w repozytorium. Kolejne budowania się do niego stosują; usuń go, aby ponownie rozwiązać wszystkie wersje.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Każdy import `cargo:` jest typowany przez deklarację modułu ambient, `declare module 'cargo:uuid'`, w folderze `.crossbind/rust-crates/types/`, który obejmuje `@crossbind/typescript-config`. Plik tsconfig definiujący własne `include` zastępuje tę listę, zamiast do niej dodawać, więc zachowaj ten folder w swoim:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Dla trybu worker ustaw `dts: 'promise'`; zobacz [Runtime API](/reference/js/init-native/#types).",
    Limits: 'Ograniczenia',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Bez kompilacji WASI: nie ma jeszcze celu kompilacji Rust `wasm32-wasip3`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'We frameworku React Native Metro poznaje importy `cargo:<crate>/<module>`, skanując Twoje źródła przy starcie, więc ścieżka importu składana w czasie działania albo zapisana w pakiecie poza aplikacją najpierw kończy się błędem i zostaje znaleziona dopiero przy następnym uruchomieniu narzędzia Metro.',
};
