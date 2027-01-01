// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Spanish, keyed by its English.
export default {
    'Libraries and package sources': 'Bibliotecas y fuentes de paquetes',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Una extensión de biblioteca describe la biblioteca estática nativa, los archivos que se usan con ella y cómo compilarla.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Una extensión de biblioteca describe la biblioteca estática nativa, los archivos que se usan con ella y cómo compilarla. Un proyecto enumera la biblioteca una sola vez en `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Asigna nombres de plataforma a los paquetes que aportan sus bibliotecas estáticas. Un solo paquete puede servir a todas sus propias plataformas.',
    'Use `false` to compile from source in the consuming project.':
        'Usa `false` para compilar desde el código fuente en el proyecto que la usa.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Un directorio de código fuente o una lista de directorios. Excluye `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Preparar y compilar un árbol de código fuente](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.':
        'La carpeta de salida de la biblioteca, relativa a su paquete.',
    'Library name or names in link order. A function can choose them per target.':
        'Nombre o nombres de biblioteca en orden de enlazado. Una función puede elegirlos por destino.',
    'Choose `static` or `shared` where supported.': 'Elige `static` o `shared` donde se admita.',
    'Require a threading mode, for example `mt`.': 'Exige un modo de threading, por ejemplo `mt`.',
    'Compiler arguments required by consumers.': 'Argumentos del compilador que necesitan los proyectos que la usan.',
    'Linker arguments required by consumers.': 'Argumentos del enlazador que necesitan los proyectos que la usan.',
    'Default environment for consumers.': 'Entorno predeterminado para los proyectos que la usan.',
    'Data files from the library’s built files.': 'Archivos de datos de los archivos compilados de la biblioteca.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Los nombres o prefijos de entorno propios de la biblioteca. Una biblioteca no puede solicitar todas las variables con `*`.',
    'Commands the recipe can build from the library’s source.':
        'Comandos que la receta puede compilar a partir del código fuente de la biblioteca.',
    'License information for code bundled with the library.':
        'Información de licencia del código incluido con la biblioteca.',
    'Dependency graph': 'Grafo de dependencias',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Enumera otras bibliotecas en `extensions` y declara sus paquetes en package.json. Usa `features` para los componentes opcionales. El `deps` de la receta incluye las dependencias que usa. Un proyecto puede [sobrescribir campos](/reference/config/overrides/) sin editar una biblioteca instalada.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Una biblioteca de Rust declara `rust({ crate: '.' })` en las `extensions` de su descriptor. Así, un proyecto que la usa ve los bindings del crate y conserva su propio lenguaje y sus opciones de compilación.",
    'Package sources': 'Fuentes de paquetes',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Elige una sola fuente para cada biblioteca de un enlazado. La regla incluye las dependencias indirectas. Por ejemplo, `gdal()` trae el port de expat. El `libkml` de Conan también trae expat, aunque omitas `expat` en `conan({ … })`. zlib es la excepción: los paquetes de Conan [usan el port](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind comprueba primero los nombres declarados. Tras resolver los paquetes, comprueba los nombres de paquete y de biblioteca de cada destino antes de compilar tu código. Por ejemplo, `tiff()` y el `libtiff` de Conan aportan ambos `tiff`. El error nombra las dos fuentes. Conserva el port u obtén del mismo gestor de paquetes las bibliotecas que deben compartir una dependencia. Cambiar su orden no permite seleccionar una versión.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Una fuente de paquetes resuelve paquetes con nombre desde otro gestor de paquetes. Por ejemplo, [Conan](/reference/extension-options/conan/) aporta bibliotecas de C y C++. Enumera la fuente en `extensions` donde se necesite. Sus nombres de paquete también aparecen en el `deps` de la receta.',
};
