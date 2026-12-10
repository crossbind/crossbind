// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Build state and targets': 'Estado da compilação e alvos',
    'The state and target objects a build hook receives, and every built-in target.':
        'Os objetos state e target que um hook de compilação recebe, e todos os alvos predefinidos.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Um hook do `crossbind.build.js` recebe um objeto `state` e um objeto `target`. Esta página lista todas as chaves dos dois e os alvos predefinidos.',
    'The state object': 'O objeto state',
    'state.config (the resolved configuration)': 'state.config (a configuração resolvida)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'A saída de `loadConfig()` em `src/state/loadConfig.js`. Todas as chaves:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:':
        'Persistido em `.crossbind/cache.json` entre as compilações:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` compara o mtime com este cache para decidir se recompila um alvo.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Além de `cache.json`, a compilação escreve arquivos de impressão digital ao lado dos artefatos dela e trata uma divergência como uma falha de cache mesmo quando o artefato existe:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'O conjunto de arquivos de ponte da biblioteca Bridge (nomes + conteúdos, e o `.key` de cada ponte: o hash daquilo a partir do que ela foi criada, incluindo o arquivo de cabeçalho), para que uma biblioteca compilada a partir de um conjunto menor de pontes, ou de um arquivo de cabeçalho que mudou desde então, não possa atender a compilações posteriores.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'Os `emccFlags` da configuração, que também alimentam o estado de tempo de compilação (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'As entradas da vinculação final: os `emccFlags` resolvidos, a lista de bibliotecas com o tamanho+mtime de cada biblioteca estática, o mapa de dados pré-carregados, os assets do tempo de execução incluídos no artefato (`assets/js-runtime` + `assets/cpp-runtime`, com hash do conteúdo) e o layout da vinculação (quais bibliotecas estáticas recebem `--whole-archive`, para que alternar `export.wholeArchive` revincule automaticamente).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Então mudar `emccFlags`, adicionar ou remover uma importação `.h`, recompilar um pacote de dependência ou editar o tempo de execução do crossbind revincula sozinho, sem limpar `.crossbind`. `crossbind build` também não para diante de um arquivo dist existente: a impressão digital da vinculação decide, e um dist apagado força uma vinculação nova. Limpe `.crossbind` só quando a própria toolchain muda (a imagem Docker ou o emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Carregado de `~/.crossbind/config.json`, mesclado com os padrões de `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'O objeto target',
    'A single entry from `state.targets[]`. Every key:': 'Uma única entrada de `state.targets[]`. Todas as chaves:',
    'The 32 built-in targets': 'Os 32 alvos predefinidos',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'De `core/crossbind/src/utils/targets.js` (a fonte única; o state e o executor dos bins wasi a leem):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt não tem runtimeEnv `edge`.** Os ambientes edge (Cloudflare Workers, Deno Deploy) não expõem Web Workers / SharedArrayBuffer. Veja [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; mesmos eixos)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Mesmo formato do wasm32 acima, mas com `arch: 'wasm64'`. Usado quando você precisa de mais de 4 GB de memória linear. O suporte nos navegadores é parcial (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Compilações de módulo único** (`wasm32-wasip3`): `wasi` cria um comando e `http`, um componente HTTP (um export `wasi:http/handler`) das mesmas bibliotecas estáticas; os dois rodam em um ambiente de execução WASI como o wasmtime, não em um host JS. Veja [Executáveis e WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**O Android é sempre `mt`.** Não há variante de uma só thread. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**O iOS é sempre `mt`.** Não há variante de uma só thread. Alvo de implantação do iOS 15.1 (o Xcode 27 não aceita nada abaixo de 15.0; o mínimo do React Native é 15.1); bitcode embutido.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'As entradas de `targetSpecs[]` estão na página de configuração: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Ao escrever um hook, veja o que fazer',
    'You want to': 'Você quer',
    'Use this': 'Use isto',
    'Read which target is being built': 'Ler qual alvo está sendo compilado',
    'Find where source code is': 'Encontrar onde está o código-fonte',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (o código-fonte upstream extraído fica aqui)',
    'Find where artifacts go': 'Encontrar para onde vão os artefatos',
    "Find a dep's installed headers/libs":
        'Encontrar os arquivos de cabeçalho e as bibliotecas instalados de uma dependência',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Adicionar uma flag de configuração do CMake (`-D…`) à compilação de uma receita',
    '`getBuildParams` return value': 'valor de retorno de `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Adicionar uma flag do compilador ao código-fonte que o próprio crossbind compila',
    'Add an emcc flag': 'Adicionar uma flag do emcc',
    'Inject env to the running Wasm': 'Injetar variáveis de ambiente no Wasm em execução',
    'Patch upstream source': 'Aplicar um patch ao código-fonte upstream',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        'hook `replaceList` ou `sourceReplaceList(target, depPaths)` do `crossbind.build.js`',
    'Bundle data files into the .data preload': 'Incluir arquivos de dados no pré-carregamento .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` ou `data: {}` da variante de plataforma',
    'Run something before cmake': 'Rodar algo antes do cmake',
};
