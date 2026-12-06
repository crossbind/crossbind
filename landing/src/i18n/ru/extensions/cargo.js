// The cargo extension's page, its README (extensions/cargo/README.md), in Russian, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'Крейты с crates.io, которые Rust-код проекта использует и импортирует с префиксом `cargo:`, например `cargo:uuid`.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'Эта команда устанавливает его менеджером пакетов проекта и добавляет в список в `crossbind.config.js`, где оно принимает крейты, которые использует проект:',
    Use: 'Использование',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "Крейт принимает версию текстом, как в Cargo.toml (`'0.10'`, а не `0.1`), или `{ version, features, defaultFeatures }`. Библиотека тоже может объявлять крейты: сборка берёт каждый крейт один раз, в версии, которую объявляет проект, а иначе в наибольшей, которой удовлетворяет caret, со всеми фичами, которые включает любое из объявлений. Три способа импортировать Rust и строки лицензий описаны в [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models).",
};
