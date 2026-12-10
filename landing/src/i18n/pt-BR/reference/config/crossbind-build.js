// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Todos os exports do arquivo de hooks de compilação de um pacote, e quando a CLI chama cada um.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Um arquivo de quem cria o pacote: como buscar e compilar a biblioteca upstream que um pacote encapsula. Apps nunca o escrevem. A compilação mescla os exports dele em `config.build` do `crossbind.config.js` ao lado dele.',
    Shape: 'Formato',
    Source: 'Código-fonte',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'A URL do tarball upstream, que a CLI baixa e extrai em `state.config.paths.build`. `version` é o campo `nativeVersion` do `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Outras URLs https que servem o mesmo tarball. Quando o download de `getURL` falha, ou os bytes dele não batem com `sha256`, a CLI tenta estas em ordem. As linhas de licença e de SBOM continuam indicando `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'A soma de verificação do tarball que `getURL` retorna, verificada no download. As linhas de licença e de SBOM e o bloco de proveniência de um pacote `-bin` a tiram daqui, e um pacote que publica binários precisa dela.',
    'Build system': 'Sistema de compilação',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` roda as etapas de configuração e de compilação do CMake. `'configure'` roda `./configure && make`, para um projeto autotools, como faz [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Com `buildType: 'configure'`: o script de configuração a rodar. O do OpenSSL é `./Configure`, com C maiúsculo.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Com `buildType: 'configure'`: a etapa make dividida em fases, quando um único `make` não basta, já que o OpenSSL precisa de `make all` e depois `make install`.",
    'Tools and vendored copies': 'Ferramentas e cópias embutidas',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Só em um pacote `-bin`: o mapa das ferramentas dele. A partir dele, a compilação deriva os shims de comando do npm, `.npmignore`, `crossbind-bin.json` e a ferramenta multicall, e escreve `crossbind.provenance` e a licença composta no `package.json`. O esquema dele está em [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Código de terceiros que o upstream compila dentro do artefato, por plataforma, como os codecs internos da GDAL. `crossbind licenses` cria linhas de aviso e de SBOM a partir dele, com os textos de licença da árvore do código-fonte, que a compilação copia para `dist/licenses/<name>/`, para que um pacote instalado do npm ainda os tenha.',
    'Configure step': 'Etapa de configuração',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Flags `-D` extras do CMake, ou argumentos de `configure`. `target` é o alvo da compilação, `{ platform, arch, runtime, … }`; `depPaths`, os caminhos das dependências deste alvo, `depPaths.<libName>.header` e `.lib`; `ext`, `'so'` no Android e `'a'` nos demais; e `buildPath`, a pasta de compilação do alvo. Ramifique por `target.platform`, como `'wasm'`, `'android'` ou `'ios'`, e por `target.runtime`, `'st'` ou `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Variáveis de ambiente da compilação, como `CFLAGS`, `CXXFLAGS` e `LDFLAGS`, cada uma uma string `NAME=value`. Não é o `targetSpecs[].specs.env` do `crossbind.config.js`, que define o ambiente em que o código roda.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Bibliotecas adicionadas à linha de vinculação além das que `dependencies` vincula. Raramente necessário: a maioria das bibliotecas upstream declara as próprias.',
    'Changing the source': 'Alterando o código-fonte',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Altera o código-fonte extraído antes da configuração: `regex` é comparado com os arquivos que `paths` indica, globs relativos a `state.config.paths.build`, e substituído por `replacement`. A compilação wasm da GDAL condiciona um intrínseco de CPU assim, a do curl coloca no lugar a Fetch API do Emscripten, e a compilação Android do SQLite corrige o Makefile dele.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` como uma função, para uma regex ou uma substituição criada a partir do alvo e dos caminhos das dependências dele.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Diffs unificados contra o código-fonte publicado, com caminhos relativos à raiz dele, aplicados uma vez com `git apply` antes de `replaceList`, então o git precisa estar no `PATH`. Um patch que não se aplica interrompe a compilação, e adicionar, mudar ou remover um extrai o código-fonte de novo e recompila todos os alvos. `advisories` indica o que um patch corrige, para que o bot de dependências pare de relatar esses alertas contra a versão fixada. Um patch sai quando uma versão o inclui. A zlib, a jpegturbo e a expat trazem correções de segurança do upstream assim.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Arquivos copiados para a pasta de compilação antes da configuração, cada um para os caminhos que lista. A GDAL adiciona um `.cpp` vazio assim, o que faz o linker incluir arquivos-objeto que ele deixaria passar.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Arquivos distribuídos ao lado dos artefatos compilados, cada um para os caminhos que lista sob a pasta de saída. O OpenSSL distribui o pacote de CAs dele assim.',
    Lifecycle: 'Ciclo de vida',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Altera `state` uma vez, depois que a configuração carrega e antes de qualquer alvo compilar. A maioria dos pacotes nunca precisa disso.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Comandos rodados antes da etapa de configuração do CMake, como quando um projeto autotools gera de novo o script de configuração dele depois que `replaceList` o altera.',
    'How the CLI uses these hooks': 'Como a CLI usa esses hooks',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Para cada pacote de plataforma (`-wasm`, `-android`, `-ios` e os demais), a compilação:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Lê o `nativeVersion` do pacote no `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Chama `getURL(version)` para preencher `state.config.paths.build`, e depois cada um de `getMirrors(version)`, um de cada vez, enquanto um download falha ou não bate com o `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Compila: com `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; com `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Reúne os artefatos (`.a`, `include/`, …) em `state.config.paths.output`.',
};
