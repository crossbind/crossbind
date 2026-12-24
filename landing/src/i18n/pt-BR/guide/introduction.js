// The guide's "Introduction" page (src/guide/pages/introduction.js) in Brazilian Portuguese, keyed by its English.
export default {
    Introduction: 'Introdução',
    'What crossbind does, what one import buys you, and where the output runs.':
        'O que o crossbind faz, o que você ganha com uma importação e onde o resultado roda.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'O crossbind compila C++ e Rust para WebAssembly, addons de Node-API e bibliotecas nativas de iOS e Android, e os entrega ao JavaScript como um módulo comum. Você importa um arquivo de cabeçalho; os bindings são gerados a partir dele. O mesmo código-fonte também é compilado em apps construídos em torno de uma página sua e em executáveis que não precisam de JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Sem código de ligação, sem um segundo sistema de compilação. Tudo o que o arquivo de cabeçalho declara (funções, classes, herança, sobrecargas, vetores, mapas, enums) aparece no JavaScript com os mesmos nomes.',
    'One import, no glue': 'Uma importação, sem código de ligação',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Coloque o seu C++ em `src/native` e importe o arquivo de cabeçalho no JavaScript. Chame `initNative()` uma vez; quando a promise dela resolver, tudo o que o arquivo de cabeçalho declara pode ser chamado. No navegador, o módulo roda em um Web Worker por padrão, então as chamadas retornam promises.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'O Rust funciona do mesmo jeito: importe um arquivo `.rs` do app, ou um crate do crates.io com `cargo:`. Veja [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Bibliotecas que você não precisa compilar',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 bibliotecas C e C++ vêm pré-compiladas como `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ e mais, compiladas a partir das fontes upstream em versões fixadas. Instale a variante da sua plataforma e importe o arquivo de cabeçalho dela; só o seu próprio código, os bindings e a vinculação final são compilados.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Um único `initNative()` cobre todos os arquivos de cabeçalho que você importa. Mais em [Bibliotecas pré-compiladas](/guide/prebuilt-libraries/); todas as bibliotecas estão listadas em [Bibliotecas](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'A mesma importação alcança dois registros: um crate do Rust do [crates.io](/guide/crates-io/) com `cargo:`, e um pacote C ou C++ do [ConanCenter](/guide/conan/) com `conan:`.',
    'Where the output runs': 'Onde o resultado roda',
    'What is produced': 'O que é produzido',
    '[Browser](/guide/browser/)': '[Navegador](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly e um carregador JavaScript, por meio do seu bundler',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly, ou um addon nativo de Node-API',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly para Cloudflare Workers, ou um componente `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'O addon de Node-API, carregado no processo principal',
    '[Apps](/guide/apps/)': '[Apps](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Um app para macOS, Linux, Windows, iOS ou Android em torno da sua página',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Código nativo de iOS e Android via JSI, sem wasm',
    '[Executables](/guide/executables/)': '[Executáveis](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Programas nativos para macOS, Linux e Windows, ou um comando WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'O seu JavaScript continua o mesmo em todas essas plataformas; só o alvo da compilação muda. Executáveis e componentes `wasi:http` rodam sem um host JavaScript.',
    'What ends up in your bundle': 'O que vai parar no seu bundle',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Só o código que os arquivos de cabeçalho importados alcançam é vinculado: duas funções de uma biblioteca grande custam essas funções, não a biblioteca inteira. O Android é a exceção: as compilações dele vinculam bibliotecas estáticas inteiras.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'O que você pode ajustar: [Desempenho e tamanho](/guide/performance/).',
    'Two ways to use it': 'Duas formas de usar',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Escreva C++ ou Rust por conta própria.** O seu próprio código-fonte em `src/native`, importado pelo arquivo de cabeçalho. Melhor quando o trabalho pertence ao lado nativo: um pipeline inteiro em uma chamada.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Chame uma biblioteca pré-compilada a partir do JavaScript.** Importe o arquivo de cabeçalho do pacote e chame. O começo mais rápido.',
    'Both use the same `initNative()` and mix freely in one project.':
        'As duas usam o mesmo `initNative()` e se misturam livremente em um projeto.',
    'Build time and run time': 'Tempo de compilação e tempo de execução',
    'Two files and one call set crossbind up, each read at its own time:':
        'Dois arquivos e uma chamada configuram o crossbind, cada um lido no seu próprio momento:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, lido quando você compila, pelo `crossbind build` e pelo plugin do seu bundler: o que compilar, para quais plataformas, com quais extensões. Todo projeto tem um: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, chamado quando o seu app roda: o worker, os arquivos e o ambiente com que o módulo começa. Todo app o chama: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, lida na compilação, só em um pacote que encapsula uma biblioteca C ou C++: [Receitas de bibliotecas](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Uma opção vai onde ela é lida: `useWorker: true` no `crossbind.config.js` não faz nada, já que é uma opção de `initNative()`. E `useWorker` e `threading: 'mt'` são escolhas separadas: um worker sem threads, ou threads sem um worker.",
    'Why crossbind': 'Por que o crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Por baixo da importação do arquivo de cabeçalho, o crossbind distribui bibliotecas nativas para ambientes de execução JavaScript: pacotes versionados, binários por alvo, as dependências deles, receitas de compilação e adaptadores de tempo de execução.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Distribuição ciente do alvo.** Uma família de pacotes traz variantes WebAssembly, iOS, Android, desktop e WASI, e cada compilação pega só a do seu alvo.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Resolução de dependências nativas.** Os pacotes declaram suas dependências nativas, para que sejam compilados e vinculados na ordem certa.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Um contrato de pacote reproduzível.** As receitas das bibliotecas fixam versões upstream, hashes do código-fonte e licenças.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Nenhum código de binding escrito à mão.** Funções, classes, enums, contêineres e tipos da biblioteca padrão são expostos a partir do arquivo de cabeçalho que você já tem.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ e Rust.** Importe o seu próprio código-fonte, um crate `cargo:` ou um pacote nativo do mesmo jeito.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Integrações e bibliotecas próprias.** Os plugins de bundlers recompilam só o que mudou, e as bibliotecas pré-compiladas trazem GDAL, SQLite, OpenSSL, GEOS, PROJ e mais.',
    'When you may not need it': 'Quando talvez você não precise dele',
    'A narrower problem may have a simpler answer:': 'Um problema mais restrito pode ter uma resposta mais simples:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Um projeto Node.js cujos pacotes de Node-API já fazem o que ele precisa pode mantê-los: uma biblioteca do crossbind não é, por si só, motivo para substituí-los.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Um app Electron pode continuar no Electron e usar o C++ dele pelo crossbind como um addon de Node-API no processo principal ([Electron](/guide/electron/)). Um app do crossbind roda a página na webview do sistema, sem Node.js.',
    'A small C module for the browser alone may need only Emscripten.':
        'Um pequeno módulo C só para o navegador pode precisar apenas do Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Um serviço que o seu app chama pode ser mais simples do que distribuir uma biblioteca nativa grande para cada cliente.',
    'Limits worth knowing': 'Limites que vale a pena conhecer',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'O OPFS no navegador precisa de `useWorker: true`: os navegadores só oferecem acesso síncrono a arquivos em workers.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Compilações multithread para navegador (`runtime: 'mt'`) precisam dos cabeçalhos COOP/COEP em produção. O pool de threads tem dois workers por padrão; o tamanho dele é configurável.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Ambientes de execução edge como o Cloudflare Workers rodam em uma só thread, com um sistema de arquivos em memória: sem workers, sem OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'As compilações para Android vinculam bibliotecas estáticas inteiras: o código não usado não é descartado ali.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'As compilações para iOS e macOS precisam do Xcode em um Mac, e o iOS também do CocoaPods. O Rust para essas plataformas precisa de um cargo local. Comandos WASI precisam do wasmtime no PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'O crossbind não oferece garantia geral de desempenho: a velocidade depende da carga de trabalho, do ambiente de execução e dos dados que atravessam a fronteira nativa, e um loop escrito à mão em JavaScript com JIT pode igualar o mesmo algoritmo em Wasm. As [comparações publicadas](/compare/) trazem o método e os resultados brutos.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'O crossbind 2.0 está em beta: as versões prévias não têm garantia de compatibilidade até a primeira versão estável.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Todas as opções e valores padrão estão em [Configuração](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) e [CLI](/reference/cli/).',
    'Where to next': 'Próximos passos',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Início rápido](/guide/quick-start/): de uma pasta vazia a um app rodando.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Tutorial](/tutorial/): passos curtos que rodam no seu navegador, sem nada para instalar.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): as regras que os seus arquivos de cabeçalho seguem e a tabela de tipos.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Solução de problemas](/guide/troubleshooting/): os erros mais comuns e as correções.',
    Guide: 'Guia',
    Platform: 'Plataforma',
};
