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
    'Identity and dependencies': 'Identidade e dependências',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Dá nome à saída (`lib<name>.a`) e à pasta do navegador `/opfs/<name>/`.',
    'your package name': 'o nome do seu pacote',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'As configurações de outros pacotes, cada uma importada de uma variante de plataforma como `@crossbind/port-*-wasm/crossbind.config.js`, uma por plataforma que você compila. As dependências delas vêm junto, e uma multithread torna a sua compilação `mt` ([Threads e workers](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'O que o projeto pega de fora do npm: `packages.cargo` guarda os crates que `cargo:` importa (nome do crate e especificação de dependência do Cargo), e `packages.conan`, os pacotes que `conan:` importa. Veja [Rust](/guide/rust/) e [Conan](/guide/conan/).',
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
    'Set them only when your layout differs.': 'Defina-os só quando a sua estrutura for diferente.',
    'derived from `native`': 'derivado de `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'O Docker não enxerga nada acima da pasta do projeto. Em um monorepo, aponte `base` para a raiz do repositório:',
    Target: 'Alvo',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` limita o que é compilado. A maioria dos projetos define só `runtime`: `'st'` (o padrão) ou `'mt'`. `mt` exige mais do servidor; veja [Threads e workers](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Configurações só para alguns alvos. Uma entrada se aplica quando todos os campos que ela define (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) correspondem ao alvo.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'O uso mais comum dele, incluir arquivos de dados, tem a própria página: [Arquivos de dados](/guide/assets/).',
    App: 'App',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` descreve um app (`target: { runtimeEnv: 'app' }`): o nome, o id, o ícone e a janela dele, os links que o abrem, os motivos que ele dá para acessar os dispositivos e as atualizações dele. [Apps](/guide/apps/#config) lista todas as chaves. `extensions` lista as extensões do app, cada uma a partir do `crossbind.extension.js` do pacote dela.",
    Export: 'Exportação',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` só importa quando você publica um pacote: ele descreve o que quem usa o pacote recebe.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` para C e C++, ou `'cargo'` para um crate do Rust compilado por plataforma.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'Só `cargo`: a pasta que contém o `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'Os nomes base dos `.a` que a compilação gera, um por entrada.',
    'The include and library folder names inside `dist`.':
        'Os nomes das pastas de include e de bibliotecas dentro de `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Classes `Vec<T>` extras para expor sem mexer no código-fonte Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Vincula cada biblioteca estática inteira em vez de descartar o código não usado. Use só quando os membros se registram a partir de inicializadores estáticos.',
    'TypeScript output': 'Saída TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` envolve todo tipo de retorno gerado em `Promise<...>`, para ambientes de execução com worker.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Para quem cria pacotes: escreve um `.d.ts` sobre os arquivos de cabeçalho públicos e configura o `package.json`, para que as importações de `<pkg>/<any>.h` ganhem tipos.',
    'The rest': 'O resto',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Quais extensões de arquivo contam como arquivos de cabeçalho, código-fonte e módulos SWIG.',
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
