// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Spanish, keyed by its English.
export default {
    'crossbind ports': 'Ports de crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Usa una biblioteca de C o C++ precompilada desde npm: instálala por plataforma, enumérala e importa sus archivos de encabezado.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        'Hay 16 bibliotecas nativas publicadas como paquetes precompilados de npm: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF y más. Instala el paquete de cada plataforma a la que apuntas, enuméralo en `crossbind.config.js` e importa los propios archivos de encabezado de la biblioteca.',
    'Install, list, import': 'Instala, enumera, importa',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Instala el paquete para tu plataforma y enumera su configuración en `dependencies`. Tu compilación solo compila los bindings de los archivos de encabezado que importas, y enlaza la biblioteca precompilada.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'La ruta después de `@crossbind/port-gdal/` es relativa a la carpeta de includes de la biblioteca: `@crossbind/port-gdal/gdal.h` es el propio `gdal.h` de GDAL. Solo se expone lo que importas; consulta [qué expone el archivo de encabezado de una biblioteca](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Metapaquete y variantes de plataforma',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Cada biblioteca es una familia. El metapaquete, `@crossbind/port-gdal`, contiene la receta y los metadatos de licencia, y da el nombre con el que importas los archivos de encabezado; todos los paquetes de plataforma dependen de él. Instala y enumera los paquetes de plataforma para los que compilas: cada compilación enlaza el de su destino. Una app de React Native enumera dos:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'La receta, los metadatos de licencia y el nombre de los archivos de encabezado. Se instala con todas las variantes.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Bibliotecas wasm32, `st` y `mt`, para el navegador, Node.js y edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Bibliotecas arm64-v8a y x86_64, para [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Bibliotecas de dispositivo y simulador como xcframework, para [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliotecas arm64 y x64, para [complementos de Node.js](/guide/node/#addon), [Electron](/guide/electron/) y [ejecutables nativos](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Bibliotecas `wasm32-wasip3`, para comandos y componentes [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Complementos de Node-API precompilados: Node.js sin nada que compilar.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Las herramientas de línea de comandos upstream, como comandos de npm que se ejecutan en wasmtime.',
    Licenses: 'Licencias',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'El campo `license` de npm de un port es la licencia de la biblioteca que envuelve, y cada paquete de plataforma incluye el texto de su licencia como `LICENSE` (el de GDAL, también los de las bibliotecas que incorpora, en `dist/licenses/`). Los paquetes no traen archivo de avisos ni SBOM: genéralos para lo que enlaza tu compilación con `crossbind licenses --notices --sbom`, que también señala las licencias copyleft, como la LGPL de GEOS y libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Tu propia biblioteca se puede publicar de la misma forma: consulta [Publicar paquetes](/guide/publishing/).',
    'The catalog': 'El catálogo',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[El catálogo](/ports/) enumera cada biblioteca con su versión upstream y su licencia. La página de cada biblioteca tiene los comandos de instalación para cada plataforma y, donde las hay, apps en vivo que se ejecutan en el navegador, ejemplos resueltos y herramientas de línea de comandos.',
    'Nothing to build': 'Nada que compilar',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dos tipos de paquete no necesitan una compilación de crossbind. Cada port tiene un paquete `-standalone-napi` para Node.js: npm instala el complemento precompilado para tu equipo, y el paquete exporta cada función, clase y constante de los archivos de encabezado públicos ([Node.js](/guide/node/#addon)). Para {count} ports, un paquete `-standalone-wasi` publica las herramientas de línea de comandos upstream como comandos de npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) que se ejecutan en wasmtime ([Ejecutables](/guide/executables/#tools)). Ambos incluyen un SBOM y un campo `license` que cubre todo lo enlazado.',
    'Rebuilding from source': 'Recompilar desde el código fuente',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Para cambiar la versión, un flag o un parche de un port, añade `crossbind.overrides.js` junto a tu configuración. crossbind entonces recompila esa dependencia desde el código fuente en `.crossbind/deps/` para cada plataforma que compilas, y la enlaza en su lugar.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` recompila una vez sin el archivo. iOS aplica las sobrescrituras en `pod install`, así que vuelve a ejecutarlo después de cambiarlas.',
};
