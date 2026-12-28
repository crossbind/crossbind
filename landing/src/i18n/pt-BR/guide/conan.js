// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Brazilian Portuguese, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Importe uma biblioteca C ou C++ do ConanCenter com o esquema conan:, compilada a partir do código-fonte pelo crossbind.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Declare um pacote do ConanCenter em `conan({ … })` em `crossbind.config.js` e importe os arquivos de cabeçalho dele com o prefixo `conan:`. O crossbind compila o pacote a partir do código-fonte, vincula-o estaticamente e expõe o arquivo de cabeçalho como o de uma biblioteca pré-compilada.',
    'What you need': 'Do que você precisa',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Com o executor Docker padrão, as compilações para web, Android, Linux e Windows não precisam de nada instalado: as imagens trazem o Conan. Os pacotes de iOS e macOS são compilados no seu Mac com o Xcode em qualquer executor, então precisam do Conan 2.19 ou posterior e do CMake no `PATH`. A primeira compilação de um pacote precisa de rede.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Com `RUNNER=local`, as compilações para web precisam do Conan 2.19 ou posterior, do Emscripten e do CMake no `PATH`; pacotes de Android, Linux e Windows não podem ser compilados ali.',
    'Declare the package': 'Declare o pacote',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` instala o conan e o lista; a chamada dele contém o que `conan:` importa. A chave é o nome do pacote do Conan; o valor é uma versão, um intervalo de versões do Conan ou `{ version, options }` com as opções da receita como strings, números ou booleanos.',
    '`shared` cannot be set: every package links statically.':
        '`shared` não pode ser definido: todo pacote é vinculado estaticamente.',
    'Import a header': 'Importe um arquivo de cabeçalho',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` nomeia um arquivo de cabeçalho na pasta include do pacote, subpastas incluídas: `conan:libxml2/libxml/parser.h`. Importar um pacote que `conan({ … })` não declara faz a compilação falhar. Um pacote que outro exige (zlib sob libpng) é compilado e vinculado de qualquer forma; declare-o para importá-lo também. Uma biblioteca que seu projeto lista também pode declarar pacotes ao conan: cada um é compilado uma vez, como seu projeto o declara, senão na versão mais alta em que as opções concordam.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'O arquivo de cabeçalho é exposto como qualquer [arquivo de cabeçalho de biblioteca](/guide/cpp/#imports). Sem um bundler, o Node.js resolve as importações `conan:` pelos hooks que o `crossbind build -o node` escreve ([Node.js](/guide/node/)).',
    'Through your own header': 'Por meio do seu próprio arquivo de cabeçalho',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'Os arquivos de cabeçalho de todos os pacotes estão no seu caminho de include nativo, então o seu próprio arquivo de cabeçalho pode usá-los. É também assim que se alcança o que não pode ser exposto diretamente, como templates e bibliotecas só de arquivos de cabeçalho:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Uma exceção lançada dentro de um pacote, como o `fmt::format_error` da libfmt, chega ao seu `catch`. O seu código-fonte é compilado com os defines que uma receita declara para quem a usa, como o `CURL_STATICLIB` da libcurl no Windows.',
    'React Native and Node.js': 'React Native e Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'As mesmas importações funcionam em um app React Native no Android e no iOS. Os pacotes de Android são compilados para o nível de API 33: em um app com um `minSdkVersion` menor, um pacote que chama uma função mais nova da libc falha na vinculação. Os pacotes de iOS são compilados para o iOS 15.1, dispositivo e simulador, e o pod `react-native-crossbind` vincula as bibliotecas estáticas deles; o Metro lê os arquivos de cabeçalho do Android para arm64-v8a, então esses pacotes são compilados mesmo para um app que compila só x86_64. A compilação nativa instala os pacotes antes de o Metro empacotar as pontes, e um servidor do Metro iniciado antes dessa primeira compilação os encontra assim que são preparados.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'Um [addon de Node.js](/guide/node/#addon) para macOS, Linux ou Windows vincula os pacotes do alvo dele, com as bibliotecas do sistema que as receitas deles pedem. Os símbolos deles ficam dentro do addon, então nunca entram em conflito com a zlib e o OpenSSL que o Node.js exporta.',
    'What a build does': 'O que uma compilação faz',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Os pacotes são instalados quando uma compilação começa: o `buildStart` do Vite e do Rollup, o `beforeRun` e o `watchRun` do Webpack e do Rspack, o `crossbind build` e a compilação Gradle ou Xcode de um app React Native rodam, cada um, `conan install` para cada alvo de produção de que precisam, com um perfil que o crossbind escreve a partir da própria toolchain:',
    Target: 'Alvo',
    Built: 'Compilado',
    With: 'Com',
    wasm: 'wasm',
    'in the web image': 'na imagem web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        'o `emcc` da imagem, `-fwasm-exceptions -msimd128`, `-pthread` em `mt`, `-sMEMORY64=1` em wasm64',
    Android: 'Android',
    'in the android image': 'na imagem android',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'o NDK dela, pela toolchain CMake do próprio NDK, nível de API 33 e `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'no seu Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'o clang e as ferramentas de arquivamento de `/Applications/Xcode.app`, arm64, iOS 15.1 e `libc++`',
    'Linux addons': 'Addons de Linux',
    'in the linux image': 'na imagem linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang com o sysroot da glibc 2.28 ou da musl, com `libc++`, `-fPIC` e `-pthread`',
    'macOS addons': 'Addons de macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'o clang que o `xcode-select` escolhe, para macOS 11.0, com `libc++` e `-pthread`',
    'Windows addons': 'Addons de Windows',
    'in the windows image': 'na imagem windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang do llvm-mingw, com `libc++` e `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Cada um corresponde aos arquivos das bibliotecas do próprio crossbind, e todo pacote é vinculado estaticamente. Em um Mac, o Conan encontra `ar`, `nm`, `ranlib` e `strip` do Xcode antes de quaisquer outros no seu `PATH`, como as binutils do Homebrew, cujos arquivos o linker da Apple não consegue ler, e o CMake e o pkg-config deixam de fora o que o Homebrew e o MacPorts instalaram.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'O ConanCenter não publica binários para essas toolchains, então a primeira compilação de um pacote o compila a partir do código-fonte, mais devagar na imagem android, que roda emulada no Apple silicon. O crossbind copia cada pacote para `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, a estrutura de uma biblioteca pré-compilada, e o vincula como uma. Os pacotes compilados ficam em `~/.crossbind/cache/conan/store`, compartilhados por todos os projetos (`~/.crossbind/cache/conan-local/store` para iOS, macOS e `RUNNER=local`). Um alvo reinstala só quando mudam os pacotes declarados ao conan, a toolchain ou `conan.lock`. Uma compilação de depuração vincula os arquivos da compilação de produção. Quando os cabeçalhos de um pacote mudam com `NDEBUG`, como os do joltphysics, essa compilação também compila o seu código com `NDEBUG` e avisa. Nesse caso, `assert()` fica desativado: um arquivo que precise dele coloca `#undef NDEBUG` e `#include <cassert>` depois dos cabeçalhos do pacote.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Cada instalação escreve o log completo do Conan em `.crossbind/conan/logs/<target>.log`; uma que falha também imprime o final dele.',
    'What a recipe can reach': 'O que uma receita pode alcançar',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Uma receita é código Python que roda o próprio sistema de compilação do pacote, então o crossbind a isola até onde o executor permite:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Cada `conan install` ganha um diretório de trabalho e uma home do Conan próprios, excluídos quando ele termina: plugins, hooks, remotes ou configurações que uma receita escreve nunca chegam à próxima instalação.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'No executor Docker padrão, o contêiner enxerga o armazenamento de pacotes e esse diretório de trabalho, não o seu projeto, e todo caminho que ele devolve é verificado antes de qualquer coisa ser copiada. Um [executor remoto](/guide/remote-builds/) devolve só os pacotes compilados.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'O armazenamento é compartilhado e gravável, então uma receita compilada para um projeto pode mudar o que outro pega dele depois. Exclua `~/.crossbind/cache/conan/store` para compilar todos os pacotes de novo.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Com `RUNNER=local`, e para iOS e macOS em qualquer executor, as receitas rodam na sua máquina com as suas permissões.',
    'The lockfile': 'O lockfile',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'A primeira instalação escreve o `conan.lock` ao lado do `crossbind.config.js`. Ele fixa a versão e a revisão da receita de cada pacote: inclua-o no repositório. As instalações seguintes o seguem; exclua-o para resolver todas as versões de novo.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Cada importação `conan:` ganha tipos de uma declaração em `.crossbind/conan/types/`, que o `@crossbind/typescript-config` inclui; um tsconfig com o próprio `include` precisa de `.crossbind/conan/types/**/*.d.ts` nele. Os tipos listam todas as funções do arquivo de cabeçalho, mas só as que você importa são compiladas.',
    Licenses: 'Licenças',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` lista todos os pacotes do Conan da compilação com a licença, o código-fonte e os textos de licença de cada um. Ele lê o que a última compilação instalou, então, em um checkout novo, compile primeiro ([CLI](/reference/cli/licenses/)).',
    Limits: 'Limites',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Sem WASI: o Conan não tem alvo WASI, então `crossbind build -p wasi` para enquanto o conan estiver listado.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Uma receita que não compila para o Emscripten, o NDK, iOS, macOS, um sysroot de Linux ou o llvm-mingw falha com o próprio erro do Conan; as opções dela muitas vezes conseguem desativar a parte que falha.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'As compilações para web e React Native vinculam só as bibliotecas estáticas do próprio pacote: as bibliotecas do sistema e os frameworks da Apple que a receita pede não são adicionados.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Um arquivo de cabeçalho é exposto até onde o de uma biblioteca pré-compilada é: APIs C são expostas, funções variádicas quando importadas pelo nome, e templates não.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Os pacotes vêm só do ConanCenter; outro remote, ou um login em um, não é suportado.',
};
