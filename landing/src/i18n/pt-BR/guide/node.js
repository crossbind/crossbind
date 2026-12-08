// The guide's "Node.js" page (src/guide/pages/node.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Rode C++ no Node.js como WebAssembly ou como um addon nativo de Node-API, e importe arquivos de cabeçalho diretamente.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'O Node.js roda o seu C++ de duas formas: como WebAssembly, um único arquivo `.wasm` para todos os sistemas operacionais, ou como um addon de Node-API, código nativo compilado para cada plataforma. As duas mantêm o contrato do `initNative()`, então o mesmo código do app roda em qualquer uma.',
    'Which one': 'Qual escolher',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon de Node-API',
    Output: 'Saída',
    'one `.wasm` and a loader, for every OS and CPU': 'um `.wasm` e um carregador, para todo sistema operacional e CPU',
    'a `.node` file per platform, and a loader that picks one':
        'um arquivo `.node` por plataforma e um carregador que escolhe um',
    'Built on': 'Compilado em',
    'any machine with Docker': 'qualquer máquina com Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addons de Linux e Windows no Docker em qualquer máquina, addons de macOS em um Mac',
    Files: 'Arquivos',
    '`m.FS` reads and writes the host disk': '`m.FS` lê e escreve no disco da máquina',
    'C++ uses the OS directly; there is no `m.FS`': 'o C++ usa o sistema operacional diretamente; não há `m.FS`',
    Threads: 'Threads',
    '`-r mt` runs pthreads, with no setup': '`-r mt` roda pthreads, sem configuração',
    'one Node environment per process, so no `worker_threads`':
        'um ambiente Node por processo, então sem `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Escolha o addon para o processo principal do [Electron](/guide/electron/), para memória nativa ou acesso ao sistema, ou para usar uma biblioteca pré-compilada sem nada para compilar. Ele não é automaticamente mais rápido: algumas chamadas são mais rápidas como addon e outras no wasm ([medido](/guide/performance/#speed)), então meça a sua carga de trabalho antes de trocar.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'Instale o `crossbind`, aponte `paths.output` para `dist` e compile com `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'O carregador, `dist/my-app-wasm-wasm32-st-release.node.js`, é CommonJS, então tanto `require` quanto `import` o carregam. As chamadas são síncronas: o Node.js roda o módulo sem worker.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "A mesma compilação escreve `dist/node/wasm.mjs`, que exporta todos os nomes expostos diretamente: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Importe arquivos de cabeçalho diretamente',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Um app Node.js também pode importar o código nativo dele do jeito que um app com bundler faz: o próprio arquivo de cabeçalho, o arquivo de cabeçalho de uma biblioteca, um arquivo de cabeçalho `conan:`, um arquivo `.rs` ou um crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Durante o desenvolvimento, inicie o Node por meio de `crossbind/node/dev`: ele compila antes de o app iniciar quando o código-fonte nativo, a configuração ou as importações mudaram. A segunda linha também reinicia o app quando um arquivo em `src/native` muda:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` encontra essas importações no seu código-fonte, as expõe e escreve os hooks que as servem, `dist/node/wasm.register.mjs`. Um app publicado inicia com eles e não precisa do crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Uma importação que a compilação não viu, como um especificador de módulo calculado em tempo de execução, falha até você compilar de novo. `require()` de um arquivo de cabeçalho também funciona; leia os nomes dele depois que `initNative()` resolver.',
    'Files and threads': 'Arquivos e threads',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` é o sistema de arquivos da máquina: o C++ abre caminhos reais, relativos a `process.cwd()`, e `/memfs/` fica na memória. Os arquivos de dados que uma biblioteca lê vão para `dist/data`; publique-os com o carregador. Compile com `-r mt` para um módulo multithread, que o Node roda sem configuração; `dist/node/wasm.mjs` cobre só a compilação de uma só thread.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Um addon é código nativo dentro do processo do Node: um arquivo `.node` por plataforma e arquitetura, e um carregador CommonJS que escolhe o certo (no Linux, também pela biblioteca C).',
    Prebuilt: 'Pré-compilado',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Cada biblioteca publica o addon dela pré-compilado como `@crossbind/extension-<name>-standalone-napi`: sem compilação, sem Docker, sem crossbind. O npm instala só o addon da máquina. Esses pacotes precisam do Node.js 22.12 ou posterior.',
    'Your own addon': 'O seu próprio addon',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Compile um quando o app tem C++ próprio. Instale o host de Node-API ao lado do `crossbind`, mantenha `output: 'dist'` na configuração e compile a plataforma desta máquina com `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'Isso grava um addon por arquitetura (como `dist/my-app.darwin-arm64.node`), o loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` com cada nome exposto e os arquivos de dados das bibliotecas em `dist/data`. Uma biblioteca precisa dos pacotes de desktop dela, como `@crossbind/extension-zlib-linux`, que `crossbind add -p` instala; veja [Bibliotecas pré-compiladas](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Os hooks de importação funcionam do mesmo jeito: com `@crossbind/core-embind-napi` instalado, `crossbind/node/dev` compila o addon em vez do wasm, e um app publicado inicia com `--import ./dist/node/napi.register.mjs`.',
    Platform: 'Plataforma',
    'Runs on': 'Roda em',
    "a Mac with Xcode's command line tools": 'um Mac com as ferramentas de linha de comando do Xcode',
    'macOS 11 or later': 'macOS 11 ou posterior',
    'any host, in Docker': 'qualquer máquina, no Docker',
    'glibc 2.28 or later': 'glibc 2.28 ou posterior',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 ou posterior (Alpine 3.21 e mais recentes)',
    'Windows 10 or later': 'Windows 10 ou posterior',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` escolhe a plataforma desta máquina (no Linux, `linux` ou `linuxmusl` conforme a biblioteca C); `-p darwin,linux,linuxmusl,win32` compila as quatro, cada uma para arm64 e x64. Um Mac compila os próprios addons sem Docker. Para publicar addons de modo que o npm instale só o que cada máquina precisa, veja [Publicação de pacotes](/guide/publishing/#package-types).',
    Limits: 'Limites',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Um ambiente Node por processo.** O addon não pode ser carregado de novo em um worker `worker_threads`; ali, `initNative()` rejeita com um erro.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Um addon de Linux só carrega na biblioteca C para a qual foi compilado.** Publique tanto `linux` quanto `linuxmusl` quando o app puder rodar no Alpine; o carregador escolhe entre os dois.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**A compilação para navegador não roda no Node.** Um carregador `-e browser` é compilado só para a web; compile com `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Apps completos: {wasm}, {native} e {standalone}. Cada um também é um modelo: `{create} my-app Backend Node.js WebAssembly`, com `Node-API` ou `Standalone` como última palavra.',
};
