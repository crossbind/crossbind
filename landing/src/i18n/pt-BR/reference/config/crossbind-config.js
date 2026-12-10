// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Brazilian Portuguese, keyed by its English.
export default {
    Configuration: 'Configuração',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Tudo o que o crossbind.config.js pode declarar e como os caminhos dele são resolvidos.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        'O `crossbind.config.js` fica na raiz do seu projeto e configura a compilação. As opções de tempo de execução vão para `initNative(opts)`. A maioria dos projetos só precisa das linhas abaixo.',
    'The minimum': 'O mínimo',
    'Always set paths.config': 'Sempre defina paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Os caminhos relativos são resolvidos a partir deste arquivo. Sem ele, uma compilação iniciada em outra pasta procura o seu código-fonte no lugar errado.',
    'Identity and extensions': 'Identidade e extensões',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Dá nome à saída, `lib<name>.a` e `<name>.xcframework`, e às pastas do navegador `/opfs/<name>/` e `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'o nome do seu pacote, senão `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'Bibliotecas, fontes de pacotes, linguagens e as extensões de um app, cada uma o `crossbind.extension.js` do seu pacote chamado com as opções dela, que `crossbind add` instala e lista. As bibliotecas próprias de uma biblioteca vêm junto, e uma multithread torna sua compilação `mt` ([Threads e workers](/guide/threads/#mt)). `cpp({ … })` expõe ao JavaScript seus próprios arquivos de cabeçalho C e C++ ([abaixo](#cpp)), `cargo({ … })` contém os crates que `cargo:` importa e `conan({ … })`, os pacotes que `conan:` importa: veja [Rust](/guide/rust/) e [Conan](/guide/conan/). Uma extensão também pode ser escrita na própria configuração, como um objeto no formato que o `crossbind.extension.js` de um pacote dá ([Descritor e papéis](/reference/extension-api/descriptor/)).',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'As bibliotecas e as extensões que o projeto deixa de fora, pelo nome: uma biblioteca que o grafo dele vincularia, uma extensão que o grafo traz, ou uma das próprias extensões do crossbind que um app tem, como `menu`, com o que a página chama dela, os comandos, as lojas e os instaladores dela. Uma opção do app que uma delas lê interrompe a compilação. Lido só no projeto que está sendo compilado.',
    none: 'nenhum',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "As bibliotecas que o projeto compila a partir do código-fonte de um jeito diferente do que as receitas delas dizem, pelo nome, com as chaves da receita, como `zlib: { rebuild: true }` ou `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: veja [Recompilando a partir do código-fonte](/guide/prebuilt-libraries/#rebuild) e [Personalizando uma compilação](/guide/customizing-a-build/). Uma feature de uma biblioteca que quem a criou deixou de fora também vai aqui, como `gdal: { features: { gpsbabel: { getBuildParams } } }`, que o projeto ativa na chamada da gdal. Lido só no projeto que está sendo compilado: na própria compilação de uma biblioteca, uma entrada que muda uma dependência é relatada e interrompe a compilação que o npm roda antes de publicar.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` instala uma extensão e a lista em `extensions`; para uma biblioteca, também instala os pacotes de plataforma dos alvos do projeto. As extensões que uma extensão traz vêm junto, em um único grafo a partir desta lista, cujas regras estão em [O grafo](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "As features de uma biblioteca são as partes opcionais dela: uma lista as ativa, como `gdal({ features: ['jpeg2000'] })`, e `{ curl: false }` desativa uma. Uma biblioteca pré-compilada a que falta o que o grafo pede é compilada a partir do código-fonte uma vez, com o que cada declarante pediu.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Uma fonte de pacotes recebe os pacotes dela como parâmetros da chamada: `conan`, uma versão, um intervalo do Conan como `'[>=1.3 <2]'` ou `{ version, options }`, e `cargo`, uma versão ou `{ version, features, defaultFeatures }`, trazendo `rust` junto. Uma biblioteca ou uma extensão declara os próprios pacotes do mesmo jeito, cada fonte mescla o que recebe, e o projeto decide onde duas divergem. Uma importação `conan:` ou `cargo:` não declarada interrompe a compilação. As opções delas: [conan()](/reference/extension-options/conan/) e [rust() e cargo()](/reference/extension-options/rust/).",
    Paths: 'Caminhos',
    'Always `import.meta.url`.': 'Sempre `import.meta.url`.',
    'The project root.': 'A raiz do projeto.',
    'the folder of `config`, else the current folder': 'a pasta de `config`, senão a pasta atual',
    'A root above the project, for a monorepo (see below).':
        'Uma raiz acima do projeto, para um monorepo (veja abaixo).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'As raízes do código-fonte C++, **um array**. A ordem delas define a precedência dos includes. `cpp()` encontra arquivos de cabeçalho e módulos SWIG aqui, a menos que os `paths` dele digam outra coisa.',
    'The build cache.': 'O cache de compilação.',
    'The staging folder.': 'A pasta de preparação.',
    'Where the built files go.': 'Para onde vão os arquivos compilados.',
    'the same as `build`': 'o mesmo que `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'O caminho do `CMakeLists.txt`. Defina-o só quando a sua estrutura for diferente.',
    'They resolve in this order:': 'Eles são resolvidos nesta ordem:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Com `paths.config`, `paths.project` tem como padrão a pasta dele.',
    'A `paths.project` given resolves to an absolute path.':
        'Um `paths.project` informado é resolvido para um caminho absoluto.',
    'With neither, the project is the current folder.': 'Sem nenhum dos dois, o projeto é a pasta atual.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Todos os outros caminhos, `base`, `cache`, `build`, `output`, `native` e `cmake`, são então resolvidos em relação a `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'O Docker não enxerga nada acima da pasta do projeto. Em um monorepo, aponte `base` para a raiz do repositório:',
    'C and C++ headers': 'Arquivos de cabeçalho C e C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Seus próprios arquivos de cabeçalho são expostos ao JavaScript por `cpp`, de `@crossbind/extension-cpp`, que `crossbind add @crossbind/extension-cpp` instala e lista. Uma biblioteca que inclui arquivos de cabeçalho o traz junto, então um projeto que só importa os arquivos de cabeçalho das suas bibliotecas não lista mais nada. As configurações dele são as opções da sua chamada:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) lista todas as opções, com o padrão de cada uma.',
    Target: 'Alvo',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` limita o que é compilado. A maioria dos projetos define só `runtime`: `'st'` (o padrão) ou `'mt'`. `mt` exige mais do servidor; veja [Threads e workers](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, de uma só thread, ou `'mt'`, wasm multithread, que precisa de `SharedArrayBuffer` e, portanto, de cabeçalhos COOP/COEP em produção no navegador ([Threads e workers](/guide/threads/)). Uma biblioteca de `extensions` que é `'mt'` o torna `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "O binário que uma compilação cria: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` ou `'app'`. Normalmente não definido: os plugins de bundler escolhem o próprio, e na linha de comando `-e` escolhe um ou mais e prevalece sobre isto. Sem nenhum dos dois, `crossbind build` cria só as bibliotecas estáticas em `<paths.output>/prebuilt/<target>/`. `'node'` é um módulo wasm com `-p wasm` e um addon de Node-API com `-p darwin`, `linux`, `linuxmusl` ou `win32`, e `'native'`, um executável nesses quatro. Com `-p wasi`, `'wasi'` é um comando e `'http'`, um componente de serviço wasi:http ([Executáveis e WASI](/guide/executables/)). `'app'` é o host de um app com `-p darwin` ou `linux`, um projeto Xcode com `-p ios` e um projeto Gradle com `-p android`; definido aqui, ele também faz da compilação do plugin do Vite a do app ([Apps](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Configurações só para alguns alvos. Uma entrada se aplica quando todos os campos que ela define (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) correspondem ao alvo.',
    'An entry applies where each of these it sets matches:':
        'Uma entrada se aplica onde cada um destes que ela define corresponde:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` ou `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` ou `'x64'`",
    "`'st'` or `'mt'`": "`'st'` ou `'mt'`",
    "`'release'` or `'debug'`": "`'release'` ou `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` ou `'edge'`",
    'And its `specs`:': 'E os `specs` dela:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flags do compilador para o código-fonte que o próprio crossbind compila ([Pontos de substituição](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Flags `-s` e `-O` para o emcc, só no wasm. Elas vêm depois do `-O3` padrão, então `-Oz` ou `-Os` prevalece.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flags adicionadas à vinculação de um comando wasi, só na plataforma `'wasi'` ([Executáveis e WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "As bibliotecas do sistema de que a vinculação nativa de um addon, de um executável ou de um app precisa, em todas as plataformas exceto `'wasm'` e `'wasi'`. As flags das dependências se somam.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Variáveis de ambiente do módulo em execução. Um valor pode ser uma função de `(state, target)`, e o valor do app prevalece sobre o de uma dependência.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Arquivos de dados incluídos no pré-carregamento `.data`, como `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Nomes de `.a` deixados fora da linha de vinculação.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Na plataforma `'wasi'`, `env` e `data` também são o contrato de tempo de execução do executor de um comando `-bin`: as pastas de dados viram preopens `--dir`, e `env`, o ambiente do convidado, onde `_CROSSBIND_DATA_PATH_` representa o `/data` montado.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'O uso mais comum dele, incluir arquivos de dados, tem a própria página: [Arquivos de dados](/guide/data-files/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` em `extensions` descreve um app (`target: { runtimeEnv: 'app' }`) com as opções dele: nome, id, ícone e janela, os links que o abrem e os motivos que ele dá para os dispositivos. [Configurações do app](/reference/app/window/) lista todas as opções. `extensions` lista também as outras extensões do app, cada uma chamada com as opções dela, como `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Uma opção passada a `app()` que nem o crossbind nem uma extensão que a configuração lista leem interrompe a compilação.',
    Export: 'Exportação',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` só importa quando você publica um pacote: ele descreve o que quem usa o pacote recebe.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` para C e C++. Um crate Rust lista em vez disso `rust({ crate: '.' })` nas suas `extensions` ([Publicação de pacotes](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Os nomes base dos `.a` que a compilação gera, um por entrada.',
    'The include and library folder names inside `dist`.':
        'Os nomes das pastas de include e de bibliotecas dentro de `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Por padrão, só a biblioteca estática da ponte gerada é vinculada inteira, e todas as outras são reduzidas ao que a ponte alcança. `true` vincula todas as bibliotecas estáticas inteiras: em um app, o layout antigo; na configuração do próprio pacote, para membros que se registram a partir de inicializadores estáticos e nunca podem ser descartados.',
    'A library of its own C++:': 'Uma biblioteca com o próprio C++:',
    'TypeScript output': 'Saída TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` tipa os bindings como eles são. `'promise'` encapsula todo tipo de retorno gerado em `Promise<...>`, para um app que roda com `initNative({ useWorker: true })`, ou outra ponte assíncrona, onde toda chamada é resolvida depois. Os construtores continuam tipados como síncronos de qualquer forma: escreva `await new X(...)`, que não faz nada em um ambiente de execução síncrono e é necessário com um worker ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Para quem cria pacotes: escreve um `.d.ts` sobre os arquivos de cabeçalho públicos e configura o `package.json`, para que as importações de `<pkg>/<any>.h` ganhem tipos.',
    'The rest': 'O resto',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'As extensões dos arquivos-fonte C e C++; as dos arquivos de cabeçalho e dos módulos SWIG são as do cpp ([acima](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Não defina aqui: os hooks de compilação ficam no [crossbind.build.js](/reference/config/crossbind-build/), que é mesclado.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Substitui a verificação de se um alvo está ativado, que por padrão pergunta se a saída dele existe.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "A tag git em que está o código-fonte de um pacote publicado, para a qual as etapas de revinculação de uma biblioteca LGPL apontam, como `{repository}/tree/{tag}`. `{name}` e `{version}` são os do próprio pacote; um projeto que marca cada versão uma vez escreve `'v{version}'`. A tag precisa existir onde o repositório é público.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'O próprio comando WASI do projeto como um comando npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` faz do `main()` de `src/native`, que `crossbind build -p wasi -e wasi` compila, o comando npm `wordfreq-wasi`. Ele precisa de `paths: { output: \'dist\' }` e, no `package.json`, de `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executáveis e WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'As configurações da máquina (executor, equipe de desenvolvimento do Xcode, wasi-sdk local) ficam em `~/.crossbind/config.json`, nunca na configuração do projeto. Quando mais de uma camada pode mudar uma configuração, use a mais alta: veja [Pontos de substituição](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Fora deste arquivo: as opções de tempo de execução',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` no `crossbind.config.js` não faz nada. As opções de tempo de execução vão para `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Todas as opções estão em [Runtime API](/reference/js/init-native/#options). As que mais mudam o comportamento: [Threads e workers](/guide/threads/) e [Arquivos](/guide/files/).',
};
