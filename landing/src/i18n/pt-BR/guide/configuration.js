// The guide's "Configuration" page (src/guide/pages/configuration.js) in Brazilian Portuguese, keyed by its English.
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
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Dá nome à saída (`lib<name>.a`) e à pasta do navegador `/opfs/<name>/`.',
    'your package name': 'o nome do seu pacote',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'Bibliotecas, fontes de pacotes, linguagens e as extensões de um app, cada uma o `crossbind.extension.js` do seu pacote chamado com as opções dela, que `crossbind add` instala e lista. As bibliotecas próprias de uma biblioteca vêm junto, e uma multithread torna sua compilação `mt` ([Threads e workers](/guide/threading/#mt)). `cpp({ … })` expõe ao JavaScript seus próprios arquivos de cabeçalho C e C++ ([abaixo](#cpp)), `cargo({ … })` contém os crates que `cargo:` importa e `conan({ … })` os pacotes que `conan:` importa: veja [Rust](/guide/rust/) e [Conan](/guide/conan/).',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Uma biblioteca recompilada a partir do código-fonte com outras flags, e as bibliotecas e extensões deixadas de fora, lidas só no projeto que está sendo compilado: veja [Recompilando a partir do código-fonte](/guide/libraries/#rebuild).',
    Paths: 'Caminhos',
    'Always `import.meta.url`.': 'Sempre `import.meta.url`.',
    'The project root.': 'A raiz do projeto.',
    'the folder of `config`': 'a pasta de `config`',
    'A root above the project, for a monorepo (see below).':
        'Uma raiz acima do projeto, para um monorepo (veja abaixo).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'As raízes do código-fonte C++, **um array**. A ordem delas define a precedência dos includes.',
    'The build cache.': 'O cache de compilação.',
    'The staging folder.': 'A pasta de preparação.',
    'Where the built files go.': 'Para onde vão os arquivos compilados.',
    'the same as `build`': 'o mesmo que `build`',
    'Set it only when your layout differs.': 'Defina-o só quando a sua estrutura for diferente.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'O Docker não enxerga nada acima da pasta do projeto. Em um monorepo, aponte `base` para a raiz do repositório:',
    'C and C++ headers': 'Arquivos de cabeçalho C e C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Seus próprios arquivos de cabeçalho são expostos ao JavaScript por `cpp`, de `@crossbind/extension-cpp`, que `crossbind add @crossbind/extension-cpp` instala e lista. Uma biblioteca que inclui arquivos de cabeçalho o traz junto, então um projeto que só importa os arquivos de cabeçalho das suas bibliotecas não lista mais nada. As configurações dele são as opções da sua chamada:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'As pastas dos seus arquivos de cabeçalho e dos seus módulos SWIG (`.i`), relativas a este arquivo.',
    'The endings of headers and of SWIG modules.': 'As extensões dos arquivos de cabeçalho e dos módulos SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'Arquivos de cabeçalho das suas bibliotecas que um pacote expõe por inteiro nos seus addons Node.js, por caminho ou por nome do pacote.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'O que o SWIG precisa para ler os arquivos de cabeçalho de uma biblioteca, que a biblioteca passa ao cpp no seu próprio `crossbind.extension.js` e que vale só para os arquivos de cabeçalho dela: veja [Publicação de pacotes](/guide/publishing/#family).',
    Target: 'Alvo',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` limita o que é compilado. A maioria dos projetos define só `runtime`: `'st'` (o padrão) ou `'mt'`. `mt` exige mais do servidor; veja [Threads e workers](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Configurações só para alguns alvos. Uma entrada se aplica quando todos os campos que ela define (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) correspondem ao alvo.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'O uso mais comum dele, incluir arquivos de dados, tem a própria página: [Arquivos de dados](/guide/assets/).',
    App: 'App',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` em `extensions` descreve um app (`target: { runtimeEnv: 'app' }`) com as opções dele: nome, id, ícone e janela, os links que o abrem e os motivos que ele dá para os dispositivos. [Apps](/guide/apps/#config) lista cada opção. `extensions` lista também as outras extensões do app, cada uma chamada com as opções dela, como `updater({ url, publicKey })`.",
    Export: 'Exportação',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` só importa quando você publica um pacote: ele descreve o que quem usa o pacote recebe.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` para C e C++. Um crate Rust lista em vez disso `rust({ crate: '.' })` nas suas `extensions` ([Publicação de pacotes](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Os nomes base dos `.a` que a compilação gera, um por entrada.',
    'The include and library folder names inside `dist`.':
        'Os nomes das pastas de include e de bibliotecas dentro de `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Vincula cada biblioteca estática inteira em vez de descartar o código não usado. Use só quando os membros se registram a partir de inicializadores estáticos.',
    'TypeScript output': 'Saída TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` envolve todo tipo de retorno gerado em `Promise<...>`, para ambientes de execução com worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Para quem cria pacotes: escreve um `.d.ts` sobre os arquivos de cabeçalho públicos e configura o `package.json`, para que as importações de `<pkg>/<any>.h` ganhem tipos.',
    'The rest': 'O resto',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Quais extensões de arquivo contam como código-fonte C e C++; as dos arquivos de cabeçalho e dos módulos SWIG são definidas pelo cpp ([acima](#cpp)).',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Não defina aqui: os hooks de compilação ficam no `crossbind.build.js`, que é mesclado.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Substitui a verificação de se um alvo está ativado, que por padrão pergunta se a saída dele existe.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'As configurações locais (executor, equipe de desenvolvimento da Apple, wasi-sdk local) ficam em `~/.crossbind/config.json`, nunca na configuração do projeto. Quando mais de uma camada pode mudar uma configuração, use a mais alta: veja a [hierarquia de substituições](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Fora deste arquivo: as opções de tempo de execução',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` no `crossbind.config.js` não faz nada. As opções de tempo de execução vão para `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Todas as opções estão em [Runtime API](/guide/runtime-api/#options). As que mais mudam o comportamento: [Threads e workers](/guide/threading/) e [Arquivos](/guide/filesystem/).',
};
