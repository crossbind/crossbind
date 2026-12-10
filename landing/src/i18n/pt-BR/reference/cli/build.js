// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Compila o código nativo do projeto para cada plataforma, arquitetura e ambiente de execução.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` compila o código nativo do projeto. Os plugins de bundler e o React Native o rodam por você.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, ou `host` para a plataforma de desktop desta máquina.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` e `ios`; as plataformas de desktop só são compiladas quando nomeadas',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` ou `x64`.',
    'every arch but `wasm64`': 'todas as arquiteturas, menos `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (uma só thread) ou `mt` (multithread).',
    both: 'os dois',
    '`release` or `debug`.': '`release` ou `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Os binários a gerar: `browser`, `edge`, `node`, `native`, `wasi`, `http` ou `app`. Veja abaixo.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` do `crossbind.config.js`; sem ele, só as bibliotecas estáticas',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Compila todas as dependências com `all`, ou só as nomeadas (separadas por vírgula), a partir do código-fonte, em `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` faz o mesmo.',
    'the prebuilt dependencies': 'as dependências pré-compiladas',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Também expõe ao JavaScript o que o JavaScript do app importa em um módulo `browser` e grava `browser/imports.json`, para uma página que resolve os próprios imports, como o playground faz. Com um bundler, o plugin faz isso.',
    'a `browser` module binds only the headers in `paths.native`':
        'um módulo `browser` expõe só os arquivos de cabeçalho em `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Uma opção de lista aceita vírgulas ou repetições: `-p darwin,linux` ou `-p darwin -p linux`. Nem toda combinação existe: `android`, `ios` e as plataformas de desktop só compilam `mt`, `wasi` e `edge` são de uma só thread, e `ios` e `darwin` só compilam em um Mac (em outros lugares, são pulados).',
    'What `-e` makes on each platform:': 'O que `-e` gera em cada plataforma:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Em `wasm`: `browser`, `edge` e `node` geram, cada um, um módulo e o carregador dele.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Em uma plataforma de desktop: `node` gera um addon de Node-API, e `native`, um executável.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Em `wasi`: `wasi` gera um comando, e `http`, um componente wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Em qualquer plataforma de app: `app` gera o app sem a página dele, que o `app build` adiciona. Isso é o próprio app em `darwin`, `linux` e `win32`, e um projeto do Xcode ou do Gradle em `ios` e `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android e iOS não aceitam outro valor: o React Native vincula as bibliotecas estáticas deles.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Mais em [Navegador](/guide/browser/), [Node.js](/guide/node/) e [Executáveis](/guide/executables/).',
    '**What it touches:**': '**O que ele afeta:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Cada etapa roda em um contêiner da imagem fixada da toolchain, ou onde as [Compilações remotas](/guide/remote-builds/) a enviam. `ios` e `darwin` compilam com o Xcode no Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Ele escreve o cache em `.crossbind/`, a pasta de saída (`paths.output`, por padrão `.crossbind/build`) e caches compartilhados em `~/.crossbind/cache/`, que podem ser excluídos sempre que nenhuma compilação estiver rodando; um contêiner `DOCKER_EXEC` é recriado depois.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Um projeto com pacotes do Conan ou crates ganha `conan.lock` e `crossbind.cargo.lock` ao lado da configuração.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Ele baixa os crates, os pacotes do Conan e o código-fonte de que uma compilação precisa.',
};
