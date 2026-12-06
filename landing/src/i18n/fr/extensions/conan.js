// The conan extension's page, its README (extensions/conan/README.md), in French, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Paquets C et C++ de ConanCenter, chacun compilé avec la toolchain de la cible dans laquelle il est lié.',
    npm: 'npm',
    Source: 'Code source',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Cela l’installe avec le gestionnaire de paquets du projet et la liste dans `crossbind.config.js`, où elle reçoit les paquets qu’utilise le projet\u00a0:',
    Use: 'Utilisation',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Un build installe les paquets pour chacune de ses cibles avec les compilateurs et les flags de crossbind, et écrit dans `conan.lock` les versions retenues. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) décrit les options qu’accepte un paquet, ce que fait un build et les lignes de licence.',
    Platforms: 'Plateformes',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Builds web, Android et iOS, et addons Node.js pour Linux, macOS et Windows. Les images de toolchain embarquent Conan\u202f; les paquets iOS et macOS se compilent sur votre Mac, avec le Conan de son `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) dit quel Conan cela demande. Pas de WASI\u00a0: Conan n’a pas de cible WASI, donc `crossbind build -p wasi` s’arrête tant que conan est listé.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Une bibliothèque peut aussi déclarer des paquets Conan. Le build prend chaque paquet une fois\u00a0: à la version que déclare le projet, sinon à la plus haute déclarée, tant que leurs options concordent.',
};
