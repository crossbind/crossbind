// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Polish, keyed by its English.
export default {
    Configuration: 'Konfiguracja',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Ustaw domyślne wartości budowania w pliku crossbind.config.js lub crossbind.config.mjs w katalogu głównym projektu.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Ustaw domyślne wartości budowania w pliku `crossbind.config.js` lub `crossbind.config.mjs` w katalogu głównym projektu. Plik eksportuje jeden obiekt. Opcje środowiska uruchomieniowego należą do [initNative](/reference/js/init-native/).',
    'A browser project': 'Projekt dla przeglądarki',
    'Project and extensions': 'Projekt i rozszerzenia',
    'Base name for files. Defaults to the package name without its scope.':
        'Nazwa bazowa plików. Domyślnie nazwa pakietu bez zakresu.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Tablica deskryptorów rozszerzeń lub funkcja `{ platform }`, która ją zwraca. Zaimportuj pakiet i wywołaj jego domyślny eksport z jego opcjami.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nazwy rozszerzeń do pominięcia, na przykład `['deb', 'zip']`. Wymagany pakiet może sprawić, że ten wybór będzie nieprawidłowy.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Zmień [ustawienia biblioteki](/reference/config/overrides/) według nazwy rozszerzenia.',
    Directories: 'Katalogi',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Jeden folder lub lista folderów ze źródłami natywnymi. Ścieżki są względne wobec projektu.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Folder na gotowe pliki. Domyślnie `dist`. Użyj `release` dla aplikacji, której narzędzie webowe zapisuje do `dist`. Oba katalogi muszą być rozdzielne, także przez dowiązania symboliczne.',
    'C++ sources': 'Źródła C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Przekaż [rozszerzeniu C++](/reference/extension-options/cpp/) dodatkowe katalogi, na przykład `cpp({ headerDir: ['include'] })`.",
    Targets: 'Cele',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Nazwa lub lista. Wbudowane możliwości to między innymi `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` i `wasi-http`. Rozszerzenia mogą dodawać wyniki, takie jak `app` i `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Lista platform. Użyj `host` dla tej maszyny albo wybierz `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` lub `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Architektura, tablica lub funkcja, która wybiera architektury. Aplikacja dla systemu macOS domyślnie łączy arm64 i x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Wybierz `st` lub `mt` albo tablicę dla wyników, które dają wybór.',
    'Settings that vary by target': 'Ustawienia zależne od celu',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Poniższe ustawienia przyjmują też funkcje celu. Zwrócenie `null` lub `undefined` zostawia ustawienie z wartością domyślną dla tego celu. Ustawieniu podanemu wprost nadaj wartość zadeklarowanego typu.',
    'List of compiler arguments for project sources.': 'Lista argumentów kompilatora dla źródeł projektu.',
    'List of linker arguments.': 'Lista argumentów linkera.',
    'Map environment names to string values.': 'Mapuje nazwy zmiennych środowiskowych na wartości tekstowe.',
    'Map data files to their destinations in the build.': 'Mapuje pliki danych na ich miejsca docelowe w budowaniu.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nazwy lub prefiksy zakończone `*`, przekazywane do programów WASI. Tylko projekt aplikacji może udostępnić każdą zmienną za pomocą `['*']`.",
    'Apps and stores': 'Aplikacje i sklepy',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Wybierz narzędzie według nazwy, gdy kilka ma pliki konfiguracyjne. Dla własnego budowania podaj tablicę polecenia, na przykład `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Lista nazw sklepów używanych domyślnie przez polecenia przesyłania, wydawania i sklepu.',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Jawne ustawienie `page` dotyczy wszystkich wyników stron. Pomiń je, aby każdy wynik statyczny korzystał z własnego `source` obok narzędzia do pakowania. W `files` podaj dokładne ścieżki względne ze stałymi nazwami plików ASCII bez spacji.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Rozszerzenie wyniku deklaruje, co tworzy. Tożsamość i opcje wyświetlania aplikacji ustaw w [app()](/reference/app/window/). Archiwum i szczegóły przepisu biblioteki ustaw w [library](/reference/extension-api/libraries/).',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        'Użyj [rozszerzenia QuickJS](/extensions/quickjs/), aby zbudować plik wykonywalny w trybie wydania na macOS lub dla Linuksa na ARM64. Podaj plik źródłowy w języku Rust, plik nagłówkowy C++ z deklaracjami w przestrzeni nazw `quickjs_api` lub oba te pliki. W tym przykładzie używamy języka Rust na Macu z układem Apple.',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Skrypt wypisuje `42`. Każdy skrypt działa we własnym kontekście. Jeśli używasz C++, dodaj `header` do wywołania `quickjs()` i wymień katalogi z kodem źródłowym w `nativeDir`.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS wykonuje zadania obietnic z kolejki. Na najwyższym poziomie `await` musi zakończyć się bez zdarzeń zewnętrznych.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'Aby zapisać archiwum kodu źródłowego QuickJS, ustaw `CROSSBIND_QUICKJS_CACHE` na bezwzględną ścieżkę do katalogu poza `node_modules`. Domyślna ścieżka to `~/.crossbind/cache/quickjs`.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Rozszerzenie Lambda](/extensions/lambda/) pakuje `index.mjs` z punktem wejścia `index.handler`. Aby wybrać inny plik źródłowy, użyj `handler`. Pomiń `prebuilt`, aby [zbudować ze źródeł](/guide/node/#functions).',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'W przypadku Lambda i Vercel `prebuilt` wskazuje katalog względem katalogu głównego projektu. Dla każdej architektury `{arch}` dodaj `<name>.linux-<arch>.node`, `<name>.native.cjs` oraz ewentualne pliki z `data/`. Zastąp `<name>` nazwą projektu.',
    'Lambda and Vercel dependencies': 'Zależności dla Lambda i Vercel',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'W zainstalowanych zależnościach kompilacja pakuje JavaScript i JSON wczytywane przez `import` lub `require` ze ścieżkami podanymi jako literały. `#imports` musi wskazywać pliki tego samego pakietu. Kod projektu nie może importować plików `.json` przez ścieżki względne.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Dla pakietów, które podczas działania czytają pliki, wyznaczają ścieżki dla `require` lub używają `__dirname` albo `__filename`, zastosuj `runtimePackages`. Każdej bezpośredniej zależności przypisz ścieżki plików względem pakietu. Kompilacja automatycznie dołącza `package.json` i zastępuje `{arch}` architekturą docelową.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        'Przy imporcie ESM pliku JSON z `runtimePackages` użyj `with { type: \'json\' }`. JSON eksportuje tylko `default`.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Tylko funkcje obsługi zbudowane z `prebuilt` mogą importować powiązania z modułu wirtualnego `crossbind/native`. Node.js nie może wczytać go bezpośrednio. Te przykłady korzystają z dodatku, który eksportuje `rustDouble`.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Rozszerzenie Vercel](/extensions/vercel/) pakuje domyślny eksport z `serve.mjs` dla środowiska Node.js. Aby zmienić plik źródłowy, ustaw `handler`. Każda architektura ma osobny katalog Build Output API v3.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Rozszerzenie Raspberry Pi](/extensions/raspberry-pi/) buduje pakiet Debiana z pełnoekranową aplikacją w trybie kiosku dla systemu Linux ARM64. Ustawienie `labwc: true` zapisuje fragment konfiguracji w osobnym pliku `.labwc` i pozostawia autostart bez zmian. Jeśli aplikacja korzysta już z bundlera, wywołaj `piDeb()` i ustaw `without` na `["deb", "tar-gz"]`.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        'W `piKiosk()` użyj synchronicznej funkcji `prepare(directory)`, aby edytować tylko kopie plików z listy.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[Rozszerzenie FreeBSD](/extensions/freebsd/) korzysta z kompilatora Clang we FreeBSD amd64. W przypadku kompilacji skrośnej dodaj `clang`, `clang++` i `ld.lld` do `PATH`. Ustaw `CROSSBIND_FREEBSD_SYSROOT` lub opcję `sysroot` na ścieżkę bezwzględną do rozpakowanego systemu bazowego FreeBSD 14.4 amd64.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Rozszerzenie Fastly](/extensions/fastly/) lokalnie pakuje funkcję obsługi żądań HTTP. Użyj tej samej nazwy projektu co w pliku `fastly.toml`. Gotowy moduł Wasm musi eksportować `_start` i importować `fastly_http_resp.send_downstream`.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'Proces kompilacji pobiera brakujące archiwa i sprawdza ich sumy kontrolne przed uruchomieniem `Fastly CLI 18.0.0` oraz, dla C++, `WASI SDK 35`. W przypadku Rust pobiera też bibliotekę standardową dla `wasm32-wasip1`.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        'Uruchom `npx crossbind build`, aby utworzyć `handler.tar.gz`. Jeśli kompilujesz ze źródeł, wybierz `fastly-cpp` dla `main.cpp` lub `fastly-rust` dla `main.rs` z plikami `Cargo.toml` i `Cargo.lock`. Aby zmienić te ścieżki, użyj `cpp` lub `rust`. Dodatkowe pliki źródłowe wymień w `inputs`.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` wymaga Rust 1.99.1. Aby zmienić domyślny katalog pamięci podręcznej `~/.crossbind/cache/fastly`, przypisz zmiennej `CROSSBIND_FASTLY_CACHE` ścieżkę bezwzględną. Przy ustawieniu `CROSSBIND_FASTLY_OFFLINE=1` brak archiwum zatrzymuje kompilację, a Cargo używa opcji `--frozen`.',
    'Browser extensions': 'Rozszerzenia przeglądarek',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[Pakiet rozszerzeń przeglądarek](/extensions/web-extension/) kopiuje wskazane pliki z katalogu `source`. Dodaj wyskakujące okno i skrypt service worker zgodnie ze specyfikacją Manifest V3. Firefox uruchamia ten skrypt w tle. Zadeklaruj, jakie dane faktycznie zbiera rozszerzenie.',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Dla Chrome i Firefoksa dodaj `zip` do `PATH`. Wszystkie trzy przeglądarki używają profilu offline. Ustaw `connect-src \'self\'` i `script-src \'self\' \'wasm-unsafe-eval\'` dokładnie jak w przykładzie.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        'Uruchom `npx crossbind build`, aby utworzyć oba archiwa ZIP oraz archiwum kodu źródłowego rozszerzenia do Firefoksa. Jeśli korzystasz z Xcode na macOS, zaimportuj też `safari`, dodaj `safari` do `output`, a następnie dodaj poniższe wywołanie do `extensions`. Umieść obraz PNG o wymiarach 1024 × 1024 piksele w katalogu głównym projektu. Obie aplikacje, na macOS i na iOS, powstają bez podpisu.',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'We wszystkich trzech rozszerzeniach można edytować kopie plików i manifest w `prepare(directory, context, manifest)`. Zwróć `{ files: [...] }` z listą nowych plików.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Rozszerzenie Figma](/extensions/figma/) kopiuje wymienione pliki do `figma/`. W pliku `src/manifest.json` ustaw `main` na `code.js`, a `ui` na `ui.html`. Wstaw `new Uint8Array([/* crossbind.wasm */])` dokładnie raz w skrypcie interfejsu.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Rozszerzenie Obsidian](/extensions/obsidian/) nadaje folderowi wtyczki nazwę zgodną z wartością `id` w pliku `manifest.json`. Wstaw `new Uint8Array([/* crossbind.wasm */])` dokładnie raz w pliku `main.js`. Jeśli nie używasz `styles.css`, usuń ten plik z listy `files`.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'W przypadku Figma i Obsidian jako `wasm` możesz podać ścieżkę względem `root` lub funkcję, która przyjmuje kontekst kompilacji i zwraca `Uint8Array` bezpośrednio lub za pomocą obietnicy. Pomiń `wasm`, jeśli skrypt już zawiera bajty.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[Rozszerzenie VS Code](/extensions/vscode/) tworzy dwa pakiety VSIX za pomocą programu `vsce` dostępnego w `PATH`. Najpierw spakuj skrypty wskazane przez pola `main` i `browser` w pliku `package.json`. Każdy pakiet zawiera swój skrypt i wspólne pliki z listy `files`. Dodatkowe pliki wymień w `host` lub `web`.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'Zbuduj pakiety w macOS lub Linux za pomocą `@vscode/vsce` 4.1.1.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'W systemie macOS [rozszerzenie Adobe UXP](/extensions/uxp/) odczytuje manifest programu Photoshop w wersji 6. Ustaw `host.app` na `PS`, `host.minVersion` na `24.2.0` lub nowszą wersję, `requiredPermissions.enableAddon` na `true` i `addon.name` na `counter.uxpaddon`.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        'Każdej ścieżce wtyczki w `files` przypisz plik źródłowy z katalogu `root`. Ustaw `main` na `main.js`. Rejestrację modułu Node-API uzależnij od zdefiniowania makra `CROSSBIND_NODE_CHECK`. Uruchom `npx crossbind build`, aby utworzyć `dist/counter.node` do testów lokalnych. Jeśli nagłówki Node są w innym katalogu, ustaw `NODE_INCLUDE_DIR`.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Dla programu Photoshop wybierz `uxp` i ustaw `UXP_HYBRID_SDK` na ścieżkę do rozpakowanego SDK. Możesz też zastąpić `cpp`, `headers` i `rust` ustawieniem `prebuilt: "counter.uxpaddon"`. Lokalna wtyczka w `dist/<id>/` zawiera `mac/<arch>/counter.uxpaddon`. Pakiet `.ccx` utwórz osobno.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` testuje kod natywny w Node.js. Sprawdź wtyczkę osobno w Photoshopie.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[Rozszerzenie TV](/extensions/tv/) pakuje tę samą stronę dla telewizorów Samsung i LG. Umieść `config.xml`, `appinfo.json` oraz kwadratowy obraz PNG w katalogu głównym projektu. Oba manifesty powinny wskazywać pliki `index.html` i `icon.png`.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Oba wyniki obsługują własną ścieżkę `manifest`. Zwróć z `prepare(directory, context)` obiekt `{ files: [...] }` dla wygenerowanych zasobów. W Tizen `archive` określa nazwę pliku widżetu.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        'Przy ustawieniu `source: null` system webOS korzysta ze strony wybranej w `page`. Wymień pliki w `files` i pomiń `exclude` w pliku `appinfo.json`.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        'Do utworzenia niepodpisanego widżetu Tizen potrzebujesz `zip` i `unzip`. Pakiet IPK dla webOS wymaga `ares-package` oraz profilu `tv` w `ares-config`. Uruchom `npx crossbind build`, aby utworzyć oba archiwa.',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'W przypadku Android TV i Wear OS ustaw `ANDROID_HOME` na ścieżkę do SDK z platformą 36, Build Tools 37.0.0 i NDK 30.0.16248370. Zainstaluj JDK 17 lub nowszy i Gradle 9.8.1. Gradle działa offline, więc potrzebuje zależności w pamięci podręcznej. Sprawdź narzędzia poleceniem `npx crossbind doctor`.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'W macOS lub Linux uruchom raz z dostępem do sieci polecenie dla swojej platformy. `prepare()` pobiera zależności Gradle do `GRADLE_USER_HOME` (domyślnie `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        'W katalogu `main` umieść `AndroidManifest.xml`, `java/`, `res/` i ewentualnie `assets/`. Jako `id` podaj przestrzeń nazw Javy. W `cpp` wymień pliki źródłowe JNI, a w `headers` dodatkowe nagłówki. Domyślna nazwa dla `library` to `screen`.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Wybierz `arm64` raz, aby skompilować aplikację dla obu ABI. Każdy wariant generuje w `dist/` pliki `<name>-<output>.apk` i `<name>-<output>.aab` podpisane kluczem debugowania na potrzeby testów.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        'Obok [`app()`](/guide/apps/#config) wywołanie `androidTV({ banner })` daje aplikacji osobny pakiet dla telewizorów. Baner to plik PNG o wymiarach 320 × 180, którym telewizor przedstawia aplikację.',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` buduje tylko ten pakiet: `<name>-android-tv.apk`, a z kluczem przesyłania także `.aab`. Działa on od wersji Android 12 i zawiera też kod 32-bitowy, jedyny, który działa na wielu telewizorach. Google Play przyjmuje go oddzielnie od pakietu dla telefonu, na ścieżce TV i z własnym numerem kompilacji.',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        'W kodzie 32-bitowym `std::fstream` nie przechodzi w pliku poza 2 GiB, a `std::filesystem::resize_file` nie powiększa pliku ponad ten rozmiar. To ograniczenie biblioteki C++ z NDK. Do takich plików użyj `fopen` i `fseeko`.',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Na stronie funkcja `takeArrows()` z `@crossbind/extension-android-tv/page` sprawia, że strzałki pilota przenoszą fokus z kontrolki na kontrolkę. Na każdym innym urządzeniu nic nie robi.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Bez `app()` rozszerzenie buduje aplikację TV z Twoich własnych źródeł Android. Przygotuj ją raz:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Ta aplikacja jest kompilowana dla ARMv7 i ARM64 od poziomu API 31. W manifeście oznacz `android.software.leanback` jako wymagane, a `android.hardware.touchscreen` jako opcjonalne. Zadeklaruj aktywność z kategorią `LEANBACK_LAUNCHER` i baner.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Rozszerzenie Wear OS](/extensions/wear-os/) kompiluje aplikację dla ARM64 i x64 od poziomu API 33. W manifeście oznacz `android.hardware.type.watch` jako wymagane, zadeklaruj aktywność z kategorią `LAUNCHER` i ustaw `com.google.android.wearable.standalone` na `true`.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Na Macu zainstaluj Xcode, wybrane SDK i XcodeGen. Wywołaj `swiftui()` raz dla wszystkich trzech platform. Podaj pliki w `swift`, plik źródłowy w `cpp` oraz nagłówek pomostowy w `header` względem `root`. W `headers` wymień dodatkowe nagłówki, a w `resources` pliki do skopiowania do katalogu głównego pakietu aplikacji.',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'Domyślnie minimalna wersja systemu odpowiada wersji każdego SDK. Ustawienie `deployment` zmienia ją dla wszystkich platform. W `resources` wymień pojedyncze pliki o unikatowych nazwach.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'Opcjonalnie ustaw `rust` na katalog pakietu `no_std` z plikiem `Cargo.lock`. Plik obiektowy nie może zawierać nierozwiązanych symboli. Zainstaluj Rust nightly z `rust-src` i wybierz zestaw narzędzi za pomocą `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` zapisuje `Counter.app` i `lib<sdk>-arm64.a` w `dist/<platform>/<arch>/`. Aplikacje na urządzenia pozostają bez podpisu. Aplikacje symulatora otrzymują podpis ad hoc.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[Rozszerzenie visionOS](/extensions/visionos/) używa `xros` dla urządzenia i `xrsimulator` dla symulatora.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[Rozszerzenie tvOS](/extensions/tvos/) używa `appletvos` dla Apple TV i `appletvsimulator` dla symulatora.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[Rozszerzenie watchOS](/extensions/watchos/) używa `watchos` dla Apple Watch i `watchsimulator` dla symulatora. Kompilacje dla urządzeń ARM64 wymagają watchOS 26.0 lub nowszego.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[Rozszerzenie HarmonyOS](/extensions/harmonyos/) przygotowuje moduł ARM64 w `dist/entry/` bez SDK. Każdy klucz modułu określa nazwę biblioteki natywnej. Zaimportuj `libcounter.so` i `librustcounter.so` w ArkTS. Most otrzymuje nazwę modułu za pośrednictwem makra `CROSSBIND_HARMONY_NAME`.',
    'Merge `dist/entry/` into an existing application module.':
        'Połącz `dist/entry/` z istniejącym modułem aplikacji.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        'Aby skompilować `dist/arm64-v8a/*.so`, wybierz `harmonyos-native` i ustaw `OHOS_NDK_HOME` na katalog `openharmony/native` zestawu SDK. Rust wymaga platformy docelowej `aarch64-unknown-linux-ohos`. Jeśli używasz własnego katalogu sysroot, ustaw `OHOS_RUST_SYSROOT`. Zbuduj pakiet HAP osobno w DevEco Studio. Aplikacja musi zawierać wersję `libc++_shared.so` zgodną z SDK.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Do testów z Node-API 7 wybierz wyjście `harmonyos-node`, platformę `macos` lub `linux` oraz `arch: process.arch`. Użyj `CROSSBIND_HARMONY_NODE`, aby wybrać kod Node w moście. CMake 3.18 lub nowszy kompiluje `dist/host/*.node` do testów lokalnych.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        'Zainstaluj [rozszerzenie Godot](/extensions/godot/) i odpowiednie szablony eksportu. Włącz wtyczkę crossbind w Godot. Jeśli używasz Gradle i [OpenXR](/reference/js/xr/#godot), pozostaw `godot()`, aby wyeksportować APK dla ARM64 lub App Bundle dla Google Play.',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'W przypadku telefonów z Androidem ta konfiguracja obejmuje `arm64-v8a` i `x86_64`. Użyj standardowego szablonu APK, wyłącz Gradle i ustaw `package/unique_name` na konkretny identyfikator, np. `com.example.game`.',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'Zainstaluj JDK 17 i `python3`. Ustaw `ANDROID_HOME` tak, aby wskazywał na SDK z Build Tools w wersji 35 lub nowszej.',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Kompilacje debugowe i kompilacje wydania bez klucza przesyłania tworzą APK podpisany do testów. Aby uzyskać APK i AAB do wydania, skonfiguruj [klucz przesyłania](/guide/google-play/#upload-key) i podaj w `BUNDLETOOL_CLASSPATH` plik JAR narzędzia bundletool oraz jego zależności.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'Dla AAB użyj Godot 4.6.3 z odpowiednimi szablonami. Kompilacja wymaga `targetSdkVersion` co najmniej 36 oraz takiej samej lub wyższej wartości `compileSdkVersion`.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "W przypadku telewizora zachowaj `godot()` i ustaw `arch: ['arm64', 'arm']`, ponieważ na wielu telewizorach działa tylko kod 32-bitowy. W ustawieniach eksportu wybierz `arm64-v8a` i `armeabi-v7a`, użyj budowania przez Gradle, ustaw `gradle_build/min_sdk` na `31` i włącz `package/show_in_android_tv`. Na potrzeby Google Play dodaj baner i opcjonalne `android.hardware.touchscreen` do manifestu w szablonie budowania Android projektu.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        'Zmień `platforms` dla pozostałych platform docelowych. Kompilacje dla macOS są domyślnie uniwersalne. W systemach Windows i Linux każde ustawienie wstępne wybiera jedną architekturę procesora za pomocą `binary_format/architecture` (`x86_64` lub `arm64`).',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Domyślną architekturą dla systemów Linux i Windows jest x64. Dla ARM64 podaj `-a arm64` i ustaw `binary_format/architecture` na `arm64` w profilu eksportu. W projekcie z osobnym profilem dla każdego procesora `-a` wybiera profil.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Na Macu z Xcode skonfiguruj `application/export_project_only=true` i `application/bundle_identifier` w ustawieniach eksportu dla iOS. Kompilacja dla urządzenia tworzy niepodpisane archiwum `.xcarchive`, a dla symulatora niepodpisaną aplikację `.app`.',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Szablon symulatora iOS w Godot 4.6.1 zawiera tylko `x86_64`. Symulator `arm64` wymaga zgodnego szablonu i zgodnego rozszerzenia GDExtension.',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Zależności Rust wymagają szablonu symulatora `arm64`. Użyj `-a device`, aby zbudować tylko archiwum dla urządzenia.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'W systemie macOS [rozszerzenie Unity](/extensions/unity/) pakuje skrypty C# i biblioteki natywne dla Unity 6000.3. Każdy klucz w `libraries` nadaje nazwę bibliotece. Podaj plik źródłowy C++, samodzielny plik Rust lub plik `.dylib` dla architektury Twojego komputera.',
    'The package `displayName` defaults to `assembly`.':
        'Domyślnie `displayName` pakietu ma wartość `assembly`.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Wymień dodatkowe nagłówki C++ w `headers`, a testy C# w `tests`. Uruchom `npx crossbind build`, aby utworzyć archiwum `dist/org.example.counter-1.0.0.tgz` z podpisem ad hoc pliku `libcounter.dylib`. Pakowanie nie wymaga edytora Unity.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Rozszerzenie Unreal Engine](/extensions/unreal/) używa `zip` do spakowania źródeł wtyczki i skompilowanych bibliotek DLL dla Win64 do archiwum `Counter-Win64.zip`. Zadeklaruj biblioteki DLL w `RuntimeDependencies` w regułach kompilacji. Pakowanie nie uruchamia UnrealBuildTool.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        'W pliku `Counter.uplugin` ustaw `FileVersion` na `3`, a `SupportedTargetPlatforms` na `["Win64"]`. Zadeklaruj jeden moduł typu `Runtime` o nazwie `Counter` i ustaw `PlatformAllowList` na `["Win64"]`.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Na Macu z układem Apple [rozszerzenie Defold](/extensions/defold/) kompiluje `libcounter.a` dla `arm64-osx` bez wywoływania narzędzia Extender. Nazwa w `ext.manifest` musi odpowiadać nazwie w `DM_DECLARE_EXTENSION` w kodzie mostka C++.',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        'Wskaż plik źródłowy C++ w `cpp`, samodzielny plik Rust w `rust` lub oba. Domyślnie `library` przyjmuje wartość `name`. Skopiuj do gry tylko jeden z katalogów `dist/cpp/counter/` i `dist/rust/counter/`.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'W systemie macOS [rozszerzenie Cocos Creator](/extensions/cocos/) przypisuje każdej ścieżce docelowej w `files` plik źródłowy z katalogu `root`. Pakuje pliki TypeScript, CMake oraz źródła kodu natywnego do `Counter-Creator-3.8.7.zip` bez kompilacji.',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        'Każdy plik źródłowy musi zawierać dane i mieć co najwyżej 1 MiB. Łączny limit wynosi 32 MiB. Najpierw wyeksportuj projekt dla systemu macOS, aby utworzyć plik `native/engine/mac/CMakeLists.txt`.',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        'Zainstaluj `zip` i `unzip`. Aby dodać zaufane archiwum do projektu wyeksportowanego z Creator 3.8.7, wywołaj funkcję udostępnioną przez eksport nazwany `install(project, archive, { name: "Counter", files: Object.keys(files) })`. Lokalne zmiany zostaną zachowane.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Rozszerzenie Steam Deck](/extensions/steam-deck/) używa `tar` w systemie macOS lub Linux do spakowania całego katalogu `export/`. Podaj plik wykonywalny dla systemu Linux x64 zlinkowany statycznie lub z biblioteką glibc. Pomiń dowiązania symboliczne i zarezerwuj nazwę `launch.sh` dla skryptu startowego.',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Zastąp przykładowe identyfikatory własnymi. Archiwum `.steam.tar.gz` zawiera lokalny podgląd SteamPipe. Kompilacja odbywa się bez logowania i przesyłania plików. Jeśli aplikacja dla systemu Linux x64 już deklaruje swój plik wykonywalny, zachowaj bieżącą wartość `output` i wywołanie `steamDeck({ appId, depotId })` i pomiń `deckGame()`.',
    'Type declarations': 'Deklaracje typów',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Użyj `sync` lub `promise` jako stylu generowanych deklaracji. Z `-sJSPI` w `linkFlags` jest to samo z siebie `promise`.',
    'License metadata': 'Metadane licencji',
    'Tag identifying the source revision in the license information.':
        'Tag, który wskazuje rewizję źródeł w informacjach o licencji.',
    'Runtime settings': 'Ustawienia środowiska uruchomieniowego',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Jedno budowanie może obejmować kilka platform naraz. [Wybierz wynik w wierszu poleceń](/reference/cli/build/), aby je zawęzić. Workery i pliki konfiguruj przy inicjalizacji modułu.',
    none: 'brak',
    App: 'Aplikacja',
    Export: 'Eksport',
};
