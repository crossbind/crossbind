// The rust extension's page, its README (extensions/rust/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'Rust como o crossbind o expõe ao JavaScript: arquivos `.rs`, os crates que `@crossbind/extension-cargo` declara, imports `cargo:` e pacotes cargo.',
    npm: 'npm',
    Source: 'Código-fonte',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'O crossbind a tem como dependência: não há nada para instalar nem listar.',
    Use: 'Uso',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        '[O guia](/guide/rust/) tem as três formas de importar Rust, e a referência, [como o Rust simples é mapeado](/reference/bindings/rust/) e [as linhas de licença](/reference/extension-options/rust/#licenses).',
    Platforms: 'Plataformas',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Compilações web, Android e iOS, e addons de Node.js para Linux, macOS e Windows; `platforms: ['wasi']` ignora o Rust. Uma compilação em uma imagem da toolchain roda a imagem de ferramentas do Rust ao lado dela, e as compilações de iOS e macOS, como toda compilação com `RUNNER=local`, usam o Rust da sua máquina. [O guia](/guide/rust/#setup) diz o que isso exige.",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        'Só as próprias extensões do crossbind oferecem uma linguagem, então nenhuma extensão que o `crossbind.config.js` lista ocupa o lugar desta.',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        'Um arquivo `.rs` em `src/native` é exposto ao JavaScript como está. Os crates vêm de `cargo({ … })`:',
};
