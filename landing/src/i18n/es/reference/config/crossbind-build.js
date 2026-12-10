// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Spanish, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Todas las exportaciones del archivo de hooks de compilación de un paquete, y cuándo llama la CLI a cada una.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Un archivo para quien crea paquetes: cómo descargar y compilar la biblioteca de upstream que envuelve un paquete. Las apps nunca lo escriben. La compilación combina sus exportaciones en el `config.build` del `crossbind.config.js` que está a su lado.',
    Shape: 'Forma',
    Source: 'Código fuente',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'La URL del tarball de upstream, que la CLI descarga y extrae en `state.config.paths.build`. `version` es el campo `nativeVersion` de `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Otras URL https que sirven el mismo tarball. Cuando la descarga desde `getURL` falla, o sus bytes no coinciden con `sha256`, la CLI prueba estas en orden. Las filas de licencia y de SBOM siguen nombrando `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'La suma de comprobación del tarball que devuelve `getURL`, comprobada al descargar. Las filas de licencia y de SBOM y el bloque de procedencia de un paquete `-bin` la toman de aquí, y un paquete que publica binarios la necesita.',
    'Build system': 'Sistema de compilación',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` ejecuta los pasos de configuración y compilación de CMake. `'configure'` ejecuta `./configure && make`, para un proyecto de autotools, como hace [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Con `buildType: 'configure'`: el script de configuración que se ejecuta. El de OpenSSL es `./Configure`, con C mayúscula.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Con `buildType: 'configure'`: el paso de make dividido en fases, cuando un solo `make` no basta, como OpenSSL necesita `make all` y después `make install`.",
    'Tools and vendored copies': 'Herramientas y copias incorporadas',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Solo en un paquete `-bin`: el mapa de sus herramientas. A partir de él, la compilación deriva los shims de comandos de npm, `.npmignore`, `crossbind-bin.json` y la herramienta multicall, y escribe `crossbind.provenance` y la licencia compuesta en `package.json`. Su esquema está en [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Código de terceros que el upstream compila dentro del artefacto, por plataforma, como los códecs integrados de GDAL. `crossbind licenses` crea con ellos filas de avisos y de SBOM, con los textos de licencia del árbol de código fuente, que la compilación copia a `dist/licenses/<name>/`, para que un paquete instalado desde npm los siga teniendo.',
    'Configure step': 'Paso de configuración',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Flags `-D` adicionales de CMake, o argumentos de `configure`. `target` es el destino de compilación, `{ platform, arch, runtime, … }`; `depPaths`, las rutas de las dependencias de este destino, `depPaths.<libName>.header` y `.lib`; `ext`, `'so'` en Android y `'a'` en el resto; y `buildPath`, la carpeta de compilación del destino. Ramifica según `target.platform`, como `'wasm'`, `'android'` o `'ios'`, y según `target.runtime`, `'st'` o `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Variables de entorno de la compilación, como `CFLAGS`, `CXXFLAGS` y `LDFLAGS`, cada una un string `NAME=value`. No es el `targetSpecs[].specs.env` de `crossbind.config.js`, que define el entorno en el que se ejecuta el código.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Bibliotecas añadidas a la línea de enlazado además de las que enlazan las `dependencies`. Rara vez hace falta: la mayoría de las bibliotecas de upstream declaran las suyas.',
    'Changing the source': 'Cambiar el código fuente',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Cambia el código fuente extraído antes de la configuración: `regex` se compara con los archivos que nombra `paths`, globs relativos a `state.config.paths.build`, y se sustituye por `replacement`. La compilación wasm de GDAL condiciona así un intrínseco de CPU, la de curl pone en su lugar la Fetch API de Emscripten, y la compilación de Android de SQLite corrige su Makefile.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` como función, para una regex o un reemplazo construidos a partir del destino y de las rutas de sus dependencias.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Diffs unificados contra el código fuente publicado, con rutas relativas a su raíz, aplicados una vez con `git apply` antes de `replaceList`, así que git tiene que estar en el `PATH`. Un parche que no se aplica detiene la compilación, y añadir, cambiar o quitar uno vuelve a extraer el código fuente y recompila todos los destinos. `advisories` nombra lo que corrige un parche, para que el bot de dependencias deje de notificar esos avisos de seguridad contra la versión fijada. Un parche se retira cuando una versión lo incluye. zlib, jpegturbo y expat llevan así correcciones de seguridad de upstream.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Archivos copiados a la carpeta de compilación antes de la configuración, cada uno a las rutas que enumera. GDAL añade así un `.cpp` vacío, que hace que el enlazador incluya archivos objeto que de otro modo omitiría.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Archivos que se distribuyen junto a los artefactos compilados, cada uno en las rutas que enumera dentro de la carpeta de salida. OpenSSL distribuye así su conjunto de certificados de CA.',
    Lifecycle: 'Ciclo de vida',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Cambia `state` una vez, después de cargar la configuración y antes de compilar ningún destino. La mayoría de los paquetes nunca lo necesitan.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Comandos que se ejecutan antes del paso de configuración de CMake, como cuando un proyecto de autotools regenera su script de configuración después de que `replaceList` lo cambie.',
    'How the CLI uses these hooks': 'Cómo usa la CLI estos hooks',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Para cada paquete de plataforma (`-wasm`, `-android`, `-ios` y los demás), la compilación:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Lee el `nativeVersion` del paquete en `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Llama a `getURL(version)` para llenar `state.config.paths.build`, y después a cada uno de `getMirrors(version)` por turno mientras una descarga falla o no coincide con el `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Lo compila: con `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; con `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Reúne los artefactos (`.a`, `include/`, …) en `state.config.paths.output`.',
};
