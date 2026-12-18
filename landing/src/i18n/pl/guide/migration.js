// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Polish, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': 'Migracja z wersji cpp.js 1.x',
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        'Co się zmieniło między wersją cpp.js 1.0.4 a wersją crossbind 2.0: nazwy, pakiety, konfiguracja, CLI i Runtime API, z krokami przeniesienia projektu.',
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        'crossbind to cpp.js pod nową nazwą, z tym samym modelem importowania plików nagłówkowych. Wykonaj kroki po kolei; większość projektów potrzebuje pierwszych pięciu. [Dokumentacja cpp.js 1.x](https://v1.crossbind.dev) pozostaje dostępna online.',
    'What was renamed': 'Co zmieniło nazwę',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, CLI i rdzeń',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, siedem wtyczek',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind()` z pakietu `crossbind`, jedna wtyczka dla każdego bundlera ([krok 4](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package':
        '`@cpp.js/package-<name>`, wszystkie platformy w jednym pakiecie',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, podzielony według platform: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, tylko dla autorów pakietów',
    '`.cppjs/` cache directory': 'katalog pamięci podręcznej `.cppjs/`',
    '`~/.cppjs.json` system config': 'konfiguracja systemowa `~/.cppjs.json`',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': 'symbol zastępczy `_CPPJS_DATA_PATH_` w `env`',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        'identyfikatory pakietów i frameworków iOS `org.js.cpp.<name>`',
    '`bugra9/cpp.js` Docker image': 'obraz Docker `bugra9/cpp.js`',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        '`ghcr.io/crossbind/web` i `ghcr.io/crossbind/android`, przypięte skrótem wewnątrz CLI',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        'Wersja cpp.js 1.0.4 ze stycznia 2025 była ostatnim wydaniem 1.x. Aktualna jest wersja crossbind {release}, z tagiem npm `{tag}`; [lista zmian](/changelog/) obejmuje obie linie.',
    'Coming from a cpp.js 2.0 beta?': 'Przechodzisz z wersji beta cpp.js 2.0?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        'Wersje beta 2.0 publikowane jako cpp.js miały już opisane tu konfigurację, CLI i Runtime API; dotyczą Cię tylko zmiany nazw z tabeli: nazwy pakietów, nazwa pliku konfiguracji, nazwa CLI i identyfikatory natywne. Ostatnia dokumentacja cpp.js pozostaje dostępna pod adresem [cpp.js.org](https://cpp.js.org/).',
    '1. Requirements': '1. Wymagania',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        'crossbind wymaga **środowiska Node.js 24.20 lub nowszego**; platforma cpp.js wymagała wersji 18. Docker, CMake 3.28+ dla platform mobilnych oraz Xcode z narzędziem CocoaPods dla systemu iOS się nie zmieniły. Do pierwszego stabilnego wydania pakiety crossbind mają tag npm `{tag}`, więc polecenia instalacji zawierają `{suffix}`.',
    '2. Replace the packages': '2. Zastąp pakiety',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Pakiet 1.x zawierał razem pliki binarne dla web, Android i iOS. Biblioteka 2.x jest podzielona według platform: `-wasm` dla przeglądarki, Node.js i edge, `-android` i `-ios` dla aplikacji i React Native, `-wasi` dla WASI. `crossbind add` instaluje metapakiet, `@crossbind/extension-gdal`, z wariantem każdej budowanej platformy.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'Wszystkie jedenaście bibliotek 1.x (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP i zlib) zostało opublikowanych, a obok nich pojawiły się nowe; wymienia je strona [Biblioteki](/extensions/#libraries).',
    '3. Rename and update the config': '3. Zmień nazwę i zaktualizuj konfigurację',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        'Zmień nazwę pliku `cppjs.config.js` na `crossbind.config.js`. Przenieś ustawienia projektu na najwyższy poziom i wymień rozszerzenia, których używa projekt.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Biblioteki stają się rozszerzeniami.** `dependencies: [proj]` staje się `extensions: [proj()]`, importowanym z `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` instaluje je z pakietami dla budowanych platform.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Ustawienia dla platform zmieniają miejsce.** Wybieraj platformy i wyniki w projekcie. Dane, środowisko i flagi zapisuj jako funkcje, gdy zależą od celu.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Ustawienia dostępne w nowym formacie opisuje strona [Konfiguracja](/reference/config/crossbind-config/).',
    '4. Swap the bundler plugin': '4. Zamień wtyczkę bundlera',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        'Rollup, Webpack i Rspack przyjmują tę samą funkcję `crossbind()` w miejscu wtyczki cpp.js; z konfiguracji Webpack i Rspack znikają też wiersze `getRule()` i `getDevServerConfig()` wtyczki, ponieważ `crossbind()` dodaje oba. Konfiguracja Metro trafia do `crossbind(...)`, a aplikacja React Native instaluje `@crossbind/extension-react-native` i `@crossbind/extension-react-native-ios` zamiast `@cpp.js/plugin-react-native`. Zobacz [Wtyczki bundlerów](/reference/extension-options/tools/) i [React Native](/guide/react-native/#metro).',
    '5. Update the JavaScript': '5. Zaktualizuj kod JavaScript',
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Importy plików nagłówkowych zachowują swoje ścieżki, z nowymi nazwami pakietów bibliotek, takimi jak `@crossbind/extension-gdal/gdal.h`. `initNative()` przyjmuje opcje, których nie przyjmowała funkcja `initCppJs()`: tryb worker, trwała pamięć, zmienne środowiskowe ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Funkcje pomocnicze zwracanego modułu zachowują nazwy: `toArray`, `toVector`, `getFileBytes`, `getFileList` i `autoMountFiles`. Zmieniły się dwie rzeczy:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` to teraz `getRandomPath()`.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Pliki przeglądarki nie są już w `/virtual/`. Są montowane w `/memfs/<app>/` albo, z trwałą pamięcią, w `/opfs/<app>/` ([Pliki](/guide/files/)). `autoMountFiles` zwraca nowe ścieżki, więc kod, który używa tylko tego, co zwraca ta funkcja, nadal działa; zapisane na sztywno ścieżki `/virtual/...` nie działają.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        '`process.env.CROSSBIND_APP_PLATFORM` z wcześniejszych wersji beta 2.0 to teraz `process.env.CROSSBIND_PLATFORM` ([Strona i urządzenie](/reference/app/page/#the-device)): budowanie zastępuje tylko nową nazwę.',
    '6. CLI and output names': '6. CLI i nazwy wynikowe',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        'Uruchom `crossbind build`. Użyj `-p` dla platform, `-a` dla architektur, `-t` dla wątkowości (`st` lub `mt`), `-o` dla wyników i `-b` dla typu kompilacji. Na przykład `crossbind build -p wasm -o node -t st` buduje jednowątkowy moduł Node.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Uruchom `crossbind config`, aby zobaczyć ustawienia, `crossbind config set NAME value`, aby zmienić jedno z nich, lub `crossbind config delete NAME`, aby je usunąć.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        'Z `CROSSBIND_RUNNER=docker-exec crossbind build` kontener uruchamia się automatycznie. `crossbind docker-exec delete` usuwa kontenery obszaru roboczego i przerywa budowania, które nadal z nich korzystają.',
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Wcześniejsze wersje mogły zapisać domyślnego runnera przy zmianie innego ustawienia. crossbind odczytuje `DOCKER_RUN`, `DOCKER_EXEC` i `LOCAL` w `~/.crossbind/config.json` jako `docker`, `docker-exec` i `local`, bez przepisywania pliku. Aby zapisać nową nazwę, uruchom na przykład `crossbind config set RUNNER docker`. Dla `REMOTE` wybierz `remote` dla własnego serwera lub `cloud` dla usługi crossbind cloud. `CROSSBIND_RUNNER` ma pierwszeństwo przed plikiem i wymaga nowych nazw.',
    'New in 2.x.': 'Nowość w 2.x.',
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: cel jest częścią nazwy pliku.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, na przykład `wasm-wasm32-mt-release` lub `android-arm64-v8a-mt-release`. Ten folder zapisuje tylko biblioteka: aplikacja trzyma własne archiwum w `.crossbind/prebuilt/`, a folder `dist/prebuilt/` pozostawiony w aplikacji przez wcześniejszą wersję nie jest już używany, więc go usuń.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Skrypt lub Worker Cloudflare, który importuje zbudowany moduł po nazwie pliku, wymaga nowej ścieżki; aktualne nazwy pokazują strony [Node.js](/guide/node/) i [Edge](/guide/edge/).',
    '7. Rebuild native apps': '7. Zbuduj ponownie aplikacje natywne',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        'Frameworki iOS mają identyfikator `dev.crossbind.<name>` zamiast `org.js.cpp.<name>`. W projekcie React Native uruchom ponownie `pod install` i zbuduj ponownie obie platformy; po stronie JavaScript nic poza krokiem 5 nie jest potrzebne.',
    'What you gain, optional': 'Co zyskujesz, opcjonalnie',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): importy `.rs`, `cargo({ … })` i pakiety `rust({ crate })`.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Programy](/guide/executables/): budowanie `platform: 'wasi'` i narzędzia wiersza poleceń `-standalone-wasi`.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[Wątki i workery](/guide/threads/): `threading: 'mt'` i tryb worker.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Pliki](/guide/files/): trwała pamięć OPFS w przeglądarce.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        'Wygenerowane typy TypeScript przez `dts`, zobacz stronę [Konfiguracja](/reference/config/crossbind-config/).',
    Checklist: 'Lista kontrolna',
    'Node.js 24.20 or newer.': 'Node.js 24.20 lub nowszy.',
    'Packages swapped; one library variant per platform.': 'Pakiety zastąpione; jeden wariant biblioteki na platformę.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        'Nazwa pliku zmieniona na `crossbind.config.js`, importy zależności i ustawienia celów zaktualizowane.',
    'Bundler plugin import renamed.': 'Zmieniona nazwa importu wtyczki bundlera.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` to `initNative`; brak zapisanych na sztywno ścieżek `/virtual/`.',
    'Build scripts use the new CLI flags and output names.':
        'Skrypty budowania używają nowych flag CLI i nazw wynikowych.',
    'Mobile: pods reinstalled, both apps rebuilt.':
        'Platformy mobilne: pody zainstalowane ponownie, obie aplikacje zbudowane ponownie.',
    Versions: 'Wersje',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        'Wersja cpp.js 1.0.4 ze stycznia 2025 była ostatnim wydaniem 1.x. Aktualna jest wersja crossbind {release}; [lista zmian](/changelog/) obejmuje obie linie.',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        'crossbind wymaga **środowiska Node.js 24.20 lub nowszego**; platforma cpp.js wymagała wersji 18. Docker, CMake 3.28+ dla platform mobilnych oraz Xcode z narzędziem CocoaPods dla systemu iOS się nie zmieniły.',
};
