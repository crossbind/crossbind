// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Customizing a build': 'Personalizando uma compilação',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Mude o que o crossbind compila: uma configuração por alvo, uma dependência compilada do seu jeito ou a receita de uma biblioteca, começando pelo menos invasivo.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'O crossbind escolhe um padrão para cada flag de compilação, variável de ambiente, caminho e toolchain. Quando um não serve, mude o mínimo possível: uma entrada de `targetSpecs` antes de uma substituição de dependência, e uma substituição antes de uma receita sua.',
    'Start with the least invasive': 'Comece pelo menos invasivo',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Cada substituição faz a compilação diferir do padrão de um jeito fácil de não perceber: um hook do `crossbind.build.js` fazendo o que `targetSpecs[].specs.binary.emccFlags` poderia fazer torna o projeto mais difícil de manter e de entender. Em ordem de preferência:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Nenhuma substituição: reformule a restrição como um [filtro de alvos](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, para uma mudança declarativa por alvo, incluindo as variáveis de ambiente do módulo em execução ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Hooks do `crossbind.build.js`, que quem mantém uma biblioteca escreve para baixar o código-fonte e rodar a compilação dela ([abaixo](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`, para os padrões desta máquina.',
    'You want to': 'Você quer',
    Use: 'Uso',
    'Change something for every build': 'Mudar algo em toda compilação',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Provavelmente nada: uma entrada de `targetSpecs` com um filtro preciso',
    'Change something for one platform, runtime or build type':
        'Mudar algo para uma plataforma, um ambiente de execução ou um tipo de compilação',
    'A `targetSpecs` entry with that filter': 'Uma entrada de `targetSpecs` com esse filtro',
    'Pass an environment variable to the running module': 'Passar uma variável de ambiente ao módulo em execução',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, uma função quando depende do estado',
    'Build a dependency another way, or leave it out': 'Compilar uma dependência de outro jeito ou deixá-la de fora',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` ou `without` no `crossbind.config.js` ([abaixo](#dependencies))',
    'Patch the source of a library you wrap': 'Aplicar um patch no código-fonte de uma biblioteca que você encapsula',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` ou `sourceReplaceList` no `crossbind.build.js` dela',
    'Set the Xcode team, or pick a runner other than Docker':
        'Definir a equipe de desenvolvimento do Xcode ou escolher um executor diferente do Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Cada ponto de substituição, com o que ele muda e um exemplo: [Pontos de substituição](/reference/config/overrides/).',
    'Build a dependency your way': 'Compile uma dependência do seu jeito',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Um app que precisa de uma biblioteca, como `@crossbind/extension-zlib`, compilada de um jeito diferente da versão pré-compilada publicada (outra versão, mais flags de compilação, código-fonte com patches, uma feature que a versão pré-compilada não tem), ou deixada de fora ou substituída, diz isso com `overrides` e `without` no `crossbind.config.js` dele. O crossbind então recompila as bibliotecas indicadas a partir do código-fonte em todas as plataformas, o wasm pelos plugins de bundler, o Android pelo plugin Gradle do React Native e o iOS pelo `pod install`, e as vincula no lugar das pré-compiladas. Os dois só são lidos no projeto que está sendo compilado: a configuração da própria biblioteca não muda nada para o app que a vincula.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'As features da própria biblioteca, como `gdal({ features: { jpeg2000: true, curl: false } })`, não precisam de substituição: a chamada dela as pede, e uma versão pré-compilada compilada de outro jeito é recompilada a partir do código-fonte, como acontece com uma que tem a receita substituída ([Bibliotecas](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Chaves de receita que podem ser substituídas: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (acrescenta por padrão; `{ set: [...] }` para substituir), `getBuildParams` (encadeada: recebe primeiro a função da receita base e depois os argumentos da própria receita, que precisa repassar para `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Recompilações pontuais sem arquivo: `CROSSBIND_REBUILD_DEPS=all` (ou uma lista de nomes separados por vírgula) como variável de ambiente, ou `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'Na compilação da própria biblioteca, uma substituição ou um `without` que muda uma dependência é avisado a cada compilação e interrompe a compilação que o npm roda antes de publicar (`prepublishOnly`, `prepack`): quem usa a biblioteca vincularia a dependência como diz a receita dela. O antigo `crossbind.overrides.js` interrompe a compilação, indicando para onde vão agora as entradas dele.',
    'How a rebuild works': 'Como funciona uma recompilação',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'A compilação compila a dependência a partir do código-fonte em `<app>/.crossbind/deps/<name>/` e escreve um marcador `.crossbind-rebuild.json`, identificado por um hash do nome dela, do `nativeVersion`, da versão do pacote e da substituição. Uma nova versão do pacote da dependência a recompila, já que a receita dela pode compilar a mesma versão do upstream de outro jeito, como faz uma que adiciona um patch.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Todo carregamento da configuração aceita um marcador cuja chave ainda corresponde, e os caminhos da dependência passam para o `dist` recompilado. Isso vale entre processos: o Android recompila enquanto o Gradle configura, e a etapa de configuração do CMake encontra os novos caminhos.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'O plugin do Android passa ao CMake uma marca do conjunto recompilado (`-DCROSSBIND_DEPS_STAMP`), então mudar as substituições roda de novo a configuração do CMake, sem nenhuma pasta `.cxx` para limpar à mão.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'As recompilações acontecem alvo por alvo: adicionar uma plataforma ou uma ABI depois compila só os alvos que faltam. Compilações simultâneas da mesma dependência esperam umas pelas outras em um arquivo de trava (`<name>.lock`).',
    'Removing an override': 'Removendo uma substituição',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Uma substituição que muda a receita, qualquer coisa além de `rebuild: true`, muda a chave do marcador, então apagá-la volta aos artefatos pré-compilados na próxima compilação.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Um `{ rebuild: true }` sozinho tem a chave de nenhuma substituição, já que a saída dele é a mesma, então os artefatos dele continuam em uso depois que você o apaga. Para trazer de volta os pré-compilados, descarte o cache:',
    'Sharp edges': 'Pontos de atenção',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**As funções de substituição são identificadas pelo texto do código-fonte delas.** Um valor que elas capturam de fora não muda a chave, então editá-lo mantém o cache antigo: escreva cada valor dentro da função.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Uma recompilação incompleta, como a que uma compilação interrompida deixou ou uma sem `dist/prebuilt/CMakeLists.txt`, conta como ausente e é compilada de novo; um processo que só a lê registra uma linha no log e volta para os artefatos pré-compilados.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Uma dependência sem uma receita `crossbind.build`, que não publica nenhuma compilação a partir do código-fonte, registra `using prebuilt` no log e não é recompilada.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**O iOS aplica as substituições na instalação dos pods:** o comando de preparação do podspec roda a recompilação e embute o xcframework. Depois de mudar `overrides` ou `without`, rode `pod install` de novo, já que uma compilação do Xcode sozinha mantém os artefatos anteriores.',
    "A library's recipe": 'A receita de uma biblioteca',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'O `crossbind.build.js` de uma biblioteca diz como baixar e compilar o código do upstream que ela encapsula; um app nunca escreve um. Nas bibliotecas do próprio crossbind, cada variante de plataforma tem um, em `extensions/<name>/<platform>/crossbind.build.js`, que importa ou estende a receita compartilhada em `extensions/<name>/base/build.mjs`. A compilação mescla os exports dele em `config.build` do `crossbind.config.js` ao lado.',
    'You need to': 'Você precisa',
    'Download an upstream tarball': 'Baixar um tarball do upstream',
    'Pass CMake or configure flags': 'Passar flags do CMake ou do configure',
    'Patch source files between the download and the build':
        'Aplicar patches em arquivos do código-fonte entre o download e a compilação',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`, ou `sourceReplaceList` por alvo em uma compilação `configure`',
    'Backport an upstream fix the pinned release lacks': 'Trazer uma correção do upstream que falta na versão fixada',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Comece pelo hook mais simples que funciona: a maioria das bibliotecas precisa só de `getURL`, `buildType` e `getBuildParams`. A zlib, a menor delas:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Uma compilação com autotools, como a do OpenSSL, nomeia o programa configure e passa flags por plataforma:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` aplica um patch no código-fonte extraído uma vez, para todos os alvos. Uma compilação `configure` também pode aplicar patches na cópia de cada alvo: `sourceReplaceList(target, depPaths)` roda depois que o código-fonte é copiado para o diretório de compilação do alvo, e os `paths` dele são relativos a esse diretório.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Todos os hooks, com os argumentos: [crossbind.build.js](/reference/config/crossbind-build/), e o `state` e o `target` que eles recebem: [Estado da compilação e alvos](/reference/config/build-state/). Para criar um pacote de biblioteca próprio: [Publicando uma biblioteca](/guide/publishing-a-library/).',
    'Anti-patterns': 'Antipadrões',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Substituir o executor da compilação por `build: async (state)` quando `getBuildParams` bastaria: você reimplementa o que o crossbind já faz. Substitua as flags primeiro.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Configurações de um projeto em `~/.crossbind/config.json`: esse arquivo é desta máquina, e a CI não o tem. Elas vão no `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Flags do Emscripten tanto em `targetSpecs` quanto em `getBuildParams`: escolha um lugar só.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Editar à mão o código-fonte extraído do upstream em vez de usar `replaceList`: um patch de `replaceList` se mantém entre atualizações de versão, uma edição à mão não.',
};
