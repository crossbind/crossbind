// The conan extension's page, its README (extensions/conan/README.md), in Italian, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Pacchetti C e C++ di ConanCenter, ciascuno compilato con la toolchain della destinazione a cui viene collegato.',
    npm: 'npm',
    Source: 'Codice sorgente',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Questo la installa con il gestore di pacchetti del progetto e la elenca in `crossbind.config.js`, dove riceve i pacchetti che il progetto usa:',
    Use: 'Utilizzo',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Una build installa i pacchetti per ciascuna delle sue destinazioni con i compilatori e i flag di crossbind, e scrive in `conan.lock` le versioni che ha preso. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) riporta le opzioni che accetta un pacchetto, cosa fa una build e le righe delle licenze.',
    Platforms: 'Piattaforme',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Build web, Android e iOS, e addon Node.js per Linux, macOS e Windows. Le immagini della toolchain includono Conan; i pacchetti iOS e macOS si compilano sul tuo Mac, con il Conan nel suo `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) indica quale Conan serve. Niente WASI: Conan non ha un target WASI, quindi `crossbind build -p wasi` si ferma finché conan è elencato.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Anche una libreria può dichiarare pacchetti Conan. La build prende ogni pacchetto una volta: alla versione che dichiara il progetto, altrimenti alla più alta dichiarata, purché le loro opzioni concordino.',
};
