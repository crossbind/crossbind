// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Polish, keyed by its English.
export default {
    'Library recipes': 'Przepisy bibliotek',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Opisz, jak zbudować bibliotekę, w library.recipe w deskryptorze rozszerzenia.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Opisz, jak zbudować bibliotekę, w `library.recipe` w deskryptorze rozszerzenia. Jego ścieżki zaczynają się od katalogu głównego pakietu.',
    'A local CMake library': 'Lokalna biblioteka CMake',
    'Source trees': 'Drzewa źródeł',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Katalog lokalny lub adres URL do pobrania. Funkcja może wybrać źródło według wersji lub platformy.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Wymagane przy pobieraniu. Przypnij wersję źródeł i sprawdź skrót przy jej aktualizacji.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Kopia lokalna pomija `.git`, `node_modules`, `.crossbind`, `dist` obok pliku package.json, foldery budowania, pamięci podręcznej i wyników, własny `outDir` biblioteki oraz osobne projekty wewnątrz pakietu. Zagnieżdżony projekt ma własny plik package.json i własną konfigurację crossbind. Dotyczy to także sytuacji, gdy pakiet jest podfolderem źródeł.',
    'Prepare a copy': 'Przygotowanie kopii',
    'Patch files applied to the prepared source.': 'Pliki poprawek nakładane na przygotowane źródła.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Zmiany tekstu, każda z `files`, `find` i tekstem `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Mapuje pliki pakietu na ścieżki w przygotowanych źródłach.',
    'Map files to destinations in the package.': 'Mapuje pliki na miejsca docelowe w pakiecie.',
    'Build the archive': 'Budowanie archiwum',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Argumenty dla systemu budowania. Funkcja może sprawdzić platformę i ścieżki w `deps`.',
    'Environment for the build tools.': 'Środowisko dla narzędzi budowania.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Użyj `cmake`, `configure` lub `make` z `crossbind/kit` albo podaj własną funkcję budowania.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Zestaw udostępnia też `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` i `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Aby wygenerować strony, zaimportuj `localPage` z `crossbind/kit`. Ustaw `name` i `files`. Wskaż katalog w `source` lub pozwól projektowi zbudować stronę. Użyj `prepare(directory, context)`, aby zmodyfikować kopię przygotowaną do spakowania.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` sprawdza plik wykonywalny ELF64 na podstawie ścieżki do pliku lub obiektu `Buffer`. Ustawienia `abi`, `libraries` i `allowStatic` są opcjonalne.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` odrzuca powtarzające się ścieżki i dowiązania symboliczne. `copyPage(page, directory, files)` sprawdza wymienione pliki i kopiuje je do nowego lub pustego katalogu. `await embedWasm(file, bytes)` zastępuje pojedynczy znacznik `/* crossbind.wasm */` sprawdzonymi bajtami Wasm w postaci listy liczb dziesiętnych.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Użyj `args` dla flag konfiguracji właściwych dla projektu. Ścieżki zależności rozwiązuj z `deps`, w tym pakiety dostarczane przez źródła pakietów.',
    Reuse: 'Ponowne użycie',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Kilka celów może współdzielić jedno przygotowane drzewo. Zmiany źródeł lub zmian tekstu tworzą nowe drzewo. Gdy żaden cel nie korzysta już ze starego drzewa, budowanie może je odrzucić.',
    'Consumer builds': 'Budowania projektów korzystających z biblioteki',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Nadpisz przepis](/reference/config/overrides/#dependencies), aby przetestować poprawkę przed opublikowaniem nowej wersji.',
    Source: 'Kod źródłowy',
};
