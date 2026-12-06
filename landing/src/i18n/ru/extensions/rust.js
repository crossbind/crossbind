// The rust extension's page, its README (extensions/rust/README.md), in Russian, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust в том виде, в каком crossbind делает его доступным в JavaScript: файлы `.rs`, крейты, которые объявляет [`@crossbind/extension-cargo`](../cargo/README.md), импорты `cargo:` и пакеты cargo.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        'Три способа импортировать Rust, во что отображается обычный Rust и строки лицензий описаны в [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models).',
    Platforms: 'Платформы',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Сборки для веба, Android и iOS и аддоны Node.js для Linux, macOS и Windows; `platform: 'wasi'` пропускает Rust. Сборка в образе тулчейна запускает рядом образ инструментов Rust, а сборки для iOS и macOS, как и любая сборка с `RUNNER=LOCAL`, используют Rust на вашей машине. Что для этого нужно, сказано в [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement).",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Язык дают только собственные расширения crossbind, поэтому ни одно расширение из `crossbind.config.js` не займёт место этого.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Файл `.rs` в `src/native` становится доступным в JavaScript как есть. Крейты берутся из `cargo({ … })`:',
};
