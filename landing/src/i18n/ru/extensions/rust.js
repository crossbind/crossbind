// The rust extension's page, its README (extensions/rust/README.md), in Russian, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'Rust в том виде, в каком crossbind делает его доступным в JavaScript: файлы `.rs`, крейты, которые объявляет `@crossbind/extension-cargo`, импорты `cargo:` и пакеты cargo.',
    npm: 'npm',
    Source: 'Исходный код',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'Оно входит в зависимости crossbind: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        'Три способа импортировать Rust описаны в [руководстве](/guide/rust/), а в справочнике\u00a0— [во что отображается обычный Rust](/reference/bindings/rust/) и [строки лицензий](/reference/extension-options/rust/#licenses).',
    Platforms: 'Платформы',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Сборки для веба, Android и iOS и аддоны Node.js для Linux, macOS и Windows; `platforms: ['wasi']` пропускает Rust. Сборка в образе тулчейна запускает рядом образ инструментов Rust, а сборки для iOS и macOS, как и любая сборка с `RUNNER=local`, используют Rust на вашей машине. Что для этого нужно, сказано в [руководстве](/guide/rust/#setup).",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Язык дают только собственные расширения crossbind, поэтому ни одно расширение из `crossbind.config.js` не займёт место этого.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Файл `.rs` в `src/native` становится доступным в JavaScript как есть. Крейты берутся из `cargo({ … })`:',
};
