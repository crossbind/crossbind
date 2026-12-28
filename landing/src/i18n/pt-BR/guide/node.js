// The guide's "Node.js" page (src/guide/pages/node.js) in Brazilian Portuguese, keyed by its English.
export default {
    "Bun and Deno":
        "Bun e Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Depois de compilar o addon, pré-carregue os hooks gerados para importar cabeçalhos e módulos Rust. Este exemplo usa um Mac com chip da Apple. Permita que o Deno acesse via FFI apenas o arquivo `.node` da sua máquina.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Se você já tem um addon, use `prebuilt` para o [Lambda](/reference/config/crossbind-config/#lambda) ou a [Vercel](/reference/config/crossbind-config/#vercel). As importações de `@crossbind/extension-node-addon/functions` continuam funcionando.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Execute `crossbind doctor` para verificar o manipulador e suas importações. O Lambda também requer `zip` no `PATH`.",
    'Lambda and Vercel functions':
        'Funções do Lambda e da Vercel',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'Compile uma função do Node.js 24 para Linux com glibc. Para cada arquitetura, `crossbind build -b release` gera um arquivo ZIP para o Lambda e um diretório para a Vercel. Escolha os arquivos para a CPU que vai executar a função.',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Para o Lambda, exporte `handler` de `index.mjs`. Para a Vercel, defina um manipulador HTTP como a exportação padrão de `serve.mjs`. Importe os arquivos de cabeçalho locais e os arquivos Rust como de costume. Confira [quais dependências a compilação pode empacotar](/reference/config/crossbind-config/#function-dependencies).',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        'Se um pacote carrega arquivos em tempo de execução, declare-o como dependência e liste o caminho de cada arquivo necessário em relação ao diretório de instalação do pacote. A compilação inclui o `package.json` do pacote e substitui `{arch}` por `arm64` ou `x64`. Para cada CPU, forneça um binário de Node-API para Linux com glibc. No manipulador, `import(name)` aceita apenas os nomes dos pacotes listados.',
    'The build creates the files locally. It does not deploy them.':
        'A compilação cria os arquivos localmente. Não faz a implantação.',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Rode C++ no Node.js como WebAssembly ou como um addon nativo de Node-API, e importe arquivos de cabeçalho diretamente.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'O Node.js roda o seu C++ de duas formas: como WebAssembly, um único arquivo `.wasm` para todos os sistemas operacionais, ou como um addon de Node-API, código nativo compilado para cada plataforma. As duas mantêm o contrato do `initNative()`, então o mesmo código do app roda em qualquer uma.',
    'Which one': 'Qual escolher',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon de Node-API',
    'one `.wasm` and a loader, for every OS and CPU': 'um `.wasm` e um carregador, para todo sistema operacional e CPU',
    'a `.node` file per platform, and a loader that picks one':
        'um arquivo `.node` por plataforma e um carregador que escolhe um',
    'Built on': 'Compilado em',
    'any machine with Docker': 'qualquer máquina com Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addons de Linux e Windows no Docker em qualquer máquina, addons de macOS em um Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` lê e escreve no disco da máquina',
    'C++ uses the OS directly; there is no `m.FS`': 'o C++ usa o sistema operacional diretamente; não há `m.FS`',
    Threads: 'Threads',
    '`-t mt` runs pthreads, with no setup': '`-t mt` roda pthreads, sem configuração',
    'one Node environment per process, so no `worker_threads`':
        'um ambiente Node por processo, então sem `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Escolha o addon para o processo principal do [Electron](/guide/electron/), para memória nativa ou acesso ao sistema, ou para usar uma biblioteca pré-compilada sem nada para compilar. Ele não é automaticamente mais rápido: algumas chamadas são mais rápidas como addon e outras no wasm ([medido](/guide/performance/#speed)), então meça a sua carga de trabalho antes de trocar.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Instale o `crossbind`, aponte `outDir` para `dist` e compile com `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'O carregador, `dist/my-app-wasm-wasm32-st-release.node.js`, é CommonJS, então tanto `require` quanto `import` o carregam. As chamadas são síncronas: o Node.js roda o módulo sem worker. Em um módulo vinculado com [`-sJSPI`](/reference/bindings/cpp/#jspi), elas retornam promises.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "A mesma compilação escreve `dist/node/wasm.mjs`, que exporta todos os nomes expostos diretamente: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Importe arquivos de cabeçalho diretamente',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Um app Node.js também pode importar o código nativo dele do jeito que um app com bundler faz: o próprio arquivo de cabeçalho, o arquivo de cabeçalho de uma biblioteca, um arquivo de cabeçalho `conan:`, um arquivo `.rs` ou um crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Durante o desenvolvimento, inicie o Node por meio de `crossbind/node/dev`: ele compila antes de o app iniciar quando o código-fonte nativo, a configuração ou as importações mudaram. A segunda linha também reinicia o app quando um arquivo em `src/native` muda:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` encontra essas importações no seu código-fonte, as expõe e escreve os hooks que as servem, `dist/node/wasm.register.mjs`. Um app publicado inicia com eles e não precisa do crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Uma importação que a compilação não viu, como um especificador de módulo calculado em tempo de execução, falha até você compilar de novo. `require()` de um arquivo de cabeçalho também funciona; leia os nomes dele depois que `initNative()` resolver.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'A compilação lê `import`, `export … from`, `import()` e `require()` com uma string literal, nos seus próprios arquivos `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` e `.cts`, fora de `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` e pastas iniciadas por ponto. A partir daí:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Um nome importado pela primeira vez desde a última compilação, uma constante ou uma função de uma dependência, faz o Node parar na importação com `does not provide an export named` até você compilar de novo.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Uma importação `cargo:` ou `conan:` que a configuração não declara faz a compilação falhar.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Uma importação relativa precisa do arquivo dela no disco quando o app roda, já que o Node verifica se ele existe; uma importação de pacote, `conan:` ou `cargo:` não precisa.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` recebe o módulo inteiro, então o arquivo de cabeçalho expõe todas as constantes e funções que tem.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Uma compilação cujos arquivos-fonte não importam nada nativo não escreve hooks e remove os que uma compilação anterior escreveu.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` escreve a saída da compilação no stderr, e uma compilação que falha interrompe o app com o erro dela; um início sem nada alterado custa algumas dezenas de milissegundos. Um processo em execução não consegue trocar o binário que carregou: uma importação nativa adicionada enquanto o app roda exige um reinício, que o `--watch` faz, e uma dependência recompilada no lugar exige um `crossbind build`. Um comando que inicia o próprio Node recebe os hooks como `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'Arquivos e threads',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` é o sistema de arquivos da máquina: o C++ abre caminhos reais, relativos a `process.cwd()`, e `/memfs/` fica na memória. Os arquivos de dados que uma biblioteca lê vão para `dist/data`; distribua-os com o carregador. Compile com `-t mt` para um módulo multithread, que o Node roda sem configuração, embora o primeiro `initNative()` dele demore mais enquanto as threads do worker iniciam; `dist/node/wasm.mjs` cobre só a compilação de uma só thread.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Um addon é código nativo dentro do processo do Node: um arquivo `.node` por plataforma e arquitetura, e um carregador CommonJS que escolhe o certo (no Linux, também pela biblioteca C).',
    Prebuilt: 'Pré-compilado',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Cada biblioteca publica o addon dela pré-compilado como `@crossbind/extension-<name>-standalone-napi`: sem compilação, sem Docker, sem crossbind. O npm instala só o addon da máquina. Esses pacotes precisam do Node.js 22.12 ou posterior.',
    'Your own addon': 'O seu próprio addon',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Compile um quando o app tem C++ próprio. Instale o host de Node-API ao lado do `crossbind`, mantenha `outDir: 'dist'` na configuração e compile a plataforma desta máquina com `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'Isso escreve um addon por arquitetura (como `dist/my-app.darwin-arm64.node`), o carregador `dist/my-app.native.cjs`, `dist/node/napi.mjs` com cada nome exposto e os arquivos de dados das bibliotecas em `dist/data`; uma compilação de depuração (`-b debug`) escreve `my-app.native.debug.cjs` e addons `.debug.node`. Uma biblioteca precisa dos pacotes de desktop dela, como `@crossbind/extension-zlib-linux`, que `crossbind add -p` instala; veja [Bibliotecas pré-compiladas](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Os hooks de importação funcionam do mesmo jeito: com `@crossbind/core-embind-napi` instalado, `crossbind/node/dev` compila o addon em vez do wasm, e um app publicado inicia com `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Roda em',
    "a Mac with Xcode's command line tools": 'um Mac com as ferramentas de linha de comando do Xcode',
    'macOS 11 or later': 'macOS 11 ou posterior',
    'any host, in Docker': 'qualquer máquina, no Docker',
    'glibc 2.28 or later': 'glibc 2.28 ou posterior',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 ou posterior (Alpine 3.21 e mais recentes)',
    'Windows 10 or later': 'Windows 10 ou posterior',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` escolhe a plataforma desta máquina (no Linux, `linux` ou `linuxmusl` conforme a biblioteca C); `-p macos,linux,linuxmusl,windows` compila as quatro, cada uma para arm64 e x64. Um Mac compila os próprios addons sem Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Um addon de Linux ou de Windows carrega o próprio tempo de execução C++; um addon de macOS usa o do sistema. Um addon de Windows também carrega partes do tempo de execução do mingw-w64 e a winpthreads, cujas licenças pedem os avisos delas quando você o distribui: `crossbind licenses --platform windows --notices` os lista.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'O Rust, um arquivo `.rs` ou um crate `cargo:`, é compilado no Docker para Linux e Windows. Um addon de macOS o compila com o Rust desta máquina e o alvo do cargo de cada arquitetura, como `rustup target add x86_64-apple-darwin` em um Mac arm64.',
    'Publish addons as packages': 'Publique addons como pacotes',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Para publicar uma biblioteca de modo que o npm instale só o addon de que uma máquina precisa, divida-a como são divididos os pacotes `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Um pacote por plataforma para a qual você publica, chamado `<package>-<platform>-<arch>`, como `my-lib-linux-x64`. Ele define `os`, `cpu` e, no Linux, `libc`, aponta `main` para o addon dele em `dist` e o compila sozinho: `crossbind build -p linux -a x64 -o node-addon -b release`. O `crossbind.config.js` dele expõe o mesmo que o do pacote que se instala.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'O pacote que se instala lista esses pacotes em `optionalDependencies`. A compilação dele, `crossbind build -p <platforms> -o node-addon -b release`, não vincula nenhum addon: escreve o carregador, `dist/node/napi.mjs` com os tipos dele, e os dados.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Liste todas as plataformas para as quais você publica. Em uma máquina que nenhuma delas cobre, `initNative()` é rejeitado, nomeando as plataformas para as quais o pacote tem addons. `crossbind licenses -o node --package`, com `--platform <platform>` para uma plataforma, escreve o `LICENSE`, o `sbom.cdx.json` e o campo `license` de cada pacote.',
    Limits: 'Limites',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Um ambiente Node por processo.** O addon não pode ser carregado de novo em um worker `worker_threads`; ali, `initNative()` rejeita com um erro.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Um addon de Linux só carrega na biblioteca C para a qual foi compilado.** Publique tanto `linux` quanto `linuxmusl` quando o app puder rodar no Alpine; o carregador escolhe entre os dois, enquanto um addon glibc carregado à mão sob musl derruba o processo.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**A compilação para navegador não roda no Node.** Um carregador `-o browser` é compilado só para a web; compile com `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Apps completos: {wasm}, {native} e {standalone}. Cada um também é um modelo: `{create} my-app Backend Node.js WebAssembly`, com `Node-API` ou `Standalone` como última palavra.',
    Output: 'Saída',
    Files: 'Arquivos',
    Platform: 'Plataforma',
};
