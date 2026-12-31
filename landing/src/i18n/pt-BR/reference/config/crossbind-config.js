// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Brazilian Portuguese, keyed by its English.
export default {
    Configuration: 'Configuração',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Defina os padrões de compilação no crossbind.config.js ou no crossbind.config.mjs na raiz do projeto.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Defina os padrões de compilação no `crossbind.config.js` ou no `crossbind.config.mjs` na raiz do projeto. O arquivo exporta um objeto. As opções de execução pertencem ao [initNative](/reference/js/init-native/).',
    'A browser project': 'Um projeto para navegador',
    'Project and extensions': 'Projeto e extensões',
    'Base name for files. Defaults to the package name without its scope.':
        'Nome base dos arquivos. O padrão é o nome do pacote sem o escopo.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Um array de descritores de extensão ou uma função de `{ platform }` que retorna um. Importe o pacote e chame a exportação padrão dele com as opções dele.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nomes das extensões a deixar de fora, por exemplo `['deb', 'zip']`. Um pacote obrigatório pode invalidar essa seleção.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Altere as [configurações de uma biblioteca](/reference/config/overrides/) pelo nome da extensão.',
    Directories: 'Diretórios',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Uma pasta ou uma lista de pastas com fontes nativas. Os caminhos são relativos ao projeto.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Pasta dos arquivos prontos. O padrão é `dist`. Use `release` para um app cuja ferramenta web escreve em `dist`. Os dois diretórios precisam ser separados, inclusive por links simbólicos.',
    'C++ sources': 'Fontes C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Passe à [extensão de C++](/reference/extension-options/cpp/) os diretórios adicionais, por exemplo `cpp({ headerDir: ['include'] })`.",
    Targets: 'Alvos',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Um nome ou uma lista. As opções integradas incluem `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` e `wasi-http`. As extensões podem adicionar saídas como `app` e `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Lista de plataformas. Use `host` para esta máquina ou escolha `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` ou `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Uma arquitetura, um array ou uma função que seleciona arquiteturas. Um app de macOS combina arm64 e x64 por padrão.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Selecione `st` ou `mt`, ou um array, para as saídas que permitem escolher.',
    'Settings that vary by target': 'Configurações que variam com o alvo',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'As configurações a seguir também aceitam funções do alvo. Retornar `null` ou `undefined` deixa a configuração com o padrão dela para esse alvo. Dê a uma configuração literal um valor do tipo declarado.',
    'List of compiler arguments for project sources.': 'Lista de argumentos do compilador para as fontes do projeto.',
    'List of linker arguments.': 'Lista de argumentos do linker.',
    'Map environment names to string values.': 'Associa nomes de ambiente a valores de string.',
    'Map data files to their destinations in the build.':
        'Associa os arquivos de dados aos destinos deles na compilação.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nomes ou prefixos terminados em `*` a repassar aos programas WASI. Só o projeto do aplicativo pode liberar todas as variáveis com `['*']`.",
    'Apps and stores': 'Apps e lojas',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Escolha uma ferramenta pelo nome quando várias têm arquivos de configuração. Para uma compilação própria, informe um array de comando como `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Lista de nomes de lojas usados por padrão nos comandos de envio, lançamento e loja.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Um valor explícito de `page` vale para todas as saídas de página. Omita-o para cada saída estática usar sua própria `source` junto com o empacotador. Em `files`, liste os caminhos relativos exatos com nomes de arquivos ASCII fixos e sem espaços.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'A extensão de saída declara o que produz. Defina a identidade e as opções de exibição do app em [app()](/reference/app/window/). Defina a biblioteca estática e os detalhes da receita de uma biblioteca em [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Use a [extensão do QuickJS](/extensions/quickjs/) para gerar um executável em modo de lançamento no macOS ou para Linux ARM64. Forneça um arquivo Rust, um cabeçalho C++ com declarações no namespace `quickjs_api` ou ambos. Este exemplo usa Rust em um Mac com chip da Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'O script exibe `42`. Cada script é executado em seu próprio contexto. Para usar C++, adicione `header` à chamada de `quickjs()` e liste as pastas do código-fonte em `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'O QuickJS executa as tarefas de promessas na fila. No nível superior, `await` precisa terminar sem eventos externos.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Para armazenar o arquivo de código-fonte do QuickJS, defina `CROSSBIND_QUICKJS_CACHE` com o caminho absoluto de um diretório fora de `node_modules`. O caminho padrão é `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'A [extensão do Lambda](/extensions/lambda/) empacota `index.mjs` com o ponto de entrada `index.handler`. Use `handler` para escolher outro arquivo de origem. Omita `prebuilt` para [compilar a partir do código-fonte](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Para o Lambda e a Vercel, `prebuilt` indica um diretório relativo à raiz do projeto. Para cada `{arch}`, inclua `<name>.linux-<arch>.node`, `<name>.native.cjs` e os arquivos que houver em `data/`. Substitua `<name>` pelo nome do projeto.',
    'Lambda and Vercel dependencies': 'Dependências do Lambda e da Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'Nas dependências instaladas, a compilação empacota JavaScript e JSON carregados por `import` ou `require` com caminhos literais. `#imports` deve apontar para arquivos do mesmo pacote. O código do projeto não pode importar arquivos `.json` por caminhos relativos.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Use `runtimePackages` para pacotes que leem arquivos em tempo de execução, calculam caminhos para `require` ou usam `__dirname` ou `__filename`. Associe cada dependência direta a caminhos relativos ao pacote. A compilação inclui `package.json` automaticamente e substitui `{arch}` pela arquitetura de destino.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Para um arquivo JSON de `runtimePackages`, use `with { type: \'json\' }` na importação ESM. JSON exporta apenas `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Somente os manipuladores compilados com `prebuilt` podem importar as vinculações do módulo virtual `crossbind/native`. O Node.js não consegue carregá-lo diretamente. Estes exemplos usam um addon que exporta `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'A [extensão da Vercel](/extensions/vercel/) empacota a exportação padrão de `serve.mjs` para o ambiente de execução do Node.js. Defina `handler` para mudar o arquivo de origem. Cada arquitetura tem um diretório próprio da Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'A [extensão do Raspberry Pi](/extensions/raspberry-pi/) cria um pacote Debian para um quiosque em tela cheia no Linux ARM64. `labwc: true` grava um trecho de configuração em um arquivo `.labwc` separado e mantém a inicialização automática intacta. Se o app já usa um empacotador, chame `piDeb()` e defina `without` como `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'Em `piKiosk()`, use a função síncrona `prepare(directory)` para editar apenas as cópias listadas.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'A [extensão do FreeBSD](/extensions/freebsd/) usa o Clang no FreeBSD amd64. Para fazer a compilação cruzada, adicione `clang`, `clang++` e `ld.lld` ao `PATH`. Defina `CROSSBIND_FREEBSD_SYSROOT` ou a opção `sysroot` com o caminho absoluto do sistema base do FreeBSD 14.4 amd64 descompactado.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'A [extensão da Fastly](/extensions/fastly/) empacota localmente um manipulador de requisições HTTP. Use o mesmo nome de projeto que consta em `fastly.toml`. Um módulo Wasm pré-compilado precisa exportar `_start` e importar `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'A compilação baixa os arquivos ausentes e verifica os hashes antes de executar `Fastly CLI 18.0.0` e, para C++, `WASI SDK 35`. Para Rust, também baixa a biblioteca padrão de `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Execute `npx crossbind build` para criar `handler.tar.gz`. Para compilar a partir do código-fonte, escolha `fastly-cpp` para `main.cpp` ou `fastly-rust` para `main.rs` com os arquivos `Cargo.toml` e `Cargo.lock`. Use `cpp` ou `rust` para alterar esses caminhos e liste os arquivos de código-fonte adicionais em `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` requer Rust 1.99.1. Para mudar o diretório de cache padrão `~/.crossbind/cache/fastly`, defina um caminho absoluto em `CROSSBIND_FASTLY_CACHE`. Com `CROSSBIND_FASTLY_OFFLINE=1`, a compilação para se faltar algum arquivo compactado e o Cargo usa `--frozen`.',
    'Browser extensions': 'Extensões de navegador',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'O [pacote de extensões de navegador](/extensions/web-extension/) copia os arquivos que você listar da pasta `source`. Inclua um pop-up e um service worker de acordo com o Manifest V3. O Firefox usa o service worker como script em segundo plano. Declare os dados que sua extensão realmente coleta.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Para Chrome e Firefox, adicione `zip` ao `PATH`. Os três navegadores usam o perfil offline. Configure `connect-src \'self\'` e `script-src \'self\' \'wasm-unsafe-eval\'` exatamente como no exemplo.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Execute `npx crossbind build` para criar os dois arquivos ZIP e um arquivo com o código-fonte da extensão para Firefox. No macOS com Xcode, importe também `safari`, adicione `safari` a `output` e inclua a chamada a seguir em `extensions`. Coloque uma imagem PNG de 1024 × 1024 pixels na raiz do projeto. Os apps para macOS e iOS são gerados sem assinatura.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'As três extensões podem editar os arquivos preparados e o manifesto em `prepare(directory, context, manifest)`. Retorne `{ files: [...] }` com a lista de novos arquivos.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        'A [extensão para Figma](/extensions/figma/) copia os arquivos listados para `figma/`. Em `src/manifest.json`, defina `main` como `code.js` e `ui` como `ui.html`. Insira `new Uint8Array([/* crossbind.wasm */])` uma única vez no script da interface.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        'A [extensão para Obsidian](/extensions/obsidian/) usa o valor de `id` em `manifest.json` como nome da pasta do plugin. Insira `new Uint8Array([/* crossbind.wasm */])` uma única vez em `main.js`. Remova `styles.css` de `files` se não usar esse arquivo.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Para Figma e Obsidian, `wasm` aceita um caminho relativo a `root` ou uma função que recebe o contexto de build e retorna um `Uint8Array` diretamente ou por meio de uma Promise. Omita `wasm` se o script já contiver os bytes.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        'A [extensão para VS Code](/extensions/vscode/) usa o executável `vsce` disponível no `PATH` para criar dois pacotes VSIX. Primeiro, empacote os scripts indicados por `main` e `browser` em `package.json`. Cada pacote inclui seu script e os arquivos comuns de `files`. Liste os arquivos adicionais em `host` ou `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Compile no macOS ou Linux com `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'No macOS, a [extensão Adobe UXP](/extensions/uxp/) lê um manifesto do Photoshop na versão 6. Defina `host.app` como `PS`, `host.minVersion` como `24.2.0` ou uma versão posterior, `requiredPermissions.enableAddon` como `true` e `addon.name` como `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Associe cada caminho do plugin em `files` a um arquivo de origem em `root`. Defina `main` como `main.js`. Só registre o módulo Node-API se a macro `CROSSBIND_NODE_CHECK` estiver definida. Execute `npx crossbind build` para criar `dist/counter.node` para os testes locais. Se os cabeçalhos do Node estiverem em outro diretório, defina `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Para o Photoshop, selecione `uxp` e aponte `UXP_HYBRID_SDK` para o SDK extraído. Outra opção é substituir `cpp`, `headers` e `rust` por `prebuilt: "counter.uxpaddon"`. O plugin local em `dist/<id>/` inclui `mac/<arch>/counter.uxpaddon`. Crie o pacote `.ccx` separadamente.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` testa o código nativo no Node.js. Verifique o plugin separadamente no Photoshop.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'A [extensão para TV](/extensions/tv/) empacota a mesma página para Samsung e LG. Coloque `config.xml`, `appinfo.json` e uma imagem PNG quadrada na raiz do projeto. Os dois manifestos devem fazer referência a `index.html` e `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'As duas saídas aceitam um caminho personalizado em `manifest`. Retorne `{ files: [...] }` de `prepare(directory, context)` para os recursos gerados. No Tizen, `archive` define o nome do arquivo do widget.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Com `source: null`, o webOS reutiliza a página selecionada em `page`. Liste os arquivos em `files` e omita `exclude` em `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'O widget Tizen sem assinatura requer `zip` e `unzip`. O IPK do webOS requer `ares-package` e o perfil `tv` em `ares-config`. Execute `npx crossbind build` para criar os dois pacotes.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Para Android TV e Wear OS, defina `ANDROID_HOME` com o caminho de um SDK com a plataforma 36, Build Tools 37.0.0 e NDK 30.0.16248370. Instale o JDK 17 ou mais recente e o Gradle 9.8.1. O Gradle é executado offline e precisa das dependências em cache. Verifique as ferramentas com `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'No macOS ou Linux, execute uma vez online o comando do seu destino. `prepare()` baixa as dependências do Gradle em `GRADLE_USER_HOME` (padrão `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'Em `main`, inclua `AndroidManifest.xml`, `java/`, `res/` e, se necessário, `assets/`. Use o namespace Java como `id`. Liste os arquivos-fonte JNI em `cpp` e os cabeçalhos adicionais em `headers`. O nome padrão de `library` é `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Selecione `arm64` uma única vez para compilar para as duas ABIs. Cada saída gera `<name>-<output>.apk` e `<name>-<output>.aab` em `dist/`, assinados com uma chave de depuração para testes.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Ao lado de [`app()`](/guide/apps/#config), `androidTV({ banner })` dá ao app um pacote próprio para TVs. O banner é um PNG de 320 × 180 com o qual a TV mostra o app.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` compila só esse pacote: `<name>-android-tv.apk` e, com uma chave de upload, um `.aab`. Ele funciona a partir do Android 12 e também contém código de 32 bits, o único que muitas TVs executam. O Google Play o recebe separado do pacote do celular, em uma faixa de TV e com um número de compilação próprio.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'Em código de 32 bits, `std::fstream` não se posiciona além de 2 GiB em um arquivo e `std::filesystem::resize_file` não aumenta um arquivo além desse tamanho. É um limite da biblioteca C++ do NDK. Para esses arquivos, use `fopen` e `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Na página, `takeArrows()` de `@crossbind/extension-android-tv/page` faz as setas do controle remoto moverem o foco de um controle para outro. Em qualquer outro dispositivo, não faz nada.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Sem `app()`, a extensão compila um app de TV a partir das suas próprias fontes Android. Prepare-o uma vez:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Este compila para ARMv7 e ARM64 a partir da API 31. No manifesto, defina `android.software.leanback` como obrigatório e `android.hardware.touchscreen` como opcional. Declare uma atividade com `LEANBACK_LAUNCHER` e um banner.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        'A [extensão do Wear OS](/extensions/wear-os/) compila para ARM64 e x64 a partir da API 33. No manifesto, defina `android.hardware.type.watch` como obrigatório, declare uma atividade com `LAUNCHER` e defina `com.google.android.wearable.standalone` como `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Em um Mac, instale o Xcode, os SDKs selecionados e o XcodeGen. Chame `swiftui()` uma única vez para as três plataformas. Indique os arquivos de `swift`, o código-fonte de `cpp` e o cabeçalho de ponte de `header` com caminhos relativos a `root`. Use `headers` para os cabeçalhos adicionais e `resources` para os arquivos a copiar para a raiz do pacote do app.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'A versão mínima do sistema segue a versão de cada SDK por padrão. `deployment` altera esse valor para todas as plataformas. Liste em `resources` arquivos individuais com nomes únicos.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Se quiser, defina `rust` como o diretório de um crate `no_std` com um arquivo `Cargo.lock`. O arquivo objeto não pode conter símbolos não resolvidos. Instale o Rust nightly com `rust-src` e selecione a cadeia de ferramentas com `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` grava `Counter.app` e `lib<sdk>-arm64.a` em `dist/<platform>/<arch>/`. Os apps para dispositivos ficam sem assinatura. Os apps para o simulador recebem uma assinatura ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        'A [extensão do visionOS](/extensions/visionos/) usa `xros` para o dispositivo e `xrsimulator` para o simulador.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        'A [extensão do tvOS](/extensions/tvos/) usa `appletvos` para a Apple TV e `appletvsimulator` para o simulador.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        'A [extensão do watchOS](/extensions/watchos/) usa `watchos` para o Apple Watch e `watchsimulator` para o simulador. As compilações para dispositivos ARM64 exigem watchOS 26.0 ou mais recente.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        'A [extensão HarmonyOS](/extensions/harmonyos/) prepara um módulo ARM64 em `dist/entry/` sem precisar de um SDK. Cada chave de módulo dá nome a uma biblioteca nativa. Importe `libcounter.so` e `librustcounter.so` no ArkTS. A ponte recebe o nome do módulo por meio de `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Incorpore `dist/entry/` a um módulo de aplicativo existente.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Para compilar `dist/arm64-v8a/*.so`, selecione `harmonyos-native` e aponte `OHOS_NDK_HOME` para o diretório `openharmony/native` do SDK. O Rust requer o destino `aarch64-unknown-linux-ohos`. Defina `OHOS_RUST_SYSROOT` para usar um sysroot personalizado. Compile o HAP separadamente no DevEco Studio. O aplicativo precisa incluir a versão de `libc++_shared.so` correspondente ao SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Para testar com Node-API 7, selecione a saída `harmonyos-node`, a plataforma `macos` ou `linux` e a opção `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` para selecionar o código do Node na ponte. O CMake 3.18 ou posterior compila `dist/host/*.node` para os testes locais.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Instale a [extensão do Godot](/extensions/godot/) e os modelos de exportação correspondentes. Ative o plugin do crossbind no Godot. Para usar Gradle e [OpenXR](/reference/js/xr/#godot), mantenha `godot()` para exportar um APK ARM64 ou um app bundle para o Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Para celulares Android, esta configuração inclui `arm64-v8a` e `x86_64`. Use o modelo de APK padrão, desative o Gradle e defina um ID explícito em `package/unique_name`, como `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Instale o JDK 17 e o `python3`. Aponte `ANDROID_HOME` para um SDK com Build Tools 35 ou superior.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Os builds de depuração e os de lançamento sem chave de upload geram um APK assinado para testes. Para gerar um APK e um AAB de lançamento, configure a [chave de upload](/guide/google-play/#upload-key) e defina `BUNDLETOOL_CLASSPATH` com o JAR do bundletool e suas dependências.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Para um AAB, use o Godot 4.6.3 com os modelos correspondentes. A compilação exige `targetSdkVersion` de pelo menos 36 e `compileSdkVersion` igual ou superior.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Para uma TV, mantenha `godot()` e defina `arch: ['arm64', 'arm']`, já que muitas TVs só executam código de 32 bits. Na predefinição, selecione `arm64-v8a` e `armeabi-v7a`, use a compilação com Gradle, defina `gradle_build/min_sdk` como `31` e ative `package/show_in_android_tv`. Para o Google Play, adicione um banner e `android.hardware.touchscreen` como opcional ao manifesto do modelo de compilação Android do projeto.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Altere `platforms` para outros destinos. No macOS, os builds são universais por padrão. No Windows e no Linux, cada predefinição seleciona uma arquitetura de CPU com `binary_format/architecture` (`x86_64` ou `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux e Windows usam x64 por padrão. Para ARM64, passe `-a arm64` e defina `binary_format/architecture` como `arm64` na predefinição. Em um projeto com uma predefinição para cada CPU, `-a` escolhe a predefinição.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Em um Mac com Xcode, defina `application/export_project_only=true` e `application/bundle_identifier` na predefinição do iOS. O build para dispositivo gera um `.xcarchive` sem assinatura e o do simulador gera um `.app` sem assinatura.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'O modelo de simulador do iOS no Godot 4.6.1 inclui apenas `x86_64`. Um simulador `arm64` exige um modelo e uma GDExtension compatíveis.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'As dependências Rust exigem um modelo de simulador `arm64`. Use `-a device` para gerar apenas o arquivo do dispositivo.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'No macOS, a [extensão do Unity](/extensions/unity/) empacota scripts C# e bibliotecas nativas para o Unity 6000.3. Cada chave de `libraries` dá nome a uma biblioteca. Forneça um arquivo-fonte C++, um arquivo Rust independente ou uma biblioteca `.dylib` para a arquitetura da sua máquina.',
    'The package `displayName` defaults to `assembly`.':
        'O valor padrão de `displayName` do pacote é `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Liste os cabeçalhos C++ adicionais em `headers` e os testes C# em `tests`. Execute `npx crossbind build` para criar `dist/org.example.counter-1.0.0.tgz` com uma assinatura ad hoc em `libcounter.dylib`. O empacotamento dispensa o Unity Editor.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        'A [extensão da Unreal Engine](/extensions/unreal/) usa `zip` para empacotar os arquivos-fonte do plugin e as DLLs Win64 pré-compiladas em `Counter-Win64.zip`. Declare as DLLs em `RuntimeDependencies` nas regras de compilação. O empacotamento não executa o UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'Em `Counter.uplugin`, defina `FileVersion` como `3` e `SupportedTargetPlatforms` como `["Win64"]`. Declare um único módulo `Runtime` chamado `Counter` e defina `PlatformAllowList` como `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Em um Mac com chip da Apple, a [extensão do Defold](/extensions/defold/) compila `libcounter.a` para `arm64-osx` sem chamar o Extender. Use em `ext.manifest` o mesmo nome declarado em `DM_DECLARE_EXTENSION` na ponte C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Forneça um arquivo-fonte C++ em `cpp`, um arquivo Rust independente em `rust` ou ambos. Por padrão, `library` usa o valor de `name`. Copie para o jogo apenas uma das pastas `dist/cpp/counter/` e `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'No macOS, a [extensão do Cocos Creator](/extensions/cocos/) associa cada destino de `files` a um arquivo-fonte em `root`. Ela empacota os arquivos TypeScript, CMake e os arquivos-fonte nativos em `Counter-Creator-3.8.7.zip` sem compilá-los.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Cada arquivo-fonte deve conter dados e ter no máximo 1 MiB, com limite total de 32 MiB. Exporte primeiro o projeto do macOS para gerar `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Instale `zip` e `unzip`. Para adicionar um arquivo confiável a um projeto exportado pelo Creator 3.8.7, chame a exportação nomeada `install(project, archive, { name: "Counter", files: Object.keys(files) })`. As alterações locais são preservadas.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        'A [extensão do Steam Deck](/extensions/steam-deck/) usa `tar` no macOS ou Linux para empacotar todo o diretório `export/`. Forneça um executável Linux x64 com vinculação estática ou vinculado à glibc. Exclua links simbólicos do pacote e reserve `launch.sh` para o inicializador.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Substitua os IDs de exemplo. O arquivo `.steam.tar.gz` inclui uma prévia local do SteamPipe. A compilação dispensa login e envio de arquivos. Se o app Linux x64 já declara seu executável, mantenha o valor atual de `output` e a chamada a `steamDeck({ appId, depotId })` e omita `deckGame()`.',
    'Type declarations': 'Declarações de tipos',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Use `sync` ou `promise` como estilo das declarações geradas. Com `-sJSPI` em `linkFlags`, ele é `promise` por conta própria.',
    'License metadata': 'Metadados de licença',
    'Tag identifying the source revision in the license information.':
        'Tag que identifica a revisão do código-fonte nas informações de licença.',
    'Runtime settings': 'Configurações de execução',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Uma compilação pode ter várias plataformas como alvo ao mesmo tempo. [Selecione uma saída na linha de comando](/reference/cli/build/) para restringi-la. Configure workers e arquivos ao inicializar o módulo.',
    none: 'nenhum',
    App: 'App',
    Export: 'Exportação',
};
