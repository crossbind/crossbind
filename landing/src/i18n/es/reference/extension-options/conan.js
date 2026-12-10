// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Spanish, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Las opciones de conan(), lo que puede alcanzar una receta, conan.lock, los tipos, las licencias y los límites.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` da a un proyecto los paquetes de C y C++ de ConanCenter. Esta página enumera lo que necesita, lo que puede alcanzar una receta, su lockfile, los tipos que expone, las licencias que informa y sus límites.',
    Options: 'Opciones',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` admite los paquetes de las importaciones `conan:`, cada uno por su nombre de paquete de Conan:',
    'A value is a version, a Conan version range, or `{ version, options }` with options the recipe defines.':
        'Un valor es una versión, un rango de versiones de Conan, o `{ version, options }` con opciones que define la receta.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Una biblioteca o una extensión que usa el proyecto puede declarar paquetes propios de la misma forma, como la feature `jpeg2000` de gdal declara openjpeg. Cada paquete se instala una vez: tiene prioridad la declaración del propio proyecto; si no, la versión más alta cuando coinciden sus opciones, lo que indica una línea; unas opciones que difieren detienen la compilación hasta que el proyecto declara el paquete.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Una opción que la receta no tiene detiene la compilación después de `conan install`. Una opción predeterminada que la receta elimina para un destino, como zlib elimina `fPIC` en Windows, se omite allí.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` nombra un archivo de encabezado dentro del directorio include del paquete, subdirectorios incluidos: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Importar un paquete que `conan({ … })` no declara hace fallar la compilación. Un paquete que requiere otro, como zlib bajo libpng, se compila y se enlaza de todos modos, y se puede importar una vez declarado.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Una importación `conan:` en un proyecto que no incluye conan detiene la compilación, nombrando `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` no es una opción que puedas definir: cada paquete se enlaza estáticamente en el módulo.',
    Requirement: 'Requisitos',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Con el ejecutor de Docker predeterminado, las compilaciones para la web, Android y los complementos de Linux y Windows no necesitan nada instalado: las imágenes de la cadena de herramientas traen Conan (2.33, desde la familia de imágenes 1.0.11). Los paquetes de iOS y macOS se compilan en tu Mac con Xcode en cualquier ejecutor, así que necesitan Conan 2.19 o posterior y CMake en el `PATH` (`brew install conan`, o `pipx install conan`); una versión de Conan anterior a tu Xcode sigue aceptando su clang. `crossbind doctor` indica si el `conan` del `PATH` lo hace. La primera compilación de un paquete necesita red, para ConanCenter y el código fuente que descarga su receta.',
    "Under `RUNNER=LOCAL`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Con `RUNNER=LOCAL`, las compilaciones web necesitan Conan 2.19 o posterior, Emscripten y CMake en el `PATH`. Allí se rechazan los paquetes de Android, Linux y Windows: necesitan el NDK, los sysroots y llvm-mingw de las imágenes.',
    'What a recipe can reach': 'A qué puede llegar una receta',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Una receta es Python, y ejecuta el propio sistema de compilación del paquete. crossbind lo mantiene apartado de todo lo demás:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Cada `conan install` recibe un directorio de trabajo y un Conan home propios, que se eliminan ambos al terminar. Los plugins, hooks, remotos o ajustes que escriba allí una receta nunca llegan a la siguiente instalación, y no se conserva ningún inicio de sesión en un remoto: los paquetes vienen de ConanCenter, el remoto predeterminado de Conan.',
    "With the default `RUNNER=DOCKER_RUN`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Con el `RUNNER=DOCKER_RUN` predeterminado, el contenedor ve el almacén de paquetes y ese directorio de trabajo, no tu proyecto. Lo que devuelve se comprueba antes de copiar nada: los nombres y los nombres de biblioteca deben ser nombres simples, y cada ruta, siguiendo los enlaces simbólicos, debe quedar dentro de la propia carpeta del paquete en el almacén.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Un define que una receta declara para el código que la usa llega a tu compilación como un solo argumento, y solo como un nombre simple con un valor simple (letras, dígitos y `_`, y `. + - / , :` en el valor); cualquier otro se omite, con un aviso.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'El propio almacén es compartido y se puede escribir en él: una receta compilada para un proyecto puede cambiar lo que otro proyecto tome de él más tarde, como el script de compilación de un crate puede cambiar la caché del registro de cargo. Elimina `~/.crossbind/cache/conan/store` para volver a compilar todos los paquetes.',
    'With `RUNNER=DOCKER_EXEC`, conan runs in the long-lived container `crossbind docker create` made, which mounts your project for the other build steps.':
        'Con `RUNNER=DOCKER_EXEC`, conan se ejecuta en el contenedor de larga duración que creó `crossbind docker create`, que monta tu proyecto para los demás pasos de la compilación.',
    "With `RUNNER=REMOTE`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Con `RUNNER=REMOTE`, conan se ejecuta en el ejecutor de la imagen del paquete: el directorio de trabajo viaja, el código fuente y las carpetas de compilación se quedan en el ejecutor, y los paquetes compilados vuelven al almacén local ([Compilaciones remotas](/guide/remote-builds/)).',
    'With `RUNNER=LOCAL`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Con `RUNNER=LOCAL`, y para iOS y macOS sea cual sea el ejecutor, las recetas se ejecutan en tu equipo con tus permisos, como cualquier otra compilación en el propio equipo.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'La primera instalación escribe `conan.lock` junto a `crossbind.config.js`. Fija la versión y la revisión de la receta de cada paquete: inclúyelo en el repositorio. Las instalaciones siguientes lo respetan y añaden los requisitos que aún no incluye; elimínalo para resolver de nuevo todas las versiones.',
    Types: 'Tipos',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Cada importación `conan:` tiene tipos gracias a un módulo ambiental, `declare module 'conan:zlib/zlib.h'`, dentro de `.crossbind/conan/types/`, que incluye `@crossbind/typescript-config` (consulta [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Las declaraciones enumeran cada función del archivo de encabezado que se puede exponer, incluso antes de que la app la importe; solo se incluyen en la compilación las importadas. Los `ignoredDeclarations` de un paquete se siguen aplicando.',
    Licenses: 'Licencias',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` enumera cada paquete de Conan de la compilación con la licencia que declara su receta (la lista de una receta, como todas ellas, unidas con `AND`), la URL y el SHA-256 del código fuente que descarga la receta, y los textos de licencia que distribuye el paquete. El SBOM lo nombra `pkg:conan/<package>@<version>`. Lee lo que instaló la última compilación, así que en un checkout nuevo compila primero; hasta entonces se detiene con un error en lugar de omitir los paquetes.',
    Limits: 'Límites',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Sin compilaciones WASI: Conan no tiene ningún destino WASI, así que `-p wasi` se detiene mientras conan esté incluido.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Una receta que no compila para Emscripten, el NDK, iOS, macOS, un sysroot de Linux o llvm-mingw hace fallar la compilación con el propio error de Conan. A menudo, las opciones de la receta pueden desactivar la parte que falla.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Las compilaciones para la web y React Native solo enlazan las bibliotecas estáticas propias de un paquete: no se añaden las bibliotecas del sistema ni los frameworks de Apple que pide su receta, así que un paquete que necesita alguno allí detiene la compilación en sus símbolos.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Un archivo de encabezado se expone hasta donde lo hacen los de una biblioteca precompilada ([Tipos de C++](/reference/bindings/cpp/)): las API de C se exponen, y las funciones variádicas como `gzprintf` cuando se importan por nombre; las plantillas no.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Los paquetes solo vienen de ConanCenter; no se admite otro remoto ni iniciar sesión en uno.',
};
