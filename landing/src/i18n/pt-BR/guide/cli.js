// The guide's "CLI" page (src/guide/pages/cli.js) in Brazilian Portuguese, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Todos os comandos do crossbind e as opções deles.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'O comando `crossbind` compila código nativo, compila e abre apps, e gerencia extensões, licenças, contêineres de compilação e configurações. Os plugins de bundlers e o React Native rodam o `crossbind build` para você.',
    'Commands at a glance': 'Os comandos em resumo',
    Command: 'Comando',
    Does: 'O que faz',
    'compiles the project': 'compila o projeto',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'compila um app, abre o app no servidor de desenvolvimento ou cria o par de chaves para as atualizações dele',
    'installs an extension and adds it to `crossbind.config.js`':
        'instala uma extensão e a adiciona ao `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'lista as licenças das dependências nativas',
    'deletes the dependencies built from source': 'exclui as dependências compiladas a partir do código-fonte',
    'manages the toolchain containers': 'gerencia os contêineres da toolchain',
    'starts, removes or scaffolds build runners': 'inicia, remove ou gera executores de compilação',
    'checks this machine and the project for what a build needs':
        'verifica se esta máquina e o projeto têm o que uma compilação precisa',
    'your crossbind cloud account': 'a sua conta do crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'as configurações locais de `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Rode-o a partir de um script do pacote ou com `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` e `--version` (`-V`) funcionam em qualquer lugar; os outros comandos precisam de um projeto na pasta atual. `--help` depois de um comando lista as opções dele. Defina `DEBUG=1` para ver o erro completo de uma falha.',
    build: 'build',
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
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Abre o app no servidor de desenvolvimento. Editar a página a recarrega; editar o código nativo recompila o host e abre o app de novo.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Abre um app de iOS no iPhone ou iPad conectado, ou no nomeado, em vez do Simulator.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Compila a página e o host e escreve o app em `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Diz quais chaves assinam o app e onde cada uma fica guardada. `app key upload` cria a chave de upload desta máquina para o Google Play; `app key updater` imprime um novo par de chaves para as atualizações de um app de desktop: a chave pública para `updater({ publicKey })`, a chave privada para `CROSSBIND_UPDATER_PRIVATE_KEY` onde o app é compilado.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` roda a ferramenta do projeto, com `crossbind()` na configuração dela: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup ou Rolldown, ou o comando que `app({ build })` indica no `crossbind.config.js`, como um script do esbuild ou do Bun. `-p` é `macos`, `linux`, `windows`, `ios` ou `android`; sem ele, o crossbind usa `CROSSBIND_APP_PLATFORM`, senão a plataforma de desktop desta máquina. As opções da própria ferramenta, como `--port` ou `--mode`, são repassadas a ela.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'O que a compilação de cada plataforma escreve está listado em [Apps](/guide/apps/#develop). `app build -p android` assina com a chave de depuração desta máquina, ou com a chave de upload que `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` e `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` indicam, e então também escreve `dist/<name>-android.aab`, o bundle que o Google Play aceita.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**O que ele afeta:** apps de Linux, Windows e Android são compilados nas imagens Docker fixadas, então precisam de `RUNNER=DOCKER_RUN` ou `DOCKER_EXEC`. Os caches do Gradle do Android ficam em `~/.crossbind/cache/android/`, e a chave de depuração dele, em `~/.crossbind/android/`. Um app de Android abre pelo `adb` desta máquina, que o crossbind não instala. Com `--device`, o Xcode assina o app para a equipe de desenvolvimento do app com uma conta em que o Xcode está conectado e registra o dispositivo nessa equipe.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Instala um pacote de extensão (um nome, `name@version` ou um caminho) com o gerenciador de pacotes do seu projeto e o adiciona a `extensions` em `crossbind.config.js`. Uma biblioteca vem com os pacotes dela para as plataformas que o projeto compila, ou as que `-p` nomeia. Executá-lo de novo para o mesmo pacote não muda nada. No Windows, o nome ou o caminho não pode conter espaços, aspas ou outros caracteres que o shell interpreta.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Imprime cada dependência nativa incluída com a licença SPDX, a versão nativa e a URL do código-fonte dela, e marca as copyleft com `!`. Só escreve um arquivo quando uma opção pede.',
    'Writes a third-party notices file in Markdown.': 'Escreve um arquivo de avisos de terceiros em Markdown.',
    'Writes a CycloneDX SBOM.': 'Escreve um SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, ou o caminho em `crossbind.provenance.sbom` do pacote',
    'Writes the list with each license text.': 'Escreve a lista com o texto de cada licença.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Sai com código diferente de zero quando um campo de licença falta ou não é SPDX válido. Com `-e`, também quando falta no binário um aviso que a licença de um tempo de execução incluído exige.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Adiciona o que o binário dessa plataforma vincula estaticamente além do grafo de pacotes: cópias embutidas e o tempo de execução da toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Adiciona o tempo de execução do crossbind que um addon para `--platform` compila junto; sem `--platform`, o que o carregador dele inclui.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Adiciona o que um app traz além dos pacotes: o tempo de execução do crossbind, o Hermes, o `jsi.cpp` do JSI e o webview/webview, para o app que `--platform` indica.',
    "Adds musl's libc, which a static musl executable links.":
        'Adiciona a libc do musl, que um executável musl estático vincula.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Com `-e node`: escreve o `LICENSE`, o `sbom.cdx.json` e o campo de licença do `package.json` de um pacote de Node-API.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` exclui as dependências que o `--rebuild-deps` compilou a partir do código-fonte (`.crossbind/deps/`), ou só as nomeadas. A próxima compilação volta a usar as bibliotecas estáticas pré-compiladas delas.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Um contêiner por imagem da toolchain e por projeto. `[image]` é `web` (o padrão), `android`, `android-app`, `linux` ou `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'cria o contêiner de longa duração em que o `RUNNER=DOCKER_EXEC` roda as etapas',
    'starts it': 'inicia o contêiner',
    'stops it': 'para o contêiner',
    'removes it': 'remove o contêiner',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'roda um programa na imagem web como uma etapa de compilação faria, em `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'O padrão, `RUNNER=DOCKER_RUN`, não precisa de nada disso: ele inicia um contêiner novo da imagem fixada para cada etapa.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Inicia `crossbind-local-runner-<role>` no Docker local e imprime os comandos que apontam as compilações para ele.',
    'Stops and removes that container.': 'Para e remove esse contêiner.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Escreve uma pasta de implantação para `fly`, `cloudflare`, `cloudrun` ou `azure` e imprime os passos dela com um novo token. Não inicia nada.',
    'Their options:': 'As opções deles:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'A toolchain que o executor tem: `web`, `android`, `linux` ou `windows`. Todos os comandos de executor a aceitam.',
    '`start`: the port it listens on.': '`start`: a porta em que ele escuta.',
    '8787 to 8790, by role': '8787 a 8790, por função',
    '`start`: the address it listens on.': '`start`: o endereço em que ele escuta.',
    '`start`: the token builds send to it.': '`start`: o token que as compilações enviam a ele.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, senão um novo',
    '`init`: the folder to write.': '`init`: a pasta a escrever.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` só para `cloudflare`: de 1 a 4 vCPUs.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Como as compilações usam um executor: [Compilações remotas](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Verifica se esta máquina e o projeto da pasta atual têm o que as compilações do crossbind precisam: Node; Docker, ou os executores de `RUNNER=REMOTE`; em um Mac, Xcode, CMake e `@crossbind/bridge-tools`; se a configuração e as extensões do projeto carregam; e, em um app, a ferramenta dele, `adb` e o que cada instalador precisa. Uma extensão pode adicionar verificações próprias; por exemplo, `@crossbind/extension-conan` verifica o `conan` do `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Cada verificação imprime uma linha: `✓` quando é aprovada, `!` para um aviso, que interrompe algumas compilações, ou `✗` para um problema, que interrompe uma compilação, com o que fazer. Ele sai com o código de saída 1 quando há um problema. Não pergunta nada e não muda nada, então a CI também pode rodá-lo; fora de um projeto, verifica só a máquina. Para as lojas e as chaves que assinam o app, rode `crossbind app store` e `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Entra no crossbind cloud: digite o código impresso em crossbind.dev/device, conectado lá com a Apple, o Google ou o GitHub, e depois digite o número que a página mostra; por isso, precisa de um terminal. O token fica guardado em `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Esquece e revoga o token desta máquina. `--all` revoga os tokens de todas as máquinas conectadas à conta.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'O tempo de compilação na nuvem deste mês por imagem e quanto resta, e as compilações do playground que restam hoje.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Exclui a conta e desconecta todas as máquinas. Sem `--yes`, não exclui nada.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Eles falam com `CLOUD_URL`: `https://api.crossbind.dev`, a menos que `~/.crossbind/config.json` ou `CROSSBIND_CLOUD_URL` indique outro. Limites e o que a nuvem guarda: [Compilações remotas](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Imprime o valor e o padrão de `<key>` e de toda chave cujo nome a contém.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Define uma chave em `~/.crossbind/config.json`. Uma chave desconhecida é recusada.',
    'Removes a key, so its default applies again.': 'Remove uma chave, para que o padrão dela volte a valer.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Imprime as configurações locais (`system`, o padrão). `all` adiciona a configuração resolvida do projeto e `project` imprime só ela, então os dois precisam de um projeto.',
    'Lists every key with its description and default.':
        'Lista todas as chaves com a descrição e o padrão de cada uma.',
    'The keys:': 'As chaves:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Onde as etapas da toolchain rodam: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` ou `REMOTE`. Variável de ambiente: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Endereços dos executores para `RUNNER=REMOTE`. Variáveis de ambiente: os mesmos nomes com o prefixo `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'O crossbind cloud dos comandos de conta e das compilações na nuvem. Variável de ambiente: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'A equipe de desenvolvimento do Xcode com que as compilações de iOS assinam.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Um wasi-sdk local, 34 ou posterior, para compilações WASI com `RUNNER=LOCAL`. Variável de ambiente: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Um prefixo de registro de onde baixar as imagens fixadas; o digest da versão continua. Variável de ambiente: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Uma imagem para usar no lugar da fixada. Sem o digest da versão, as compilações deixam de ser reproduzíveis. Variáveis de ambiente: `CROSSBIND_IMAGE_WEB` e similares.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Os tokens dos executores não são chaves: `CROSSBIND_TOKEN` e `CROSSBIND_TOKEN_<IMAGE>` vêm só das variáveis de ambiente.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Um pacote separado, `create-crossbind`, gera um projeto a partir de um modelo. Ele pede um nome, uma pasta e um modelo, e os argumentos respondem em ordem: `<dir> <group> <framework|variant> [<variant>]`. Os grupos são Web, Mobile, Desktop, Backend, Cloud, Native, Library e Extension; `-- --help` lista todos os modelos. Ele escreve a pasta e imprime os próximos passos; não instala nada.',
};
