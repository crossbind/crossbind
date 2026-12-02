// The conan extension's page, its README (extensions/conan/README.md), in Spanish, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Paquetes de C y C++ de ConanCenter, cada uno compilado con la cadena de herramientas del destino en el que se enlaza.',
    npm: 'npm',
    Source: 'Código fuente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la tiene como dependencia: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Una compilación instala los paquetes para cada uno de sus destinos con los compiladores y flags de crossbind, y escribe en `conan.lock` las versiones que tomó. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) explica las opciones que admite un paquete, lo que hace una compilación y las filas de licencias.',
    Platforms: 'Plataformas',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Compilaciones web, de Android y de iOS, y complementos de Node.js para Linux, macOS y Windows. Las imágenes de la cadena de herramientas llevan Conan; los paquetes de iOS y macOS se compilan en tu equipo Mac, con el Conan de su `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) indica qué Conan necesita.',
    Replace: 'Reemplazar',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Una extensión llamada `conan` que enumera `crossbind.config.js` con una fuente de paquetes propia ocupa su lugar. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) explica qué debe aportar.',
};
