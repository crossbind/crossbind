// The conan extension's page, its README (extensions/conan/README.md), in Polish, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Pakiety C i C++ z ConanCenter, każdy budowany łańcuchem narzędzi celu, do którego jest linkowany.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Budowanie instaluje pakiety dla każdego ze swoich celów kompilatorami i flagami crossbind oraz zapisuje użyte wersje w `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) opisuje opcje pakietu, działanie budowania i wiersze licencji.',
    Platforms: 'Platformy',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Kompilacje web, Android i iOS oraz addony Node.js dla systemów Linux, macOS i Windows. Obrazy łańcucha narzędzi zawierają narzędzie Conan; pakiety iOS i macOS są budowane na Twoim komputerze Mac przez narzędzie Conan ze ścieżki `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) podaje, jakiej wersji narzędzia Conan to wymaga.',
    Replace: 'Zastąpienie',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Rozszerzenie o nazwie `conan` z własnym źródłem pakietów, wymienione w `crossbind.config.js`, zajmuje jego miejsce. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) opisuje, co takie rozszerzenie dostarcza.',
};
