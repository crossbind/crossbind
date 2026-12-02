// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Brazilian Portuguese, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, com uma só thread e multithread',
    '`arm64-v8a` devices and the `x86_64` emulator': 'dispositivos `arm64-v8a` e o emulador `x86_64`',
    '`arm64` devices and simulators': 'dispositivos e simuladores `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` e `x64`, macOS 11 ou posterior',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` e `arm64`, glibc 2.28 ou posterior',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` e `arm64`, musl 1.2.5 ou posterior',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` e `arm64`, Windows 10 ou posterior',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, com uma só thread',
    'Built for': 'Compilado para',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Roda em navegadores; o Node.js e os ambientes de execução edge usam o mesmo pacote. Compilado para {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'O próprio crossbind vem com o seu plugin de bundler; [Plugins de bundlers]({href}) cobre Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun e Next.js.',
    'Prebuilt addon': 'Addon pré-compilado',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'O pacote pré-compilado não precisa de compilação: o npm instala o addon da máquina, e cada binding é uma exportação.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'O pacote `-wasm` também roda no Node.js, como um único arquivo para todas as plataformas e sem compilação nativa. Inicie o Node pelo crossbind, e ele compila sempre que as importações nativas mudam.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'A página [Node.js]({href}#wasm) mostra a compilação com que um app publicado começa.',
    'With C++ of your own': 'Com C++ seu',
    'Build the addon': 'Compile o addon',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Os seus próprios arquivos de cabeçalho e a biblioteca são compilados em um único addon. Instale os pacotes de plataforma que você distribui; o addon e o carregador dele, `dist/<name>.native.cjs`, vão para `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` compila a plataforma desta máquina. A página [Node.js]({href}#addon) mostra o fluxo completo.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'O Cloudflare Workers, e os ambientes de execução edge que seguem o modelo dele, rodam o pacote `-wasm` com uma só thread, sem Worker e sem OPFS. Um Worker não tem plugin de bundler, então ele acessa {name} por um arquivo de cabeçalho seu em `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Um Worker gratuito tem 10 ms de CPU por requisição, e todo plano limita o tamanho de um Worker: compare o `.wasm` da biblioteca com o limite do seu plano. A página [Edge]({href}#cloudflare-workers) mostra o resto.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'O Spin, o wasmCloud e o `wasmtime serve` rodam um componente HTTP, que exporta `wasi:http/handler`: um manipulador de requisições seu em `src/native`, com {name} do pacote `-wasi` vinculado.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'O manipulador recebe cada requisição com o corpo inteiro. A página [Edge]({href}#http) mostra o que ele faz e o que ainda não faz.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'O processo principal do Electron carrega o mesmo addon de Node-API que o Node.js, sem recompilar para cada versão do Electron. Carregue-o ali e entregue os resultados à janela por IPC; a janela não tem Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Um app empacotado mantém o addon e os dados dele fora do arquivo asar, onde o código nativo consegue lê-los: `asarUnpack: ['node_modules/@crossbind/**']` no electron-builder. A página [Electron]({href}) mostra a configuração completa.",
    'Built for {platform} {builds}.': 'Compilado para {platform} {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Compilado para {platform} {builds}, e {other} {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'O fluxo completo, Expo incluído, está na página [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Rode as próprias ferramentas de linha de comando de {name} como estão, ou compile um programa seu: `main(int, char**)` em `src/native`, {name} como dependência, compilado como um executável nativo ou um comando WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Um programa seu: `main(int, char**)` em `src/native`, {name} como dependência, compilado como um executável nativo ou um comando WASI.',
    'Prebuilt tools': 'Ferramentas pré-compiladas',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Um comando upstream é distribuído como executáveis npm compilados para `wasm32-wasip3`. Eles precisam do `wasmtime` no `PATH` e de nenhum compilador - veja [Executáveis]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} comandos upstream são distribuídos como executáveis npm compilados para `wasm32-wasip3`. Eles precisam do `wasmtime` no `PATH` e de nenhum compilador - veja [Executáveis]({href}#tools).',
    'All {count} commands': 'Todos os {count} comandos',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` compila a plataforma desta máquina, e `-p linux,linuxmusl,darwin,win32`, as quatro; o executável musl é totalmente estático.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[A ferramenta de linha de comando em Exemplos](#{id}) é um programa completo compilado assim.',
    'With your own build system': 'Com o seu próprio sistema de compilação',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Cada pacote de plataforma traz arquivos de cabeçalho, bibliotecas estáticas e arquivos pkg-config em `dist/prebuilt/<platform>-<arch>-mt-release`: coloque o `lib/pkgconfig` dele no `PKG_CONFIG_PATH`, ou a árvore no `CMAKE_PREFIX_PATH` quando o upstream instala configurações do CMake. Uma biblioteca C++, e qualquer coisa que vincule uma, precisa do clang com `-stdlib=libc++`. A página [Executáveis]({href}#archives) tem as regras.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Cada um é um pequeno arquivo de cabeçalho C++ e o JavaScript que o chama, com o que ele imprimiu quando o site foi compilado. A aba **Só JavaScript** faz o mesmo com os próprios arquivos de cabeçalho de {name} e sem arquivo C++. O último é um programa C++ completo, compilado para WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Cada um é um pequeno arquivo de cabeçalho C++ e o JavaScript que o chama, com o que ele imprimiu quando o site foi compilado. A aba **Só JavaScript** faz o mesmo com os próprios arquivos de cabeçalho de {name} e sem arquivo C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Cada um é um pequeno arquivo de cabeçalho C++ e o JavaScript que o chama, com o que ele imprimiu quando o site foi compilado. O último é um programa C++ completo, compilado para WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Cada um é um pequeno arquivo de cabeçalho C++ e o JavaScript que o chama, com o que ele imprimiu quando o site foi compilado.',
    'Setup for the JavaScript only examples': 'Configuração dos exemplos só com JavaScript',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Importados direto do JavaScript, os arquivos de cabeçalho precisam hoje desta configuração; os comentários dela dizem por quê.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Pré-compilado para {targets}.',
    'no published target yet': 'nenhum alvo publicado ainda',
    '{summary}.': '{summary}.',
    'Port recipe': 'Receita do port',
    'Upstream source': 'Código-fonte upstream',
    'Web and Node.js': 'Web e Node.js',
    'WASI library': 'Biblioteca WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Bibliotecas C e C++ pré-compiladas, cada uma compilada a partir do próprio código-fonte upstream fixado e distribuída para {targets} e {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Bibliotecas C e C++ pré-compiladas, cada uma compilada a partir do próprio código-fonte upstream fixado e distribuída para {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Bibliotecas C e C++ pré-compiladas, cada uma compilada a partir do próprio código-fonte upstream fixado.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} bibliotecas C e C++ pré-compiladas para a web, Node.js, iOS, Android e WASI, além das ferramentas de linha de comando de {tools} delas como executáveis npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} delas também distribuem as ferramentas de linha de comando como executáveis npm que rodam no wasmtime; veja [Executáveis]({href}#tools).',
};
