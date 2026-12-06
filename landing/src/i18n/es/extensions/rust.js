// The rust extension's page, its README (extensions/rust/README.md), in Spanish, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust tal como crossbind lo expone a JavaScript: archivos `.rs`, los crates que declara [`@crossbind/extension-cargo`](../cargo/README.md), importaciones `cargo:` y paquetes cargo.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) explica las tres formas de importar Rust, a qué corresponde el Rust puro y las filas de licencias.',
    Platforms: 'Plataformas',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Compilaciones web, de Android y de iOS, y complementos de Node.js para Linux, macOS y Windows; `platform: 'wasi'` omite Rust. Una compilación en una imagen de la cadena de herramientas ejecuta junto a ella la imagen de herramientas de Rust, y las compilaciones de iOS y macOS, como todas las compilaciones con `RUNNER=LOCAL`, usan el Rust de tu equipo. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) indica lo que necesita.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Solo las extensiones propias de crossbind aportan un lenguaje, así que ninguna extensión que enumere `crossbind.config.js` ocupa el lugar de esta.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Un archivo `.rs` bajo `src/native` se expone a JavaScript tal cual. Los crates vienen de `cargo({ … })`:',
};
