// The conan extension's page, its README (extensions/conan/README.md), in French, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Paquets C et C++ de ConanCenter, chacun compilé avec la toolchain de la cible dans laquelle il est lié.',
    npm: 'npm',
    Source: 'Code source',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind l’a pour dépendance\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Un build installe les paquets pour chacune de ses cibles avec les compilateurs et les flags de crossbind, et écrit dans `conan.lock` les versions retenues. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) décrit les options qu’accepte un paquet, ce que fait un build et les lignes de licence.',
    Platforms: 'Plateformes',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Builds web, Android et iOS, et addons Node.js pour Linux, macOS et Windows. Les images de toolchain contiennent Conan\u202f; les paquets iOS et macOS se compilent sur votre Mac, avec le Conan présent dans son `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) indique quelle version de Conan cela demande.',
    Replace: 'Remplacer',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Une extension nommée `conan` que déclare `crossbind.config.js`, dotée de sa propre source de paquets, prend sa place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) indique ce que fournit une source de paquets.',
};
