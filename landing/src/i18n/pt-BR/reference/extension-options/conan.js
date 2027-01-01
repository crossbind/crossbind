// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Brazilian Portuguese, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'As opções de conan(), o que uma receita pode alcançar, conan.lock, tipos, licenças e limites.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` dá a um projeto os pacotes C e C++ do ConanCenter. Esta página lista do que ele precisa, o que uma receita pode alcançar, o arquivo de lock dele, os tipos que ele expõe, as licenças que ele informa e os limites dele.',
    Options: 'Opções',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` recebe os pacotes que `conan:` importa, cada um pelo nome de pacote dele no Conan:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Um valor é uma versão, um intervalo de versões do Conan ou `{ version, options, cmake }`. `options` contém opções que a receita define. `cmake` contém variáveis do CMake para o que a receita não oferece como opção, como `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Quando o projeto vincula o port da zlib, como fazem `gdal()` e `tiff()`, os pacotes que exigem a zlib são compilados com ele, na versão do port.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Uma biblioteca ou uma extensão que o projeto usa pode declarar pacotes próprios do mesmo jeito, como a feature `jpeg2000` da gdal declara o openjpeg. Cada pacote é instalado uma vez: a declaração do próprio projeto prevalece, senão a versão mais alta quando as opções concordam, o que uma linha diz; opções que diferem interrompem a compilação até o projeto declarar o pacote.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Uma opção que a receita não tem interrompe a compilação depois de `conan install`. Uma opção padrão que a receita descarta para um alvo, como a zlib descarta `fPIC` no Windows, é ignorada ali.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` indica um arquivo de cabeçalho no diretório de include do pacote, subdiretórios incluídos: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Importar um pacote que `conan({ … })` não declara faz a compilação falhar. Um pacote de que outro precisa, como a zlib sob a libpng, é compilado e vinculado de qualquer forma, e pode ser importado assim que é declarado.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Uma importação `conan:` em um projeto que não lista o conan interrompe a compilação, indicando `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` não é uma opção que você pode definir: todo pacote é vinculado estaticamente ao módulo.',
    Requirement: 'Requisito',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Com o executor Docker padrão, as compilações para web, Android e de addons de Linux e Windows não precisam de nada instalado: as imagens da toolchain trazem o Conan (2.33, a partir da família de imagens 1.0.11). Os pacotes de iOS e macOS são compilados no seu Mac com o Xcode em qualquer executor, então precisam do Conan 2.19 ou posterior e do CMake no `PATH` (`brew install conan` ou `pipx install conan`); uma versão do Conan mais antiga que o seu Xcode ainda aceita o clang dele. `crossbind doctor` diz se o `conan` do `PATH` aceita. A primeira compilação de um pacote precisa de rede, para o ConanCenter e para o código-fonte que a receita dele baixa.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Com `RUNNER=local`, as compilações para web precisam do Conan 2.19 ou posterior, do Emscripten e do CMake no `PATH`. Pacotes de Android, Linux e Windows são recusados ali: eles precisam do NDK, dos sysroots e do llvm-mingw das imagens.',
    'What a recipe can reach': 'O que uma receita pode alcançar',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Uma receita é Python e roda o próprio sistema de compilação do pacote. O crossbind mantém isso longe de todo o resto:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Cada `conan install` ganha um diretório de trabalho e uma home do Conan próprios, ambos excluídos quando ele termina. Plugins, hooks, remotes ou configurações que uma receita escreve ali nunca chegam à próxima instalação, e nenhum login em remote é levado adiante: os pacotes vêm do ConanCenter, o remote padrão do Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Com o padrão `RUNNER=docker`, o contêiner enxerga o armazenamento de pacotes e esse diretório de trabalho, não o seu projeto. O que ele devolve é verificado antes de qualquer cópia: nomes e nomes de bibliotecas precisam ser nomes simples, e todo caminho, seguindo os links, precisa ficar dentro da própria pasta do pacote no armazenamento.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Um define que uma receita declara para o código que a usa chega à sua compilação como um argumento, e só como um nome simples com um valor simples (letras, dígitos e `_`, e `. + - / , :` no valor); qualquer outro fica de fora, com um aviso.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'O próprio armazenamento é compartilhado e gravável: uma receita compilada para um projeto pode mudar o que outro projeto pega dele depois, como o script de compilação de um crate pode mudar o cache do registro do cargo. Exclua `~/.crossbind/cache/conan/store` para compilar todos os pacotes de novo.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'Com `CROSSBIND_RUNNER=docker-exec`, o conan roda no contêiner de longa duração que o executor inicia para o workspace.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Com `RUNNER=remote`, o conan roda no executor da imagem do pacote: o diretório de trabalho viaja, o código-fonte e as pastas de compilação ficam no executor, e os pacotes compilados voltam para o armazenamento local ([Compilações remotas](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Com `RUNNER=local`, e para iOS e macOS em qualquer executor, as receitas rodam na sua máquina com as suas permissões, como qualquer outra compilação no host.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'A primeira instalação escreve o `conan.lock` ao lado do `crossbind.config.js`. Ele fixa a versão e a revisão da receita de cada pacote: inclua-o no repositório. As instalações seguintes o seguem e adicionam as dependências que ele ainda não lista; exclua-o para resolver todas as versões de novo.',
    Types: 'Tipos',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Cada importação `conan:` é tipada por um módulo ambiente, `declare module 'conan:zlib/zlib.h'`, em `.crossbind/conan/types/`, que `@crossbind/typescript-config` inclui (veja [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'As declarações listam todas as funções do arquivo de cabeçalho que podem ser expostas, mesmo antes de o app importá-lo; só as importadas são incluídas na compilação. As `ignoredDeclarations` de um pacote continuam valendo.',
    Licenses: 'Licenças',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` lista todos os pacotes do Conan da compilação com a licença que a receita declara (a lista de uma receita como todas elas, unidas com `AND`), a URL e o SHA-256 do código-fonte que a receita baixa e os textos de licença que o pacote distribui. O SBOM o nomeia `pkg:conan/<package>@<version>`. Ele lê o que a última compilação instalou, então, em um checkout novo, compile primeiro; até lá, ele para com um erro em vez de deixar os pacotes de fora.',
    Limits: 'Limites',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Sem compilações WASI: o Conan não tem nenhum alvo WASI, então `-p wasi` para enquanto o conan estiver listado.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Uma receita que não compila para o Emscripten, o NDK, iOS, macOS, um sysroot de Linux ou o llvm-mingw faz a compilação falhar com o próprio erro do Conan. As opções da receita muitas vezes conseguem desativar a parte que falha.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'As compilações para web e React Native vinculam só as bibliotecas estáticas do próprio pacote: as bibliotecas do sistema e os frameworks da Apple que a receita dele pede não são adicionados, então um pacote que precisa de um deles ali interrompe a compilação nos símbolos dele.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Um arquivo de cabeçalho é exposto até onde os de uma biblioteca pré-compilada são ([Tipos de C++](/reference/bindings/cpp/)): APIs C são expostas, e funções variádicas como `gzprintf` quando importadas pelo nome; templates não.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Os pacotes vêm só do ConanCenter; outro remote, ou um login em um, não é suportado.',
};
