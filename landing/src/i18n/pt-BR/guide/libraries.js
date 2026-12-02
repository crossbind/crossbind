// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Brazilian Portuguese, keyed by its English.
export default {
    'crossbind ports': 'Ports do crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Use uma biblioteca C ou C++ pré-compilada do npm: instale-a por plataforma, liste-a e importe os arquivos de cabeçalho dela.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 bibliotecas nativas são publicadas como pacotes pré-compilados no npm: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF e mais. Instale o pacote de cada plataforma-alvo, liste-o no `crossbind.config.js` e importe os próprios arquivos de cabeçalho da biblioteca.',
    'Install, list, import': 'Instale, liste, importe',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Instale o pacote da sua plataforma e liste a configuração dele em `dependencies`. A sua compilação compila só os bindings dos arquivos de cabeçalho que você importa e vincula a biblioteca pré-compilada.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'O caminho depois de `@crossbind/port-gdal/` é relativo à pasta de include da biblioteca: `@crossbind/port-gdal/gdal.h` é o próprio `gdal.h` da GDAL. Só o que você importa é exposto; veja [o que o arquivo de cabeçalho de uma biblioteca expõe](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Metapacote e variantes de plataforma',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Cada biblioteca é uma família. O metapacote, `@crossbind/port-gdal`, guarda a receita e os metadados de licença e dá o nome pelo qual você importa os arquivos de cabeçalho; todo pacote de plataforma depende dele. Instale e liste os pacotes das plataformas para as quais você compila: cada compilação vincula o do alvo dela. Um app React Native lista dois:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'A receita, os metadados de licença e o nome dos arquivos de cabeçalho. Instalado com todas as variantes.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Bibliotecas wasm32, `st` e `mt`, para o navegador, o Node.js e o edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Bibliotecas arm64-v8a e x86_64, para [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Bibliotecas de dispositivo e simulador como um xcframework, para [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliotecas arm64 e x64, para [addons de Node.js](/guide/node/#addon), [Electron](/guide/electron/) e [executáveis nativos](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Bibliotecas `wasm32-wasip3`, para comandos e componentes [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addons de Node-API pré-compilados: Node.js sem nada para compilar.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'As ferramentas de linha de comando upstream, como comandos do npm que rodam no wasmtime.',
    Licenses: 'Licenças',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'O campo `license` de um port no npm é a licença da biblioteca encapsulada, e cada pacote de plataforma inclui o texto da licença dela como `LICENSE` (o da GDAL, também os das bibliotecas que ela compila junto, em `dist/licenses/`). Os pacotes não trazem arquivo de avisos nem SBOM: gere-os para o que a sua compilação vincula com `crossbind licenses --notices --sbom`, que também sinaliza licenças copyleft como a LGPL do GEOS e da libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'A sua própria biblioteca pode ser publicada do mesmo jeito: veja [Publicação de pacotes](/guide/publishing/).',
    'The catalog': 'O catálogo',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[O catálogo](/ports/) lista todas as bibliotecas com a versão upstream e a licença de cada uma. A página de cada biblioteca tem os comandos de instalação para todas as plataformas e, quando existem, apps ao vivo que rodam no navegador, exemplos práticos e ferramentas de linha de comando.',
    'Nothing to build': 'Nada para compilar',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dois tipos de pacote não precisam de compilação do crossbind. Todo port tem um pacote `-standalone-napi` para Node.js: o npm instala o addon pré-compilado para a sua máquina, e o pacote exporta todas as funções, classes e constantes dos arquivos de cabeçalho públicos ([Node.js](/guide/node/#addon)). Para {count} ports, um pacote `-standalone-wasi` publica as ferramentas de linha de comando upstream como comandos do npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) que rodam no wasmtime ([Executáveis](/guide/executables/#tools)). Os dois incluem um SBOM e um campo `license` que cobre tudo o que está vinculado.',
    'Rebuilding from source': 'Recompilando a partir do código-fonte',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Para mudar a versão, uma flag ou um patch de um port, adicione `crossbind.overrides.js` ao lado da sua configuração. O crossbind então recompila essa dependência a partir do código-fonte em `.crossbind/deps/` para cada plataforma que você compila e a vincula no lugar da pré-compilada.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` recompila uma vez sem o arquivo. O iOS lê as substituições no `pod install`, então rode-o de novo depois de mudá-las.',
};
