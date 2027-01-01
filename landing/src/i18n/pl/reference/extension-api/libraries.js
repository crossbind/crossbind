// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Polish, keyed by its English.
export default {
    'Libraries and package sources': 'Biblioteki i źródła pakietów',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Rozszerzenie biblioteki opisuje natywne archiwum, pliki używane razem z nim i sposób jego zbudowania.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Rozszerzenie biblioteki opisuje natywne archiwum, pliki używane razem z nim i sposób jego zbudowania. Projekt wymienia bibliotekę raz w `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Mapuje nazwy platform na pakiety, które dostarczają ich archiwa. Jeden pakiet może obsługiwać wszystkie swoje platformy.',
    'Use `false` to compile from source in the consuming project.':
        'Użyj `false`, aby kompilować ze źródeł w projekcie korzystającym z biblioteki.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Katalog źródeł lub lista katalogów. Wyklucza się z `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Przygotowanie i budowanie drzewa źródeł](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': 'Folder wyników biblioteki, względny wobec jej pakietu.',
    'Library name or names in link order. A function can choose them per target.':
        'Nazwa lub nazwy biblioteki w kolejności linkowania. Funkcja może wybrać je dla celu.',
    'Choose `static` or `shared` where supported.': 'Wybierz `static` lub `shared` tam, gdzie jest to obsługiwane.',
    'Require a threading mode, for example `mt`.': 'Wymaga trybu wątkowości, na przykład `mt`.',
    'Compiler arguments required by consumers.':
        'Argumenty kompilatora wymagane przez projekty korzystające z biblioteki.',
    'Linker arguments required by consumers.': 'Argumenty linkera wymagane przez projekty korzystające z biblioteki.',
    'Default environment for consumers.': 'Domyślne środowisko dla projektów korzystających z biblioteki.',
    'Data files from the library’s built files.': 'Pliki danych ze zbudowanych plików biblioteki.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Własne nazwy lub prefiksy zmiennych środowiskowych biblioteki. Biblioteka nie może zażądać każdej zmiennej za pomocą `*`.',
    'Commands the recipe can build from the library’s source.':
        'Polecenia, które przepis może zbudować ze źródeł biblioteki.',
    'License information for code bundled with the library.': 'Informacje o licencji kodu dołączonego do biblioteki.',
    'Dependency graph': 'Graf zależności',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Inne biblioteki wymień w `extensions`, a ich pakiety zadeklaruj w pliku package.json. Dla opcjonalnych składników użyj `features`. `deps` przepisu zawiera zależności, których używa. Projekt może [nadpisać pola](/reference/config/overrides/) bez edytowania zainstalowanej biblioteki.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Biblioteka Rust deklaruje `rust({ crate: '.' })` w `extensions` swojego deskryptora. Projekt, który z niej korzysta, widzi wtedy bindingi crate'a i zachowuje własny język oraz własne opcje budowania.",
    'Package sources': 'Źródła pakietów',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Wybierz jedno źródło dla każdej biblioteki w linkowaniu. Reguła obejmuje zależności pośrednie. Na przykład `gdal()` wnosi port biblioteki expat. `libkml` z menedżera pakietów Conan też wnosi bibliotekę expat, nawet gdy pominiesz `expat` w `conan({ … })`. Wyjątkiem jest zlib: pakiety z menedżera Conan [używają portu](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind najpierw sprawdza zadeklarowane nazwy. Po rozwiązaniu pakietów sprawdza nazwy pakietów i bibliotek dla każdego celu, zanim skompiluje Twój kod. Na przykład `tiff()` i `libtiff` z menedżera pakietów Conan dostarczają `tiff`. Błąd wskazuje oba źródła. Zachowaj port albo pobierz biblioteki, które muszą współdzielić zależność, z tego samego menedżera pakietów. Zmiana ich kolejności nie wybiera wersji.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Źródło pakietów rozwiązuje nazwane pakiety z innego menedżera pakietów. Na przykład [Conan](/reference/extension-options/conan/) dostarcza biblioteki C i C++. Wymień źródło w `extensions` tam, gdzie jest potrzebne. Jego nazwy pakietów pojawiają się też w `deps` przepisu.',
};
