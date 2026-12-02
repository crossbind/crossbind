// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Spanish, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Importa un crate de Rust de crates.io en JavaScript con el esquema cargo:, sin escribir Rust.',
    "Declare a crate in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Declara un crate en `crossbind.config.js` e impórtalo con el prefijo `cargo:`. crossbind lee el código fuente del crate y genera el puente: no escribes Rust ni código de unión.',
    'What you need': 'Qué necesitas',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'Lo mismo que para [Rust](/guide/rust/#setup): con el ejecutor de Docker predeterminado, solo necesitas Rust en tu equipo para las compilaciones de iOS y macOS. La primera compilación de un crate necesita red para llegar a crates.io.',
    'Declare the crate': 'Declara el crate',
    'List crates under `packages.cargo` in `crossbind.config.js` (`packages` is top level, next to `dependencies`). The key is the crate name; the value is what would follow `<crate> =` in a `Cargo.toml`, as a string: a version requirement or an inline table.':
        'Enumera los crates en `packages.cargo` de `crossbind.config.js` (`packages` está en el nivel superior, junto a `dependencies`). La clave es el nombre del crate; el valor es lo que seguiría a `<crate> =` en un `Cargo.toml`, como string: un requisito de versión o una tabla en línea.',
    'Import it': 'Impórtalo',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `packages.cargo` does not declare fails the build.':
        'El prefijo distingue un crate de un paquete de npm con el mismo nombre, como hace `node:`. Un solo `initNative()` expone todos los módulos. Importar un crate que `packages.cargo` no declara hace fallar la compilación.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'En un navegador el módulo se ejecuta por defecto en un worker, así que cada llamada devuelve una promesa ([Navegador](/guide/browser/#runtime)). Node.js sin empaquetador resuelve las importaciones `cargo:` mediante los hooks que escribe `crossbind build -e node` ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Dos crates pueden exportar el mismo nombre, como `semver::Version` y `uuid::Version`. Importa cada uno desde su módulo `cargo:` y renómbralo con `as`; en el objeto del módulo con el que se resuelve `initNative()`, tienen nombres con prefijo.',
    'One module at a time': 'Un módulo a la vez',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Un crate que guarda su API en módulos se importa un módulo público a la vez, con `/` entre el crate y cada nivel de módulo. xxhash-rust no exporta nada desde su raíz:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'El módulo debe ser público en todo el camino desde la raíz del crate y estar habilitado por las features que declares; un bloque `mod x { ... }` en línea no se puede importar. Todas las importaciones de un crate comparten un puente, así que un tipo es la misma clase de JavaScript sea cual sea el módulo por el que llegues a él.',
    'Through your own .rs file': 'A través de tu propio archivo .rs',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Un crate declarado también es una dependencia de tus archivos `.rs` de `src/native`. Escribe una pequeña capa de Rust sobre él para llegar a una API que no se expone tal cual, como una genérica. Consulta [Rust](/guide/rust/#local-rs).',
    'What binds': 'Qué se expone',
    "crossbind reads the crate's own sources with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind lee el propio código fuente del crate con las features que habilitaste. Un elemento detrás de una feature desactivada no se expone, y uno que solo compilan algunos destinos (`target_arch`, `target_os`) se omite en todos, para que un mismo puente se compile en todas las plataformas.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Los tipos se corresponden como en la página de [Rust](/guide/rust/#mapping). Un crate cuya API es genérica, o que solo reexporta otros crates, puede no tener nada que exponer; entonces la compilación avisa.',
    'Where it builds': 'Dónde se compila',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Los crates se descargan en `~/.crossbind/cache/cargo`, que comparten todos los proyectos, y se compilan para:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` y `mt`.',
    'React Native on Android and iOS.': 'React Native en Android e iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Complementos de Node.js para macOS, Linux (glibc y musl) y Windows.',
    'Versions and the lockfile': 'Versiones y el lockfile',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "El valor se convierte en la línea del crate en un `Cargo.toml` generado, así que se aplican las reglas de Cargo: `'1'` acepta cualquier versión 1.x, y `features` y `default-features` funcionan en la tabla en línea.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'La primera compilación escribe `crossbind.cargo.lock` junto a `crossbind.config.js`. Fija todos los crates que enlaza la compilación, dependencias incluidas: inclúyelo en el repositorio. Las compilaciones siguientes lo respetan; elimínalo para resolver de nuevo todas las versiones.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Cada importación `cargo:` tiene tipos gracias a un módulo ambiental, `declare module 'cargo:uuid'`, en `.crossbind/rust-crates/types/`, que incluye `@crossbind/typescript-config`. Un tsconfig que define su propio `include` reemplaza esa lista en lugar de añadirle elementos, así que mantén la carpeta en el tuyo:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/guide/runtime-api/#types).":
        "Para el modo worker, define `dts: 'promise'`; consulta [Runtime API](/guide/runtime-api/#types).",
    Limits: 'Límites',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Sin compilaciones WASI: todavía no hay un destino `wasm32-wasip3` de Rust.',
    '`crossbind licenses` does not list the crates in `packages.cargo`.':
        '`crossbind licenses` no enumera los crates de `packages.cargo`.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time is not found.':
        'En React Native, Metro conoce las importaciones `cargo:<crate>/<module>` analizando tu código fuente al arrancar, así que no encuentra un especificador armado en tiempo de ejecución.',
};
