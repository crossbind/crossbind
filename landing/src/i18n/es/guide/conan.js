// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Spanish, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Importa una biblioteca de C o C++ de ConanCenter con el esquema conan:, compilada desde el código fuente por crossbind.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Declara un paquete de ConanCenter en `conan({ … })` en `crossbind.config.js` e importa sus archivos de encabezado con el prefijo `conan:`. crossbind compila el paquete desde el código fuente, lo enlaza estáticamente y expone el archivo de encabezado como el de una biblioteca precompilada.',
    'What you need': 'Qué necesitas',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Con el ejecutor de Docker predeterminado, las compilaciones para la web, Android, Linux y Windows no necesitan nada instalado: las imágenes traen Conan. Los paquetes de iOS y macOS se compilan en tu equipo Mac con Xcode en cualquier ejecutor, así que necesitan Conan 2.19 o posterior y CMake en el `PATH`. La primera compilación de un paquete necesita red.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Con `RUNNER=local`, las compilaciones web necesitan Conan 2.19 o posterior, Emscripten y CMake en el `PATH`; los paquetes de Android, Linux y Windows no se pueden compilar allí.',
    'Declare the package': 'Declara el paquete',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` instala conan y lo incluye; su llamada contiene lo que importa `conan:`. La clave es el nombre del paquete de Conan; el valor es una versión, un rango de versiones de Conan o `{ version, options }` con las opciones de la receta como cadenas, números o booleanos.',
    '`shared` cannot be set: every package links statically.':
        '`shared` no se puede definir: todos los paquetes se enlazan estáticamente.',
    'Import a header': 'Importa un archivo de encabezado',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` nombra un archivo de encabezado en la carpeta include del paquete, subcarpetas incluidas: `conan:libxml2/libxml/parser.h`. Importar un paquete que `conan({ … })` no declara hace fallar la compilación. Un paquete que otro requiere (zlib bajo libpng) se compila y enlaza de todos modos; decláralo para importarlo también. Una biblioteca que tu proyecto incluye también puede declarar paquetes a conan: cada uno se compila una vez, como lo declara tu proyecto, o si no en la versión más alta en la que las opciones coinciden.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'El archivo de encabezado se expone como cualquier [archivo de encabezado de una biblioteca](/guide/cpp/#imports). Sin empaquetador, Node.js resuelve las importaciones `conan:` mediante los hooks que escribe `crossbind build -o node` ([Node.js](/guide/node/)).',
    'Through your own header': 'A través de tu propio archivo de encabezado',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'Los archivos de encabezado de todos los paquetes están en tu ruta de includes nativa, así que tu propio archivo de encabezado puede usarlos. También es la forma de llegar a lo que no se puede exponer directamente, como las plantillas y las bibliotecas formadas solo por archivos de encabezado:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Una excepción lanzada dentro de un paquete, como `fmt::format_error` de libfmt, llega a tu `catch`. Tu código fuente se compila con los defines que una receta declara para quienes la usan, como `CURL_STATICLIB` de libcurl en Windows.',
    'React Native and Node.js': 'React Native y Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Las mismas importaciones funcionan en una app de React Native en Android e iOS. Los paquetes de Android se compilan para el nivel de API 33: en una app con un `minSdkVersion` más bajo, un paquete que llama a una función de libc más reciente no se puede enlazar. Los paquetes de iOS se compilan para iOS 15.1, dispositivo y simulador, y el pod `react-native-crossbind` enlaza sus bibliotecas estáticas; Metro lee los archivos de encabezado de Android para arm64-v8a, así que esos paquetes se compilan incluso para una app que solo compila x86_64. La compilación nativa instala los paquetes antes de que Metro empaquete los puentes, y un servidor de Metro iniciado antes de esa primera compilación los recoge en cuanto quedan preparados.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'Un [complemento de Node.js](/guide/node/#addon) para macOS, Linux o Windows enlaza los paquetes de su destino, con las bibliotecas del sistema que piden sus recetas. Sus símbolos quedan dentro del complemento, así que nunca chocan con los de zlib y OpenSSL que exporta Node.js.',
    'What a build does': 'Qué hace una compilación',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Los paquetes se instalan al empezar una compilación: `buildStart` de Vite y de Rollup, `beforeRun` y `watchRun` de Webpack y de Rspack, `crossbind build` y la compilación de Gradle o de Xcode de una app de React Native ejecutan cada uno `conan install` para cada destino de producción que necesitan, con un perfil que crossbind escribe a partir de su propia cadena de herramientas:',
    Target: 'Destino',
    Built: 'Se compila',
    With: 'Con',
    wasm: 'wasm',
    'in the web image': 'en la imagen web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        'el `emcc` de la imagen, `-fwasm-exceptions -msimd128`, `-pthread` en `mt`, `-sMEMORY64=1` en wasm64',
    Android: 'Android',
    'in the android image': 'en la imagen android',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        'su NDK mediante la cadena de herramientas de CMake del propio NDK, nivel de API 33 y `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'en tu Mac',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'el clang y las herramientas de archivado de `/Applications/Xcode.app`, arm64, iOS 15.1 y `libc++`',
    'Linux addons': 'Complementos de Linux',
    'in the linux image': 'en la imagen linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang contra el sysroot de glibc 2.28 o musl, con `libc++`, `-fPIC` y `-pthread`',
    'macOS addons': 'Complementos de macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'el clang que elige `xcode-select`, para macOS 11.0, con `libc++` y `-pthread`',
    'Windows addons': 'Complementos de Windows',
    'in the windows image': 'en la imagen windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang de llvm-mingw, con `libc++` y `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Cada uno coincide con los archivos de las bibliotecas propias de crossbind, y todos los paquetes se enlazan estáticamente. En un Mac, Conan encuentra `ar`, `nm`, `ranlib` y `strip` de Xcode antes que cualquiera de tu `PATH`, como las binutils de Homebrew, cuyos archivos no puede leer el enlazador de Apple, y CMake y pkg-config omiten lo que instalaron Homebrew y MacPorts.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter no publica binarios para estas cadenas de herramientas, así que la primera compilación de un paquete lo compila desde el código fuente, más despacio en la imagen android, que se ejecuta emulada en Apple silicon. crossbind copia cada paquete a `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, la estructura de una biblioteca precompilada, y lo enlaza como tal. Los paquetes compilados quedan en `~/.crossbind/cache/conan/store`, compartidos por todos los proyectos (`~/.crossbind/cache/conan-local/store` para iOS, macOS y `RUNNER=local`). Un destino vuelve a instalar solo cuando cambian los paquetes declarados a conan, la cadena de herramientas o `conan.lock`. Una compilación de depuración enlaza los archivos de producción. Cuando las cabeceras de un paquete cambian con `NDEBUG`, como las de joltphysics, esa compilación compila también tu código con `NDEBUG` y lo indica. Entonces `assert()` queda desactivado: un archivo que lo necesite pone `#undef NDEBUG` e `#include <cassert>` después de las cabeceras del paquete.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Cada instalación escribe el registro completo de Conan en `.crossbind/conan/logs/<target>.log`; una que falla también imprime su final.',
    'What a recipe can reach': 'A qué puede llegar una receta',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Una receta es Python que ejecuta el propio sistema de compilación del paquete, así que crossbind la acota tanto como permite el ejecutor:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Cada `conan install` recibe un directorio de trabajo y un Conan home propios, que se eliminan al terminar: los plugins, hooks, remotos o ajustes que escriba una receta nunca llegan a la siguiente instalación.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'En el ejecutor de Docker predeterminado, el contenedor ve el almacén de paquetes y ese directorio de trabajo, no tu proyecto, y cada ruta que devuelve se comprueba antes de copiar nada. Un [ejecutor remoto](/guide/remote-builds/) solo devuelve los paquetes compilados.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'El almacén es compartido y se puede escribir en él, así que una receta compilada para un proyecto puede cambiar lo que otro tome de él más tarde. Elimina `~/.crossbind/cache/conan/store` para volver a compilar todos los paquetes.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Con `RUNNER=local`, y para iOS y macOS en cualquier ejecutor, las recetas se ejecutan en tu equipo con tus permisos.',
    'The lockfile': 'El lockfile',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'La primera instalación escribe `conan.lock` junto a `crossbind.config.js`. Fija la versión y la revisión de la receta de cada paquete: inclúyelo en el repositorio. Las instalaciones siguientes lo respetan; elimínalo para resolver de nuevo todas las versiones.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Cada importación `conan:` tiene tipos gracias a una declaración en `.crossbind/conan/types/`, que incluye `@crossbind/typescript-config`; un tsconfig con su propio `include` necesita `.crossbind/conan/types/**/*.d.ts` en él. Los tipos enumeran todas las funciones del archivo de encabezado, pero solo se compilan las que importas.',
    Licenses: 'Licencias',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` enumera cada paquete de Conan de la compilación con su licencia, su origen y sus textos de licencia. Lee lo que instaló la última compilación, así que en un checkout nuevo compila primero ([CLI](/reference/cli/licenses/)).',
    Limits: 'Límites',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Sin WASI: Conan no tiene destino WASI, así que `crossbind build -p wasi` se detiene mientras conan esté en la lista.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Una receta que no compila para Emscripten, el NDK, iOS, macOS, un sysroot de Linux o llvm-mingw falla con el propio error de Conan; a menudo sus opciones pueden desactivar la parte que falla.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Las compilaciones para la web y React Native solo enlazan las bibliotecas estáticas propias de un paquete: no se añaden las bibliotecas del sistema ni los frameworks de Apple que pide su receta.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Un archivo de encabezado se expone hasta donde se expone el de una biblioteca precompilada: las API de C se exponen, las funciones variádicas cuando se importan por nombre, y las plantillas no.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Los paquetes solo vienen de ConanCenter; no se admite otro remoto ni iniciar sesión en uno.',
};
