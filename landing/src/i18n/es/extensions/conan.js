// The conan extension's page, its README (extensions/conan/README.md), in Spanish, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Paquetes de C y C++ de ConanCenter, cada uno compilado con la cadena de herramientas del destino en el que se enlaza.',
    npm: 'npm',
    Source: 'Código fuente',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Eso la instala con el gestor de paquetes del proyecto y la incluye en `crossbind.config.js`, donde recibe los paquetes que usa el proyecto:',
    Use: 'Uso',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Una compilación instala los paquetes para cada uno de sus destinos con los compiladores y flags de crossbind, y escribe en `conan.lock` las versiones que tomó. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) explica las opciones que admite un paquete, lo que hace una compilación y las filas de licencias.',
    Platforms: 'Plataformas',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Compilaciones web, Android e iOS, y complementos de Node.js para Linux, macOS y Windows. Las imágenes de la cadena de herramientas llevan Conan; los paquetes de iOS y macOS se compilan en tu Mac, con el Conan de su `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) indica qué Conan hace falta. Sin WASI: Conan no tiene destino WASI, así que `crossbind build -p wasi` se detiene mientras conan esté en la lista.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Una biblioteca también puede declarar paquetes de Conan. La compilación toma cada paquete una vez: en la versión que declara el proyecto, si no en la más alta declarada, mientras sus opciones coincidan.',
};
