// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Spanish, keyed by its English.
export default {
    'Library recipes': 'Recetas de bibliotecas',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Describe cómo compilar una biblioteca en library.recipe, dentro del descriptor de la extensión.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Describe cómo compilar una biblioteca en `library.recipe`, dentro del descriptor de la extensión. Sus rutas empiezan en la raíz del paquete.',
    'A local CMake library': 'Una biblioteca local de CMake',
    'Source trees': 'Árboles de código fuente',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Un directorio local o una URL de descarga. Una función puede elegir una fuente por versión o por plataforma.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Obligatorio para una descarga. Fija la versión del código fuente y verifica el resumen al actualizarla.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Una copia local omite `.git`, `node_modules`, `.crossbind`, un `dist` junto a un package.json, las carpetas de compilación, de caché y de salida, el propio `outDir` de la biblioteca y los proyectos independientes dentro del paquete. Un proyecto anidado tiene su propio package.json y su propia configuración de crossbind. Esto también se aplica cuando el paquete es una subcarpeta del código fuente.',
    'Prepare a copy': 'Preparar una copia',
    'Patch files applied to the prepared source.': 'Archivos de parche que se aplican al código fuente preparado.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Cambios de texto, cada uno con `files`, `find` y una cadena en `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Asigna archivos del paquete a rutas dentro del código fuente preparado.',
    'Map files to destinations in the package.': 'Asigna archivos a destinos dentro del paquete.',
    'Build the archive': 'Compilar la biblioteca estática',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Argumentos para el sistema de compilación. Una función puede examinar la plataforma y las rutas de `deps`.',
    'Environment for the build tools.': 'Entorno para las herramientas de compilación.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Usa `cmake`, `configure` o `make` de `crossbind/kit`, o proporciona tu propia función de compilación.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'El kit también ofrece `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` e `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Para generar páginas, importa `localPage` de `crossbind/kit`. Define `name` y `files`. Indica un directorio en `source` o deja que el proyecto compile la página. Usa `prepare(directory, context)` para editar la copia preparada para el empaquetado.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` comprueba un ejecutable ELF64 a partir de la ruta de un archivo o de un `Buffer`. Puedes indicar `abi`, `libraries` y `allowStatic` de forma opcional.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` rechaza las rutas duplicadas y los enlaces simbólicos. `copyPage(page, directory, files)` comprueba los archivos indicados y los copia en un directorio nuevo o vacío. `await embedWasm(file, bytes)` sustituye un único marcador `/* crossbind.wasm */` por los bytes de Wasm validados en forma de lista de números decimales.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Usa `args` para los flags de configuración propios del proyecto. Resuelve las rutas de las dependencias a partir de `deps`, incluidos los paquetes que aportan las fuentes de paquetes.',
    Reuse: 'Reutilización',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Varios destinos pueden compartir un mismo árbol preparado. Los cambios en el código fuente o en las ediciones crean un árbol nuevo. Cuando ningún destino usa ya el árbol anterior, la compilación puede descartarlo.',
    'Consumer builds': 'Compilaciones de los proyectos que la usan',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Sobrescribe una receta](/reference/config/overrides/#dependencies) para probar un parche antes de publicar una versión nueva.',
    Source: 'Código fuente',
};
