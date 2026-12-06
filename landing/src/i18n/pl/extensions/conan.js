// The conan extension's page, its README (extensions/conan/README.md), in Polish, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Pakiety C i C++ z ConanCenter, każdy budowany łańcuchem narzędzi celu, do którego jest linkowany.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'To polecenie instaluje je menedżerem pakietów projektu i wpisuje na listę w pliku `crossbind.config.js`, gdzie przyjmuje pakiety używane przez projekt:',
    Use: 'Użycie',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Budowanie instaluje pakiety dla każdego ze swoich celów kompilatorami i flagami crossbind oraz zapisuje użyte wersje w `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) opisuje opcje pakietu, działanie budowania i wiersze licencji.',
    Platforms: 'Platformy',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Kompilacje web, Android i iOS oraz addony Node.js dla systemów Linux, macOS i Windows. Obrazy łańcucha narzędzi zawierają narzędzie Conan; pakiety iOS i macOS są budowane na Twoim komputerze Mac przez narzędzie Conan ze ścieżki `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) podaje, jakiej wersji narzędzia Conan to wymaga. Bez WASI: Conan nie ma celu WASI, więc `crossbind build -p wasi` zatrzymuje się, dopóki conan jest na liście.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Biblioteka też może deklarować pakiety Conan. Budowanie bierze każdy pakiet raz: w wersji zadeklarowanej przez projekt, a w przeciwnym razie w najwyższej zadeklarowanej, o ile ich opcje są zgodne.',
};
