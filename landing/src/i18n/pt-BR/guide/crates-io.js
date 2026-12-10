// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Importe um crate do Rust do crates.io para o JavaScript com o esquema cargo:, sem escrever Rust.',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'Declare um crate em `cargo({ … })` em `crossbind.config.js` e importe-o com o prefixo `cargo:`. O crossbind lê os fontes do crate e gera a ponte: você não escreve nem Rust nem código de ligação.',
    'What you need': 'Do que você precisa',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        'O mesmo que para [Rust](/guide/rust/#setup): com o executor Docker padrão, você só precisa do Rust na sua máquina para compilações de iOS e macOS. A primeira compilação de um crate precisa de rede para acessar o crates.io.',
    'Declare the crate': 'Declare o crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` instala o cargo, que traz o Rust, e o lista. Declare crates na chamada dele: a chave é o nome do crate; o valor é um requisito de versão, como um `Cargo.toml` o escreve, ou `{ version, features, defaultFeatures }`.',
    'Import it': 'Importe o crate',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'O prefixo separa um crate de um pacote do npm com o mesmo nome, como `node:` faz. Um único `initNative()` expõe todos os módulos. Importar um crate que `cargo({ … })` não declara faz a compilação falhar.',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'No navegador, o módulo roda em um worker por padrão, então cada chamada retorna uma promise ([Navegador](/guide/browser/#runtime)). O Node.js sem bundler resolve as importações `cargo:` pelos hooks que o `crossbind build -e node` escreve ([Node.js](/guide/node/)).',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        'Dois crates podem exportar o mesmo nome, como `semver::Version` e `uuid::Version` fazem. Importe cada um do módulo `cargo:` dele e renomeie com `as`; no objeto do módulo para o qual `initNative()` resolve, eles têm nomes com prefixo.',
    'One module at a time': 'Um módulo por vez',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'Um crate que mantém a API em módulos é importado um módulo público por vez, com `/` entre o crate e cada nível de módulo. O xxhash-rust não exporta nada da raiz:',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'O módulo deve ser público em todo o caminho desde a raiz do crate e ativado pelas features que você declara; um bloco inline `mod x { ... }` não pode ser importado. Todas as importações de um crate compartilham uma ponte, então um tipo é a mesma classe JavaScript seja qual for o módulo pelo qual você o alcança.',
    'Through your own .rs file': 'Por meio do seu próprio arquivo .rs',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        'Um crate declarado também é uma dependência dos seus arquivos `.rs` em `src/native`. Escreva uma pequena superfície em Rust sobre ele para alcançar uma API que não pode ser exposta como está, como uma genérica. Veja [Rust](/guide/rust/#local-rs).',
    'What binds': 'O que é exposto',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'O crossbind lê o próprio código-fonte do crate, seguindo as árvores de `mod`, as reexportações `pub use` e os módulos declarados dentro de macros, com as features que você ativou. Um item por trás de uma feature desativada não é exposto, e um que só alguns alvos compilam (`target_arch`, `target_os`) fica de fora em todos, para que uma única ponte compile em todas as plataformas.',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        'Os tipos são mapeados como na página [Rust](/guide/rust/#mapping). Um crate cuja API é genérica, ou que só reexporta outros crates, pode não ter nada para expor; a compilação então avisa.',
    'Where it builds': 'Onde ele compila',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'Os crates são baixados em `~/.crossbind/cache/cargo`, que todos os projetos compartilham, e compilam para:',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly, wasm32, `st` e `mt`.',
    'React Native on Android and iOS.': 'React Native no Android e no iOS.',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'Addons de Node.js para macOS, Linux (glibc e musl) e Windows.',
    'Versions and the lockfile': 'Versões e o lockfile',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "O valor vira a linha do crate em um `Cargo.toml` gerado, então valem as regras do Cargo: `'1'` aceita qualquer versão 1.x, e `features` e `default-features` funcionam na tabela inline.",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        'A primeira compilação escreve o `crossbind.cargo.lock` ao lado do `crossbind.config.js`. Ele fixa todos os crates que a compilação vincula, dependências incluídas: inclua-o no repositório. As compilações seguintes o seguem; exclua-o para resolver todas as versões de novo.',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "Cada importação `cargo:` ganha tipos de um módulo ambiente, `declare module 'cargo:uuid'`, em `.crossbind/rust-crates/types/`, que o `@crossbind/typescript-config` inclui. Um tsconfig que define o próprio `include` substitui essa lista em vez de adicionar a ela, então mantenha a pasta no seu:",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "Para o modo worker, defina `dts: 'promise'`; veja [Runtime API](/reference/js/init-native/#types).",
    Limits: 'Limites',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'Sem compilações WASI: ainda não existe o alvo `wasm32-wasip3` do Rust.',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'No React Native, o Metro descobre as importações `cargo:<crate>/<module>` varrendo o seu código-fonte quando inicia, então um especificador de módulo montado em tempo de execução, ou escrito em um pacote fora do app, falha no início e é encontrado a partir do próximo início do Metro.',
};
