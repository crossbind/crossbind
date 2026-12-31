// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Spanish, keyed by its English.
export default {
    'Prebuilt libraries': 'Bibliotecas precompiladas',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Usa una biblioteca C o C++ precompilada de npm: añádela, importa sus archivos de encabezado.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '16 bibliotecas nativas están publicadas como paquetes npm precompilados: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF y más. `crossbind add` instala una con su paquete para cada plataforma que compilas y la incluye en `crossbind.config.js`; después importa los archivos de encabezado propios de la biblioteca.',
    'Add, import': 'Añadir, importar',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` instala la biblioteca con sus paquetes para las plataformas que compila el proyecto, web, Android e iOS salvo que `-p` nombre otras, y la incluye en `extensions`. Tu compilación solo compila los bindings de los archivos de encabezado que importas y enlaza la biblioteca precompilada.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'La ruta después de `@crossbind/extension-gdal/` es relativa a la carpeta de includes de la biblioteca: `@crossbind/extension-gdal/gdal.h` es el propio `gdal.h` de GDAL. Solo se expone lo que importas; consulta [qué expone el archivo de encabezado de una biblioteca](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Metapaquete y variantes de plataforma',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Cada biblioteca es una familia. El metapaquete, `@crossbind/extension-gdal`, contiene la receta y los metadatos de licencia, da el nombre con el que importas los archivos de encabezado y es lo que incluye tu configuración; cada paquete de plataforma depende de él. Cada compilación enlaza el paquete de plataforma de su destino: `-p` instala los de otras plataformas, y una compilación para una plataforma cuyo paquete falta se detiene y lo nombra.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'La receta, los metadatos de licencia, el nombre de los archivos de encabezado y lo que incluye tu configuración. Se instala con cada variante.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Bibliotecas wasm32, `st` y `mt`, para el navegador, Node.js y edge.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Bibliotecas arm64-v8a y x86_64, y armeabi-v7a para televisores, para [Apps](/guide/apps/) y [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Bibliotecas de dispositivo y simulador, para [Apps](/guide/apps/) y [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Bibliotecas arm64 y x64, para [Apps](/guide/apps/) (excepto `-linuxmusl`), [complementos de Node.js](/guide/node/#addon), [Electron](/guide/electron/) y [ejecutables nativos](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Bibliotecas `wasm32-wasip3`, para comandos y componentes [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Complementos de Node-API precompilados: Node.js sin nada que compilar.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Las herramientas de línea de comandos upstream, como comandos de npm que se ejecutan en wasmtime.',
    Licenses: 'Licencias',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'El campo `license` de npm de una biblioteca es su licencia upstream, y cada paquete de plataforma incluye el texto de su licencia como `LICENSE` (el de GDAL, también los de las bibliotecas que incorpora, en `dist/licenses/`). Los paquetes no traen archivo de avisos ni SBOM: genéralos para lo que enlaza tu compilación con `crossbind licenses --notices --sbom`, que también señala las licencias copyleft, como la LGPL de GEOS y libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Tu propia biblioteca se puede publicar de la misma forma: consulta [Publicar paquetes](/guide/publishing-a-library/).',
    'The catalog': 'El catálogo',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[El catálogo](/extensions/#libraries) enumera cada biblioteca con su versión upstream y su licencia. La página de cada biblioteca tiene los comandos de instalación para cada plataforma y, donde las hay, apps en vivo que se ejecutan en el navegador, ejemplos resueltos y herramientas de línea de comandos.',
    'Nothing to build': 'Nada que compilar',
    'Two kinds of package need no crossbind build. Every library has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dos tipos de paquete no necesitan una compilación de crossbind. Cada biblioteca tiene un paquete `-standalone-napi` para Node.js: npm instala el complemento precompilado para tu equipo, y el paquete exporta cada función, clase y constante de los archivos de encabezado públicos ([Node.js](/guide/node/#addon)). Para {count} bibliotecas, un paquete `-standalone-wasi` publica las herramientas de línea de comandos upstream como comandos de npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) que se ejecutan en wasmtime ([Ejecutables](/guide/executables/#tools)). Ambos incluyen un SBOM y un campo `license` que cubre todo lo enlazado.',
    'Rebuilding from source': 'Recompilar desde el código fuente',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Las features de una biblioteca activan lo que su precompilado deja fuera, o desactivan lo que tiene: `gdal({ features: { jpeg2000: true, curl: false } })`. Una biblioteca a la que se piden features distintas de las de su precompilado, o nombrada en `overrides` para cambiar su versión, un flag o un parche, se recompila desde el código fuente en `.crossbind/deps/` para cada plataforma que compilas y se enlaza en su lugar.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` deja fuera una biblioteca en cualquier lugar donde el grafo la enlace. `overrides` y `without` se leen solo en el proyecto que se compila, y detienen la publicación de una biblioteca que los tenga. `crossbind build --rebuild-deps <names>` recompila una vez sin una sobrescritura. iOS recoge las sobrescrituras en `pod install`, así que ejecútalo de nuevo después de cambiarlas.',
};
