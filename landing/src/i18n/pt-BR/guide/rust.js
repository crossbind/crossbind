// The guide's "Rust" page (src/guide/pages/rust.js) in Brazilian Portuguese, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'Escreva Rust ao lado do seu C++ e importe um arquivo .rs no JavaScript, do jeito que você importa um arquivo de cabeçalho.',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'O Rust é exposto do mesmo jeito que um arquivo de cabeçalho C++: `struct`s, blocos `impl` e `pub fn`s viram classes e funções, sem macros nem código de ligação para escrever. Escreva o arquivo ao lado do seu outro código-fonte nativo e importe-o.',
    Setup: 'Configuração',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        'Com o executor Docker padrão, as compilações para web, Android, Linux e Windows não precisam de Rust na sua máquina: o cargo roda na imagem da toolchain. As compilações de iOS e macOS rodam o cargo no seu Mac, como toda compilação faz com `RUNNER=LOCAL`, então essas precisam do `cargo` e dos alvos da plataforma. Código que não mudou não é recompilado.',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'A camada de binding é uma dependência de desenvolvimento. Os plugins do Vite, Rollup, Webpack e React Native já a trazem, então a maioria dos projetos já a tem:',
    'Two limits': 'Dois limites',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` pula o Rust: ainda não existe o alvo `wasm32-wasip3` do Rust. E, com `RUNNER=LOCAL`, o runtime wasm `mt` precisa de uma std compilada com atomics: com o `rustc` fixado, o crossbind baixa uma; com qualquer outro, ele recompila a std no nightly, o que precisa de `rustup toolchain install nightly --component rust-src` uma vez.",
    'Import a .rs file': 'Importe um arquivo .rs',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        'Escreva Rust ao lado do seu C++ em `src/native` e importe o arquivo como um arquivo de cabeçalho:',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'A ponte lê os itens públicos desse arquivo. Os crates que o arquivo usa vão em `packages.cargo` no `crossbind.config.js`, o mesmo mapa que permite importar um crate diretamente ([crates.io](/guide/crates-io/)):',
    'What plain Rust maps to': 'Para o que o Rust puro é mapeado',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + métodos `impl`',
    'class with methods (`Type::new` becomes the constructor)': 'classe com métodos (`Type::new` vira o construtor)',
    '`&str` / `&String` parameters, `String` returns': 'parâmetros `&str` / `&String`, retornos `String`',
    strings: 'strings',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`, nos dois sentidos',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': 'retornos `Result<T, E>`',
    'throws an `Error` on `Err`': 'lança um `Error` em `Err`',
    'free `pub fn`': '`pub fn` livre',
    'plain exported function': 'função exportada simples',
    '`&OtherClass` parameters': 'parâmetros `&OtherClass`',
    "pass the other class's instance": 'passe a instância da outra classe',
    'real JS values, deep-copied at the boundary': 'valores JS reais, copiados em profundidade na fronteira',
    'shared ownership across several JS handles': 'posse compartilhada entre vários handles JS',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': 'valores JS vivos por identidade, e callbacks para o JS',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'Slices, coleções, tipos do serde e streams de `std::io` estão na [tabela completa](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). Uma função que a ponte não consegue levar, como uma com mais de seis parâmetros (sete para `new`), fica de fora.',
    'JsValue and JsFunction need a synchronous runtime':
        'JsValue e JsFunction precisam de um ambiente de execução síncrono',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'Eles funcionam no React Native, em um addon de Node.js e no wasm `st` na thread da página (`useWorker: false` no navegador). Por trás de um worker, o padrão no navegador, use `serde_json::Value`: funções não conseguem atravessar e a identidade se perde.',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'Um panic chega ao JavaScript como um `Error` com a mensagem do panic. Trate-o como uma falha grave: no wasm, a instância fica inutilizável depois, então inicie um módulo novo. Uma compilação wasm que vincula Rust ganha uma pilha de 1 MiB em vez dos 64 KiB do Emscripten; para mais, defina `-sSTACK_SIZE` em `binary.emccFlags` de `targetSpecs`.',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Para distribuir Rust para outros projetos instalarem, publique o crate como um pacote: veja [Publicação de pacotes](/guide/publishing/#rust).',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        'Uma importação `.rs` ganha tipos como um arquivo de cabeçalho, por meio do `@crossbind/typescript-config`; configure-o como em [Runtime API](/guide/runtime-api/#types).',
};
