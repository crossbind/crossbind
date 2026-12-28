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
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'A extensão de saída declara o que produz. Defina a identidade e as opções de exibição do app em [app()](/reference/app/window/). Defina a biblioteca estática e os detalhes da receita de uma biblioteca em [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Use a [extensão do QuickJS](/extensions/quickjs/) para gerar um executável em modo de lançamento no macOS ou para Linux ARM64. Forneça um arquivo Rust, um cabeçalho C++ com declarações no namespace `quickjs_api` ou ambos. Este exemplo usa Rust em um Mac com chip da Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'O script exibe `42`. Cada script é executado em seu próprio contexto. Para usar C++, adicione `header` à chamada de `quickjs()` e liste as pastas do código-fonte em `nativeDir`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        'A [extensão do Lambda](/extensions/lambda/) empacota `index.mjs` com o ponto de entrada `index.handler`. Use `handler` para escolher outro arquivo de origem. Omita `prebuilt` para [compilar a partir do código-fonte](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Para o Lambda e a Vercel, `prebuilt` indica um diretório relativo à raiz do projeto. Para cada `{arch}`, inclua `<name>.linux-<arch>.node`, `<name>.native.cjs` e os arquivos que houver em `data/`. Substitua `<name>` pelo nome do projeto.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Somente os manipuladores compilados com `prebuilt` podem importar as vinculações do módulo virtual `crossbind/native`. O Node.js não consegue carregá-lo diretamente. Estes exemplos usam um addon que exporta `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        'A [extensão da Vercel](/extensions/vercel/) empacota a exportação padrão de `serve.mjs` para o ambiente de execução do Node.js. Defina `handler` para mudar o arquivo de origem. Cada arquitetura tem um diretório próprio da Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        'A [extensão do Raspberry Pi](/extensions/raspberry-pi/) cria um pacote Debian para um quiosque em tela cheia no Linux ARM64. `labwc: true` grava um trecho de configuração em um arquivo `.labwc` separado e mantém a inicialização automática intacta. Se o app já usa um empacotador, chame `piDeb()` e defina `without` como `["deb", "tar-gz"]`.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        'A [extensão do FreeBSD](/extensions/freebsd/) usa o Clang no FreeBSD amd64. Para fazer a compilação cruzada, adicione `clang`, `clang++` e `ld.lld` ao `PATH`. Defina `CROSSBIND_FREEBSD_SYSROOT` ou a opção `sysroot` com o caminho absoluto do sistema base do FreeBSD 14.4 amd64 descompactado.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        'A [extensão da Fastly](/extensions/fastly/) empacota localmente um manipulador de requisições HTTP. Use o mesmo nome de projeto que consta em `fastly.toml`. Um módulo Wasm pré-compilado precisa exportar `_start` e importar `fastly_http_resp.send_downstream`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Execute `npx crossbind build` para criar `handler.tar.gz`. Para compilar a partir do código-fonte, escolha `fastly-cpp` para `main.cpp` ou `fastly-rust` para `main.rs` com os arquivos `Cargo.toml` e `Cargo.lock`. Use `cpp` ou `rust` para alterar esses caminhos e liste os arquivos de código-fonte adicionais em `inputs`.',
    'Browser extensions': 'Extensões de navegador',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        'O [pacote de extensões de navegador](/extensions/web-extension/) copia os arquivos que você listar da pasta `source`. Inclua um pop-up e um service worker de acordo com o Manifest V3. O Firefox usa o service worker como script em segundo plano. Declare os dados que sua extensão realmente coleta.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Execute `npx crossbind build` para criar os dois arquivos ZIP e um arquivo com o código-fonte da extensão para Firefox. No macOS com Xcode, importe também `safari`, adicione `safari` a `output` e inclua a chamada a seguir em `extensions`. Coloque uma imagem PNG de 1024 × 1024 pixels na raiz do projeto. Os apps para macOS e iOS são gerados sem assinatura.',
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
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        'A [extensão para TV](/extensions/tv/) empacota a mesma página para Samsung e LG. Coloque `config.xml`, `appinfo.json` e uma imagem PNG quadrada na raiz do projeto. Os dois manifestos devem fazer referência a `index.html` e `icon.png`.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Com `source: null`, o webOS reutiliza a página selecionada em `page`. Liste os arquivos em `files` e omita `exclude` em `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'O widget Tizen sem assinatura requer `zip` e `unzip`. O IPK do webOS requer `ares-package` e o perfil `tv` em `ares-config`. Execute `npx crossbind build` para criar os dois pacotes.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK.':
        'Instale a [extensão do Godot](/extensions/godot/) e os modelos de exportação correspondentes. Ative o plugin do crossbind no Godot. Para usar Gradle e [OpenXR](/reference/js/xr/#godot), mantenha `godot()` para exportar um APK ARM64.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Para celulares Android, esta configuração inclui `arm64-v8a` e `x86_64`. Use o modelo de APK padrão, desative o Gradle e defina um ID explícito em `package/unique_name`, como `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Instale o JDK 17 e o `python3`. Aponte `ANDROID_HOME` para um SDK com Build Tools 35 ou superior.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Os builds de depuração e os de lançamento sem chave de upload geram um APK assinado para testes. Para gerar um APK e um AAB de lançamento, configure a [chave de upload](/guide/google-play/#upload-key) e defina `BUNDLETOOL_CLASSPATH` com o JAR do bundletool e suas dependências.',
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Altere `platforms` para outros destinos. No macOS, os builds são universais por padrão. No Windows e no Linux, cada predefinição seleciona uma arquitetura de CPU com `binary_format/architecture` (`x86_64` ou `arm64`).',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Em um Mac com Xcode, defina `application/export_project_only=true` e `application/bundle_identifier` na predefinição do iOS. O build para dispositivo gera um `.xcarchive` sem assinatura e o do simulador gera um `.app` sem assinatura.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'O modelo de simulador do iOS no Godot 4.6.1 inclui apenas `x86_64`. Um simulador `arm64` exige um modelo e uma GDExtension compatíveis.',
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
