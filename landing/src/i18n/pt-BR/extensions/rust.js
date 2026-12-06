// The rust extension's page, its README (extensions/rust/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'Rust como o crossbind o expõe ao JavaScript: arquivos `.rs`, os crates que [`@crossbind/extension-cargo`](../cargo/README.md) declara, imports `cargo:` e pacotes cargo.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) tem as três formas de importar Rust, como o Rust simples é mapeado e as linhas de licença.',
    Platforms: 'Plataformas',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Compilações web, Android e iOS, e addons de Node.js para Linux, macOS e Windows; `platform: 'wasi'` ignora o Rust. Uma compilação em uma imagem da toolchain roda a imagem de ferramentas do Rust ao lado dela, e as compilações de iOS e macOS, como toda compilação com `RUNNER=LOCAL`, usam o Rust da sua máquina. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) diz o que isso exige.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Só as próprias extensões do crossbind oferecem uma linguagem, então nenhuma extensão que o `crossbind.config.js` lista ocupa o lugar desta.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Um arquivo `.rs` em `src/native` é exposto ao JavaScript como está. Os crates vêm de `cargo({ … })`:',
};
