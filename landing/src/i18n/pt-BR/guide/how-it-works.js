// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Brazilian Portuguese, keyed by its English.
export default {
    'How it works': 'Como funciona',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'O que roda quando você compila: alvos, pontes, a fronteira da toolchain e o cache.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Você nunca chama o compilador por conta própria, então ajuda saber o que uma compilação do crossbind faz, do `crossbind build` aos arquivos que o seu bundler usa.',
    'The pipeline': 'O pipeline',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Configuração.** O `crossbind.config.js` é lido e mesclado com as extensões que o projeto lista e com as configurações locais de `~/.crossbind/config.json`. As dependências das dependências vêm junto; se alguma for multithread, o projeto compila `mt`.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Alvos.** As opções da CLI reduzem a matriz de alvos às combinações `{platform, arch, threading, output, buildType}` que esta máquina consegue compilar.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**Biblioteca.** Para cada alvo, o seu C++ é compilado em uma biblioteca estática com CMake ou configure: no Docker para wasm, Android e WASI, e pelo Xcode para iOS.',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**Pontes.** Cada arquivo de cabeçalho importado vira um código-fonte de ponte que registra os bindings dele; é isso que faz classes e funções aparecerem no JavaScript.',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**Vinculação.** As bibliotecas estáticas são vinculadas ao módulo wasm ou ao comando WASI, a biblioteca estática de um crate do Rust vai para a pasta de preparação, e no iOS o Xcode vincula as bibliotecas estáticas que a compilação lista.',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Carregador.** O carregador JavaScript do ambiente de execução é escrito ao lado do binário.',
    'Targets are the unit of work': 'Os alvos são a unidade de trabalho',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        'Tudo depois da configuração é por alvo, e o alvo está em todo nome de arquivo: `myapp-wasm-wasm32-st-release.browser.js` é plataforma, arquitetura, runtime, tipo de compilação e ambiente de execução. Assim, compilações `st` e `mt` não se confundem, e misturá-las em um bundle falha de forma evidente.',
    'The JavaScript runtime layer': 'A camada de tempo de execução JavaScript',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'O carregador é um núcleo com um pequeno adaptador por ambiente: como os arquivos são encontrados (URLs no navegador, o sistema de arquivos no Node.js e no edge), o OPFS e a montagem de arquivos no navegador, e a ponte para um worker. Assim, `initNative()` se comporta igual em todo lugar.',
    'Where the toolchain lives': 'Onde a toolchain fica',
    Target: 'Alvo',
    'Runs in': 'Roda em',
    Needs: 'Precisa de',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'a imagem Docker fixada por digest',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker, ou um wasi-sdk local quando configurado',
    'Docker or wasi-sdk 34+': 'Docker ou wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'a própria máquina',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'A imagem de ferramentas do Rust ao lado da imagem da plataforma; o host para iOS e macOS',
    'Docker; on a Mac, the cargo toolchain': 'Docker; em um Mac, a toolchain do cargo',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'O Docker enxerga a raiz do workspace do projeto (a pasta mais próxima acima com um `pnpm-workspace.yaml` ou um `package.json` que tenha `workspaces`, ou então a pasta do projeto) e cada pacote vinculado de fora dela, somente para leitura.',
    'Cache and rebuilds': 'Cache e recompilações',
    Path: 'Caminho',
    'What it holds': 'O que guarda',
    'Safe to delete': 'Pode ser excluído',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'cache de compilação: saída do CMake, a biblioteca estática do próprio projeto, pontes geradas, tipos gerados',
    'yes; the next build remakes it': 'sim; a próxima compilação o recria',
    "a library's static archive and headers, which other packages link against":
        'a biblioteca estática e os arquivos de cabeçalho de uma biblioteca, aos quais outros pacotes se vinculam',
    'yes, but dependents must rebuild': 'sim, mas os dependentes precisam recompilar',
    'what your app loads': 'o que o seu app carrega',
    yes: 'sim',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Uma compilação é pulada quando a saída é mais recente que o código-fonte. Em desenvolvimento, os plugins de bundlers recompilam quando um `.h` ou um `.cpp` muda.',
    'When a change is not picked up': 'Quando uma mudança não é detectada',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Reinicie o servidor de desenvolvimento primeiro. Um artefato desatualizado quase sempre significa que o código-fonte é mais antigo que a saída, ou que `nativeDir` não aponta para onde você pensa.',
    'The override hierarchy': 'A hierarquia de substituições',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Para mudar o que a compilação faz, use a camada **mais alta** que funcionar: quanto mais alta a camada, menos da compilação fica por sua conta.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Limite quais alvos são compilados: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Opções do compilador e do linker: `compileFlags` e `linkFlags` aceitam listas ou funções do alvo.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'No projeto todo: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'Criação de pacotes: hooks do `library.recipe` - obtenção do código-fonte, patches, parâmetros de compilação, bibliotecas extras.',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Locais, para todos os projetos: `~/.crossbind/config.json` (executor, equipe de desenvolvimento da Apple, wasi-sdk local).',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'As camadas um a três estão em [Configuração](/reference/config/crossbind-config/), a quarta em [Publicação de pacotes](/guide/publishing-a-library/#build-hooks). Todas as camadas em detalhe: [Pontos de substituição](/reference/config/overrides/).',
};
