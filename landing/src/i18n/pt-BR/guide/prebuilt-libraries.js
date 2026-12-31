// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Prebuilt libraries': 'Bibliotecas pré-compiladas',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Use uma biblioteca C ou C++ pré-compilada do npm: adicione-a, importe os arquivos de cabeçalho dela.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '16 bibliotecas nativas são publicadas como pacotes npm pré-compilados: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF e outras. `crossbind add` instala uma com o pacote dela para cada plataforma que você compila e a lista em `crossbind.config.js`; depois, importe os arquivos de cabeçalho da própria biblioteca.',
    'Add, import': 'Adicionar, importar',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` instala a biblioteca com os pacotes dela para as plataformas que o projeto compila, web, Android e iOS a menos que `-p` nomeie outras, e a lista em `extensions`. Sua compilação compila só os bindings dos arquivos de cabeçalho que você importa e vincula a biblioteca pré-compilada.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'O caminho depois de `@crossbind/extension-gdal/` é relativo à pasta de include da biblioteca: `@crossbind/extension-gdal/gdal.h` é o próprio `gdal.h` da GDAL. Só o que você importa é exposto; veja [o que o arquivo de cabeçalho de uma biblioteca expõe](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Metapacote e variantes de plataforma',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Cada biblioteca é uma família. O metapacote, `@crossbind/extension-gdal`, contém a receita e os metadados de licença, dá o nome pelo qual você importa os arquivos de cabeçalho e é o que sua configuração lista; cada pacote de plataforma depende dele. Cada compilação vincula o pacote de plataforma do seu alvo: `-p` instala os de outras plataformas, e uma compilação para uma plataforma cujo pacote falta para, nomeando-o.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'A receita, os metadados de licença, o nome dos arquivos de cabeçalho e o que sua configuração lista. Instalado com cada variante.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Bibliotecas wasm32, `st` e `mt`, para o navegador, o Node.js e o edge.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Bibliotecas arm64-v8a e x86_64, e armeabi-v7a para TVs, para [Apps](/guide/apps/) e [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Bibliotecas de dispositivo e simulador, para [Apps](/guide/apps/) e [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliotecas arm64 e x64, para [Apps](/guide/apps/) (exceto `-linuxmusl`), [addons de Node.js](/guide/node/#addon), [Electron](/guide/electron/) e [executáveis nativos](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Bibliotecas `wasm32-wasip3`, para comandos e componentes [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addons de Node-API pré-compilados: Node.js sem nada para compilar.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'As ferramentas de linha de comando upstream, como comandos do npm que rodam no wasmtime.',
    Licenses: 'Licenças',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'O campo `license` de uma biblioteca no npm é a licença upstream dela, e cada pacote de plataforma inclui o texto da licença dela como `LICENSE` (o da GDAL, também os das bibliotecas que ela compila junto, em `dist/licenses/`). Os pacotes não trazem arquivo de avisos nem SBOM: gere-os para o que a sua compilação vincula com `crossbind licenses --notices --sbom`, que também sinaliza licenças copyleft como a LGPL do GEOS e da libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'A sua própria biblioteca pode ser publicada do mesmo jeito: veja [Publicação de pacotes](/guide/publishing-a-library/).',
    'The catalog': 'O catálogo',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[O catálogo](/extensions/#libraries) lista todas as bibliotecas com a versão upstream e a licença de cada uma. A página de cada biblioteca tem os comandos de instalação para todas as plataformas e, quando existem, apps ao vivo que rodam no navegador, exemplos práticos e ferramentas de linha de comando.',
    'Nothing to build': 'Nada para compilar',
    'Two kinds of package need no crossbind build. Every library has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dois tipos de pacote não precisam de compilação do crossbind. Toda biblioteca tem um pacote `-standalone-napi` para Node.js: o npm instala o addon pré-compilado para a sua máquina, e o pacote exporta todas as funções, classes e constantes dos arquivos de cabeçalho públicos ([Node.js](/guide/node/#addon)). Para {count} bibliotecas, um pacote `-standalone-wasi` publica as ferramentas de linha de comando upstream como comandos do npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) que rodam no wasmtime ([Executáveis](/guide/executables/#tools)). Os dois incluem um SBOM e um campo `license` que cobre tudo o que está vinculado.',
    'Rebuilding from source': 'Recompilando a partir do código-fonte',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'As features de uma biblioteca ativam o que o pré-compilado dela deixa de fora, ou desativam o que ele tem: `gdal({ features: { jpeg2000: true, curl: false } })`. Uma biblioteca da qual se pedem features diferentes das do pré-compilado dela, ou nomeada em `overrides` para mudar a versão, uma flag ou um patch, é recompilada a partir do código-fonte em `.crossbind/deps/` para cada plataforma que você compila, e vinculada no lugar.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` deixa uma biblioteca de fora onde quer que o grafo a vincule. `overrides` e `without` são lidos só no projeto que está sendo compilado, e interrompem a publicação de uma biblioteca que os tenha. `crossbind build --rebuild-deps <names>` recompila uma vez sem uma substituição. O iOS aplica as substituições no `pod install`, então execute-o de novo depois de mudá-las.',
};
