// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Brazilian Portuguese, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Pontos de substituição',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Os dezesseis lugares em que uma compilação pode ser alterada, do menos invasivo ao mais, e os padrões que eles mudam.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'O crossbind escolhe um padrão para cada flag de compilação, variável de ambiente, caminho e toolchain. Estes são os dezesseis lugares para mudar um deles, em cinco camadas do menos invasivo ao mais; comece pelo menos invasivo que resolva.',
    'Layer 1: Target filter (narrow the build matrix)': 'Camada 1: filtro de alvos (restrinja a matriz de compilação)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Restrinja quais alvos predefinidos são compilados. Isso não muda nenhum padrão; pula os alvos de que você não precisa.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Quando recorrer a isto **primeiro**: para entregar mais rápido (não compile iOS para uma ferramenta interna de Node), ou para restringir a compilação de um pacote (um pacote só de wasm não tem motivo para definir variantes ios/android).',
    'Layer 2: Per-target declarative overrides': 'Camada 2: substituições declarativas por alvo',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Adicione flags do compilador ao código-fonte que o crossbind compila com o próprio CMakeLists (seu código-fonte nativo e os bindings gerados) para os alvos correspondentes. As entradas das dependências também são adicionadas. As flags de configuração do CMake (`-D…`) para uma biblioteca upstream pertencem ao `getBuildParams` da receita dela (#11); um array em `specs.cmake` é rejeitado.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Acrescente flags `-s` / `-O` ao comando emcc. Só wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Variáveis de ambiente do módulo em execução. Um valor pode ser uma função pura de `(state, target)`, que o crossbind chama onde quer que leia o env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), e `_CROSSBIND_DATA_PATH_` em um valor vira a pasta de dados do tempo de execução. O `crossbind.config.js` não tem `env` no nível superior.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Inclua arquivos de dados no pré-carregamento `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Remova nomes específicos de `.a` da linha de vinculação. Use quando uma biblioteca upstream entra em conflito com outra dependência transitiva.',
    'Layer 3: crossbind.config.js global': 'Camada 3: crossbind.config.js global',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Substitua a verificação padrão “este alvo pode ser compilado?” (padrão: retorna true se o binário de saída do alvo já existe). Útil para pular alvos pesados em subconjuntos da CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without e overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` lista aquilo com que o projeto é compilado: bibliotecas, fontes de pacotes, linguagens e as extensões de um app, cada uma chamada com as opções dela, como `gdal({ features: ['jpeg2000'] })` ([O grafo](/reference/extension-api/libraries/#the-graph)). Os pacotes de plataforma de uma biblioteca são vinculados na ordem que os arquivos `package.json` deles dão (ordem topológica do pnpm, segundo o ADR-0002), e uma biblioteca do grafo cujo `target.runtime` é `'mt'` promove você automaticamente para `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` deixa de fora uma biblioteca ou uma extensão que o grafo traria, e `overrides: { proj: { getBuildParams } }` recompila uma biblioteca a partir do código-fonte com outras flags ([Personalizando uma compilação](/guide/customizing-a-build/)). Os dois são lidos só no projeto que está sendo compilado.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Aponte para um `CMakeLists.txt` personalizado em vez do padrão do projeto. Raramente necessário: o CMakeLists que vem com o crossbind funciona para quase todo projeto.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Camada 4: hooks do crossbind.build.js (só para quem cria pacotes)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Estes são para quem cria as famílias de bibliotecas em `extensions/`, encapsulando uma biblioteca upstream. Os apps consumidores não escrevem `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Obtenção do código-fonte: a CLI baixa o tarball nesta URL e o extrai.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Retorna flags acrescentadas a `cmake configure` (ou a `configureProgram`, padrão `./configure`, se `buildType: 'configure'`). Recebe o `target` atual, os caminhos das dependências deste alvo (`depPaths.<libName>.header`, `.lib`), a extensão da biblioteca (`'so'` no Android, `'a'` nos demais) e a pasta de compilação do alvo.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Retorna bibliotecas extras a adicionar à linha de vinculação além do que `dependencies` já conecta.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Variáveis de ambiente de tempo de compilação (CFLAGS, CXXFLAGS, LDFLAGS como strings literais). Diferente de `targetSpecs[].specs.env` (#4), que é de tempo de execução.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] ou sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Aplique patches ao código-fonte upstream via regex. Use quando a biblioteca upstream tem intrínsecos de CPU, ponteiros brutos ou assembly específico de plataforma que não compila para o seu alvo.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Exemplo real: o gdal-wasm usa isso para condicionar intrínsecos de CPU; o curl-wasm o usa para trocar chamadas de socket por `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` aplica patches ao código-fonte extraído uma vez, para todos os alvos. `sourceReplaceList` roda por alvo em uma compilação `configure`, na cópia do código-fonte do alvo.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Uma correção do upstream que falta na versão fixada vai em `patches`, como o diff unificado que o upstream publicou: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Ela é aplicada com `git apply` antes de `replaceList`, e um patch que não se aplica interrompe a compilação ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Rode comandos de shell antes de cmake configure (por exemplo, `autoreconf -fi` para projetos autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` injeta arquivos na pasta de compilação antes da configuração (a dica ao linker do empty.cpp da gdal). `copyToDist` distribui arquivos extras ao lado dos artefatos (o cacert.pem do openssl).',
    'Layer 5: System (machine-wide)': 'Camada 5: sistema (toda a máquina)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: chaves de toda a máquina',
    'Required for iOS device builds (not the simulator).':
        'Necessário para compilações para dispositivos iOS (não para o simulador).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'A chave de upload desta máquina, que assina a compilação de produção de um app Android e o bundle dele; `crossbind app key upload` a define ([A chave de upload](/guide/google-play/#upload-key)). Ambiente: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'O alias da chave de upload em `ANDROID_KEYSTORE`. Ambiente: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'O arquivo `.p8` de uma chave de API do App Store Connect, com a qual `crossbind app store --send` e `crossbind app release` alcançam o App Store Connect, os envios são feitos no lugar da conta do Xcode e a Apple notariza um app de macOS ([Assinando um app de macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` guarda o caminho completo dele e recusa o próprio texto da chave. Ambiente: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'O ID da chave, que o nome do arquivo informa quando ele é `AuthKey_<key id>.p8`. Ambiente: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'O ID do emissor (issuer ID) da chave, que o App Store Connect mostra acima das chaves dele. Ambiente: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Onde as etapas da toolchain rodam. `'DOCKER_EXEC'` reutiliza um contêiner de longa duração que você mesmo cria. O crossbind nunca cria um; quando ele falta ou está errado, imprime o comando `docker run` exato, o nome e as duas montagens. `'LOCAL'` pula o Docker e precisa de todas as toolchains instaladas. `'REMOTE'` envia as etapas de cada imagem ao executor dessa imagem, sem esperar pela trava abaixo, e interrompe uma etapa cuja imagem não tem endereço ([Compilações remotas](/guide/remote-builds/)). Em um Mac, `@crossbind/bridge-tools` cria todas as pontes, exceto a do Android, com qualquer executor, então uma compilação para macOS ou iOS, que o Xcode compila, roda só no Mac. Com qualquer um dos dois executores Docker, compilações que rodam ao mesmo tempo compilam uma de cada vez, já que os contêineres delas compartilham a memória da VM do Docker; uma compilação que espera avisa isso e indica `~/.crossbind/docker-compile.lock`. Ambiente: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Com `RUNNER=REMOTE`, o endereço do executor dessa imagem. O token dele só vem de `CROSSBIND_TOKEN_<IMAGE>` no ambiente. Ambiente: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Com `RUNNER=REMOTE`, o executor de toda imagem sem endereço próprio; o token dele vem de `CROSSBIND_TOKEN`. Ambiente: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Um prefixo de registro de onde baixar as imagens de compilação, como `registry.example.dev/crossbind`. O crossbind acrescenta o digest da versão, então as compilações continuam reproduzíveis. Ambiente: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'A imagem para compilações wasm e wasi no lugar da fixada. Uma referência sem o digest da versão perde a garantia de reprodutibilidade. Ambiente: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'O mesmo, para compilações android. Ambiente: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'O mesmo, para apps Android, que são compilados e empacotados na imagem android-app. Ambiente: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Só no ambiente. Uma imagem do Docker desta máquina que as compilações daquela imagem montam como a imagem de ferramenta do Rust, para testar uma. Ela perde a garantia de reprodutibilidade. Montar uma imagem exige o Docker Engine 28 ou posterior.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Elas se aplicam a todos os projetos crossbind da máquina. Use-as com moderação: elas não viajam com o projeto.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` guarda o resto do que o crossbind tem na máquina: o login na nuvem do crossbind (`credentials.json`), a chave de upload do Android (`keys/`), a chave de depuração do Android (`android/`) e, no Windows, os segredos das extensões (`secrets/`). O que o crossbind baixa ou compila de novo (crates, pacotes do Conan, Hermes, os caches do Gradle) fica em `~/.crossbind/cache/`, que pode ser apagado sempre que nenhuma compilação estiver rodando. Versões anteriores guardavam as configurações em `~/.crossbind.json` e os caches no próprio `~/.crossbind/`; a primeira execução depois de atualizar de uma delas move as configurações para `~/.crossbind/config.json` e apaga esses caches, que as compilações então baixam de novo em `cache/`. Um contêiner `RUNNER=DOCKER_EXEC` monta partes de `cache/`: crie-o de novo depois da atualização e depois de apagar `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, definido só no ambiente, passa toda compilação de C, C++, Objective-C e Objective-C++ pelo [sccache](https://github.com/mozilla/sccache), que as próprias variáveis `SCCACHE_*` apontam para um cache: uma pasta por padrão, ou S3 e R2 com `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` e as chaves `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Uma compilação wasm compila sem ele: o sccache não consegue guardar em cache nenhuma das compilações do emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'O crossbind acrescenta a plataforma e a arquitetura do alvo a `SCCACHE_C_CUSTOM_CACHE_BUSTER`, que o sccache inclui no hash de toda chave, já que os compiladores da imagem Windows tiram o alvo dos próprios nomes.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Um Mac precisa do sccache no `PATH` (`brew install sccache`). As compilações Docker rodam o da própria imagem, a partir da família de imagens 1.0.21, e recebem as configurações pelo nome, para que nenhuma chave fique na linha de comando; `SCCACHE_DIR` é montado e, com `DOCKER_EXEC`, precisa estar dentro do projeto.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` o recusa, já que o executor precisaria das chaves do seu cache.',
    'Defaults reference': 'Referência dos padrões',
    'Emscripten flags (always-on, set by buildWasm.js)':
        'Flags do Emscripten (sempre ativas, definidas por buildWasm.js)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 deixe como está, ✅ seguro substituir, ⚠️ mude só pelo motivo indicado.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: otimização máxima. Deixe como está, a menos que você esteja depurando um problema de geração de código.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: sem otimização.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.':
        '🔒 **`-msimd128`**, wasm: o conjunto de instruções SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, só wasm64: memória de 64 bits, definida por `target.arch`, não por uma flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (e `-sSTACK_OVERFLOW_CHECK=1` em debug), quando a vinculação inclui Rust: a pilha para o código Rust; uma compilação C++ mantém os 64 KB do Emscripten. Um tamanho na configuração prevalece (veja `STACK_SIZE` abaixo).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** e **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, só mt: um pool de threads de no máximo 2 workers, 1 onde `hardwareConcurrency` não está disponível. `PTHREAD_POOL_SIZE` é ajustável (veja abaixo).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, só mt: aborta quando são pedidas mais pthreads do que o pool contém; sem crescimento. Reduza para `1` (avisa e cresce) ou `0` (cresce em silêncio) só se o seu código inicia threads sem limite.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, sempre: a biblioteca de bindings do embind. Obrigatório.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, só na biblioteca estática Bridge: mantém vivos os registros do embind (inicializadores estáticos). `export.wholeArchive: true` no app restaura o layout antigo com todas as bibliotecas estáticas inteiras; uma biblioteca pode declarar o mesmo na própria configuração.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, sempre: exceções C++ pelo Wasm EH. Obrigatório para `throw` funcionar.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, sempre: saída wasm, não asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, sempre: o wrapper de módulo ES de que o empacotamento do crossbind depende.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, sempre: sem `eval` nem `new Function`. Obrigatório com uma Content Security Policy rígida.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, sempre: o tamanho da tabela de funções. Aumente-o diante de “Cannot enlarge function table”.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, sempre: o heap cresce em tempo de execução. Não o desative.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, sempre: sempre inclui o sistema de arquivos, de que os adaptadores fs do crossbind dependem.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser e node: o novo backend do sistema de arquivos, de que o OPFS depende.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` e `fdatasync` em um arquivo do host têm sucesso em vez de gerar um trap no backend Node do WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, sempre: o namespace JavaScript de que o empacotamento do crossbind depende.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'O Emscripten 6.0.13 ativa a integração de BigInt do WebAssembly para todo motor suportado. Por isso, o crossbind conta com esse padrão da toolchain em vez de passar a configuração obsoleta `WASM_BIGINT`; os valores `i64` continuam atravessando a fronteira do JavaScript como `bigint`.',
    'Per-runtimeEnv flags': 'Flags por runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flags do CMake (definidas por getCmakeParameters.js)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; interno.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: a plataforma, a arch, o runtime e o buildType, para o roteamento.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm e ios: bibliotecas estáticas, que o emcc e os frameworks iOS exigem.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: bibliotecas compartilhadas, que o carregamento dinâmico do Android exige.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm e ios: o inverso do anterior.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, por plataforma: a fixação da toolchain.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: o nível de API do NDK, fixo (veja o nível de API do Android abaixo).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: um único tempo de execução C++. Toda biblioteca de um app vincula a única `libc++_shared.so` que ele distribui, já que o Android compara `type_info` por endereço.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: o mínimo do iOS, fixo (veja o alvo de implantação do iOS abaixo).',
    'System defaults': 'Padrões do sistema',
    Variable: 'Variável',
    Source: 'Código-fonte',
    'Android NDK': 'NDK do Android',
    'Docker image pin': 'fixado na imagem Docker',
    'Android API': 'API do Android',
    'CMake flag': 'flag do CMake',
    'iOS deployment': 'Implantação do iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'embutido (release) / marcador (debug)',
    'iOS only': 'só iOS',
    'Emscripten cache': 'Cache do Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` na imagem web',
    'WASI flags (`-p wasi`)': 'Flags do WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Compilação (C e C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` para C++). O `--target` explícito importa: o clang do sdk ainda tem wasip1 como padrão. A feature de alvo `-mexception-handling` é o que libera o `setjmp.h` da wasi-libc; os motores só rodam o formato EH padrão, daí a opção legacy.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Vinculação (depois de todas as bibliotecas estáticas, já que a ordem importa): `-lunwind -lsetjmp -lwasi-emulated-*`, mais `assets/wasi-runtime/stubs.c` (família `dlopen` que falha de forma limpa, `pthread_atfork` sem efeito).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` encaminha `SEEK_END` por `fstat` e um `SEEK_SET` absoluto. Isso mantém as escritas seguintes na posição retornada com a libc p3 do wasi-sdk 34, incluindo offsets negativos relativos ao fim.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Flags extras por alvo: `targetSpecs[].specs.binary.wasiFlags`.',
};
