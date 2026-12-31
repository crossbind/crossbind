// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Polish, keyed by its English.
export default {
    'Targets and build state': 'Cele i stan budowania',
    'A platform defines the machines available to a build.': 'Platforma określa maszyny dostępne dla budowania.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Platforma określa maszyny dostępne dla budowania. Wynik określa, których z tych maszyn może używać. crossbind wybiera ich zgodne kombinacje, zanim wywoła narzędzie.',
    'One target': 'Cel',
    'The public platform name, such as `macos`.': 'Publiczna nazwa platformy, na przykład `macos`.',
    'The architecture or device choice for the platform.': 'Architektura lub urządzenie wybrane dla platformy.',
    '`st` or `mt`.': '`st` lub `mt`.',
    '`release` by default, or `debug`.': 'Domyślnie `release` albo `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'Wybrany wynik. Kompilator może współdzielić archiwum między wynikami, więc `compileFlags` jest obliczane bez wyniku.',
    'Machine information provided by the platform.': 'Informacje o maszynie dostarczane przez platformę.',
    'Choosing targets': 'Wybieranie celów',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Projekt może wybrać kilka wyników i platform. Użyj `crossbind build -p host`, aby wybrać platformę bieżącej maszyny. Jedną architekturę wybierzesz za pomocą `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Wyniki dla przeglądarki, edge i Node używają `wasm`. Domyślnie jest to jednowątkowy wasm32. Wielowątkowe budowanie dla przeglądarki wymaga izolacji między źródłami.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Wybierz `-a wasm64` jawnie, gdy wynik i środowisko uruchomieniowe to obsługują.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Wybierz `wasi-cli` dla polecenia lub `wasi-http` dla komponentu HTTP w `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Maszyny to `arm64`, `x64` i 32-bitowa `arm`, która na telewizorze może być jedyną działającą. Własny pakiet biblioteki buduje wszystkie trzy. Aplikacja buduje `arm` w pakiecie dla telewizorów, a żadne inne wyjście tego nie robi, chyba że ją wskażesz. React Native żąda swojego modułu natywnego przez narzędzie Gradle.',
    'Extension context': 'Kontekst rozszerzenia',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Odczytaj argumenty wywołania zwrotnego (callback) swojego rozszerzenia. [Deskryptor](/reference/extension-api/descriptor/) określa, które wywołania zwrotne wywołuje crossbind.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[Ustawienia projektu](/reference/config/crossbind-config/) dotyczą wybranego celu. Rozszerzenia otrzymują własne opcje.',
    Reuse: 'Ponowne użycie',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'Folder `.crossbind` projektu przechowuje pliki pośrednie. Nowe listy udostępnianych plików nagłówkowych mogą tworzyć osobne katalogi mostów. Niezmieniona lista ponownie używa tego samego katalogu.',
    'Machine settings': 'Ustawienia maszyny',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[Ustawienia maszyny](/reference/cli/config/) należą do rozszerzeń, które je deklarują.',
    'Target-specific settings': 'Ustawienia celu',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Dla flag, środowiska i danych użyj [funkcji celu](/reference/config/crossbind-config/#target-specs).',
    'Build tools': 'Narzędzia budowania',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Dla narzędzi pomocniczych przepisów użyj [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Użyj `device` lub `simulator`, aby rozróżnić zestawy SDK.',
};
