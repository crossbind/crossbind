// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migração do cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'O que mudou entre o cpp.js 1.0.4 e o crossbind 2.0: nomes, pacotes, configuração, CLI e API de tempo de execução, com os passos para migrar um projeto.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'O crossbind é o cpp.js com um novo nome, com o mesmo modelo de importação de arquivos de cabeçalho. Siga os passos em ordem; a maioria dos projetos precisa dos cinco primeiros. A [documentação do cpp.js 1.x](https://v1.crossbind.dev) continua no ar.',
    'What was renamed': 'O que foi renomeado',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, a CLI e o núcleo',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, os sete plugins',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` de `crossbind`, um plugin para todos os bundlers ([passo 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, todas as plataformas em um pacote',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, dividido por plataforma: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, só para quem cria pacotes',
    '`.cppjs/` cache directory': 'diretório de cache `.cppjs/`',
    '`~/.cppjs.json` system config': 'configuração do sistema `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'marcador `_CPPJS_DATA_PATH_` em `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'identificadores de bundle e de framework do iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'imagem Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` e `ghcr.io/crossbind/android`, fixadas por digest dentro da CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'O cpp.js 1.0.4, de janeiro de 2025, foi a última versão 1.x. O crossbind {release} é a versão atual, na tag `{tag}` do npm; as [notas de versão](/changelog/) cobrem as duas linhas.',
    'Coming from a cpp.js 2.0 beta?': 'Vem de uma versão beta do cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'As versões beta do 2.0 publicadas como cpp.js já tinham a configuração, a CLI e a API de tempo de execução descritas aqui; só as renomeações da tabela se aplicam a você: os nomes dos pacotes, o nome do arquivo de configuração, o nome da CLI e os identificadores nativos. A última documentação do cpp.js continua no ar em [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Requisitos',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'O crossbind precisa do **Node.js 24.20 ou mais recente**; o cpp.js precisava do 18. Docker, CMake 3.28+ para celular e Xcode com CocoaPods para iOS não mudaram. Até a primeira versão estável, os pacotes do crossbind ficam na tag `{tag}` do npm, então os comandos de instalação levam `{suffix}`.',
    '2. Replace the packages': '2. Substitua os pacotes',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Um pacote 1.x levava juntos os binários de web, Android e iOS. Uma biblioteca 2.x é dividida por plataforma: `-wasm` para o navegador, Node.js e edge, `-android` e `-ios` para apps e React Native, `-wasi` para WASI. `crossbind add` instala o metapacote, `@crossbind/extension-gdal`, com a variante de cada plataforma que você compila.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'As onze bibliotecas da 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP e zlib) estão publicadas, com novas ao lado delas; [Bibliotecas](/extensions/#libraries) lista todas.',
    '3. Rename and update the config': '3. Renomeie e atualize a configuração',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Renomeie `cppjs.config.js` para `crossbind.config.js`. Mova as configurações do projeto para o nível superior e liste as extensões que o projeto usa.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**As bibliotecas viram extensões.** `dependencies: [proj]` vira `extensions: [proj()]`, importada de `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` a instala com os pacotes dela para as plataformas que você compila.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**As configurações por plataforma mudam de lugar.** Selecione plataformas e saídas no projeto. Escreva dados, ambiente e flags como funções quando variam com o alvo.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Para as configurações disponíveis no novo formato, veja [Configuração](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Troque o plugin do bundler',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack e Rspack recebem o mesmo `crossbind()` onde estava o plugin do cpp.js; Webpack e Rspack também perdem as linhas `getRule()` e `getDevServerConfig()` do plugin, pois o `crossbind()` adiciona as duas. A configuração do Metro vai dentro de `crossbind(...)`, e um app React Native instala `@crossbind/extension-react-native` e `@crossbind/extension-react-native-ios` no lugar de `@cpp.js/plugin-react-native`. Veja [Plugins de bundlers](/reference/extension-options/tools/) e [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Atualize o JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'As importações de arquivos de cabeçalho mantêm os caminhos, com os novos nomes de pacote para as bibliotecas, como `@crossbind/extension-gdal/gdal.h`. `initNative()` aceita opções, o que `initCppJs()` não aceitava: modo worker, armazenamento persistente, variáveis de ambiente ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'As funções auxiliares do módulo retornado mantêm os nomes: `toArray`, `toVector`, `getFileBytes`, `getFileList` e `autoMountFiles`. Duas coisas mudaram:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` agora é `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Os arquivos do navegador não ficam mais em `/virtual/`. Eles são montados em `/memfs/<app>/`, ou em `/opfs/<app>/` com armazenamento persistente ([Arquivos](/guide/files/)). `autoMountFiles` retorna os novos caminhos, então o código que só usa o que ela retorna continua funcionando; caminhos `/virtual/...` fixos no código, não.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM`, das betas anteriores da 2.0, agora é `process.env.CROSSBIND_PLATFORM` ([Página e dispositivo](/reference/app/page/#the-device)): a compilação substitui só o nome novo.',
    '6. CLI and output names': '6. CLI e nomes da saída',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Execute `crossbind build`. Use `-p` para plataformas, `-a` para arquiteturas, `-t` para o threading (`st` ou `mt`), `-o` para saídas e `-b` para o tipo de compilação. Por exemplo, `crossbind build -p wasm -o node -t st` compila o módulo Node de uma única thread.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Execute `crossbind config` para ver as configurações, `crossbind config set NAME value` para mudar uma ou `crossbind config delete NAME` para removê-la.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Com `CROSSBIND_RUNNER=docker-exec crossbind build`, o contêiner inicia automaticamente. `crossbind docker-exec delete` remove os contêineres do workspace e interrompe as compilações que ainda os usam.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Versões anteriores podiam salvar um executor padrão quando você mudava outra configuração. O crossbind lê `DOCKER_RUN`, `DOCKER_EXEC` e `LOCAL` em `~/.crossbind/config.json` como `docker`, `docker-exec` e `local` sem reescrever o arquivo. Para salvar o novo nome, execute, por exemplo, `crossbind config set RUNNER docker`. Para `REMOTE`, escolha `remote` para o seu próprio servidor ou `cloud` para o crossbind cloud. `CROSSBIND_RUNNER` tem prioridade sobre o arquivo e exige os novos nomes.',
    'New in 2.x.': 'Novo na 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: o alvo faz parte do nome do arquivo.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, por exemplo `wasm-wasm32-mt-release` ou `android-arm64-v8a-mt-release`. Só uma biblioteca escreve essa pasta: um app guarda a própria biblioteca estática em `.crossbind/prebuilt/`, e uma `dist/prebuilt/` que uma versão anterior deixou em um app não é mais usada, então apague-a.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Um script ou um Cloudflare Worker que importa o módulo compilado pelo nome do arquivo precisa do novo caminho; [Node.js](/guide/node/) e [Edge](/guide/edge/) mostram os nomes atuais.',
    '7. Rebuild native apps': '7. Recompile os apps nativos',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Os frameworks de iOS são identificados como `dev.crossbind.<name>` em vez de `org.js.cpp.<name>`. Em um projeto React Native, rode `pod install` de novo e recompile as duas plataformas; o lado JavaScript não precisa de nada além do passo 5.',
    'What you gain, optional': 'O que você ganha, opcional',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): imports `.rs`, `cargo({ … })` e pacotes `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Executáveis](/guide/executables/): compilações `platform: 'wasi'` e as ferramentas de comando `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Threads e workers](/guide/threads/): `threading: 'mt'` e o modo worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Arquivos](/guide/files/): armazenamento OPFS persistente no navegador.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Tipos TypeScript gerados por meio de `dts`; veja [Configuração](/reference/config/crossbind-config/).',
    Checklist: 'Lista de verificação',
    'Node.js 24.20 or newer.': 'Node.js 24.20 ou mais recente.',
    'Packages swapped; one library variant per platform.':
        'Pacotes trocados; uma variante de biblioteca por plataforma.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` renomeado, importações de dependências e configurações de alvo atualizadas.',
    'Bundler plugin import renamed.': 'Importação do plugin do bundler renomeada.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` virou `initNative`; nenhum caminho `/virtual/` fixo no código.',
    'Build scripts use the new CLI flags and output names.':
        'Os scripts de compilação usam as novas flags da CLI e os novos nomes da saída.',
    'Mobile: pods reinstalled, both apps rebuilt.': 'Celular: pods reinstalados, os dois apps recompilados.',
    Versions: 'Versões',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'O cpp.js 1.0.4, de janeiro de 2025, foi a última versão 1.x. O crossbind {release} é a versão atual; as [notas de versão](/changelog/) cobrem as duas linhas.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'O crossbind precisa do **Node.js 24.20 ou mais recente**; o cpp.js precisava do 18. Docker, CMake 3.28+ para celular e Xcode com CocoaPods para iOS não mudaram.',
};
