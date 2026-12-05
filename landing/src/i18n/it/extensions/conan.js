// The conan extension's page, its README (extensions/conan/README.md), in Italian, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Pacchetti C e C++ di ConanCenter, ciascuno compilato con la toolchain della destinazione a cui viene collegato.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind la include come dipendenza: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Una build installa i pacchetti per ciascuna delle sue destinazioni con i compilatori e i flag di crossbind, e scrive in `conan.lock` le versioni che ha preso. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) riporta le opzioni che accetta un pacchetto, cosa fa una build e le righe delle licenze.',
    Platforms: 'Piattaforme',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Build web, Android e iOS, e addon Node.js per Linux, macOS e Windows. Le immagini delle toolchain includono Conan; i pacchetti iOS e macOS si compilano sul tuo Mac, con il Conan presente nel suo `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) indica quale Conan serve.',
    Replace: 'Sostituire',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Un’estensione chiamata `conan`, elencata in `crossbind.config.js` con una propria sorgente di pacchetti, ne prende il posto. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) spiega cosa deve fornire.',
};
