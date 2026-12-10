// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Polish, keyed by its English.
export default {
    'Customizing a build': 'Dostosowywanie kompilacji',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Zmień to, co buduje crossbind: ustawienie dla celu, zależność zbudowaną po swojemu albo własny przepis biblioteki, zaczynając od najmniej inwazyjnej zmiany.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind wybiera wartość domyślną dla każdej flagi budowania, zmiennej środowiskowej, ścieżki i łańcucha narzędzi. Gdy któraś nie pasuje, zmień jak najmniej: wpis `targetSpecs` przed nadpisaniem zależności, a nadpisanie przed własnym przepisem.',
    'Start with the least invasive': 'Zacznij od najmniej inwazyjnej zmiany',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Każde nadpisanie sprawia, że budowanie różni się od domyślnego w sposób łatwy do przeoczenia: hook w `crossbind.build.js` robiący to, co mógłby zrobić `targetSpecs[].specs.binary.emccFlags`, utrudnia utrzymanie i zrozumienie projektu. W kolejności preferencji:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Bez nadpisania: wyraź ograniczenie jako [filtr celów](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs` dla deklaratywnej zmiany dla celu, łącznie ze zmiennymi środowiskowymi działającego modułu ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Hooki w `crossbind.build.js`, które autor biblioteki pisze, aby pobrać jej źródła i uruchomić jej budowanie ([poniżej](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json` dla wartości domyślnych tej maszyny.',
    'You want to': 'Chcesz',
    Use: 'Użycie',
    'Change something for every build': 'Zmienić coś dla każdej kompilacji',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Prawdopodobnie nic: wpis `targetSpecs` z precyzyjnym filtrem',
    'Change something for one platform, runtime or build type':
        'Zmienić coś dla jednej platformy, środowiska uruchomieniowego lub typu kompilacji',
    'A `targetSpecs` entry with that filter': 'Wpis `targetSpecs` z tym filtrem',
    'Pass an environment variable to the running module': 'Przekazać zmienną środowiskową działającemu modułowi',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, funkcja, gdy zależy od stanu',
    'Build a dependency another way, or leave it out': 'Zbudować zależność inaczej albo ją pominąć',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` lub `without` w `crossbind.config.js` ([poniżej](#dependencies))',
    'Patch the source of a library you wrap': 'Załatać źródła biblioteki, którą opakowujesz',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` lub `sourceReplaceList` w jej `crossbind.build.js`',
    'Set the Xcode team, or pick a runner other than Docker': 'Ustawić zespół Xcode albo wybrać runner inny niż Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Każdy punkt nadpisania, z tym, co zmienia, i przykładem: [Punkty nadpisania](/reference/config/overrides/).',
    'Build a dependency your way': 'Zbuduj zależność po swojemu',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Aplikacja, która potrzebuje biblioteki, na przykład `@crossbind/extension-zlib`, zbudowanej inaczej niż jej opublikowana wersja wstępnie zbudowana (inna wersja, więcej flag budowania, załatane źródła, funkcja, której brakuje wersji wstępnie zbudowanej), albo pominiętej lub zastąpionej, mówi o tym przez `overrides` i `without` w swoim pliku `crossbind.config.js`. crossbind przebudowuje wtedy wskazane biblioteki ze źródeł na każdej platformie, wasm przez wtyczki bundlerów, Android przez wtyczkę Gradle dla React Native, a iOS przez `pod install`, i linkuje je zamiast wstępnie zbudowanych. Oba ustawienia są czytane tylko w budowanym projekcie: własna konfiguracja biblioteki niczego nie zmienia dla aplikacji, która ją linkuje.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Własne flagi funkcji biblioteki, na przykład `gdal({ features: { jpeg2000: true, curl: false } })`, nie wymagają nadpisania: prosi o nie jej wywołanie, a wersja wstępnie zbudowana inaczej przebudowuje się ze źródeł tak jak biblioteka z nadpisanym przepisem ([Biblioteki](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Klucze przepisu, które można nadpisać: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (domyślnie dopisuje; `{ set: [...] }` zastępuje), `getBuildParams` (łańcuchowo: najpierw otrzymuje bazową funkcję przepisu, potem własne argumenty przepisu, które musi przekazać do `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Jednorazowe przebudowanie bez pliku: `CROSSBIND_REBUILD_DEPS=all` (albo lista nazw rozdzielonych przecinkami) jako zmienna środowiskowa lub `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'We własnym budowaniu biblioteki nadpisanie lub `without`, które zmienia zależność, jest zgłaszane przy każdym budowaniu i zatrzymuje budowanie, które npm uruchamia przed publikacją (`prepublishOnly`, `prepack`): jej użytkownicy linkowaliby zależność tak, jak mówi jej przepis. Stary plik `crossbind.overrides.js` zatrzymuje budowanie i podaje, gdzie teraz trafiają jego wpisy.',
    'How a rebuild works': 'Jak działa przebudowanie',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'Budowanie kompiluje zależność ze źródeł do `<app>/.crossbind/deps/<name>/` i zapisuje znacznik `.crossbind-rebuild.json` z kluczem będącym skrótem jej nazwy, `nativeVersion`, wersji pakietu i nadpisania. Nowe wydanie pakietu zależności powoduje jej ponowne przebudowanie, bo jego przepis może zbudować to samo wydanie projektu źródłowego inaczej, tak jak przepis, który dodaje łatkę.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Każde wczytanie konfiguracji przyjmuje znacznik, którego klucz nadal pasuje, a ścieżki zależności przełączają się na przebudowany `dist`. Działa to między procesami: Android przebudowuje się podczas konfiguracji Gradle, a krok konfiguracji CMake przejmuje nowe ścieżki.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Wtyczka dla systemu Android przekazuje do CMake znacznik przebudowanego zestawu (`-DCROSSBIND_DEPS_STAMP`), więc zmiana nadpisań ponownie uruchamia konfigurację CMake i nie trzeba ręcznie czyścić folderu `.cxx`.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Przebudowania przebiegają cel po celu: dodanie później platformy lub ABI kompiluje tylko brakujące cele. Jednoczesne budowania tej samej zależności czekają na siebie nawzajem na pliku blokady (`<name>.lock`).',
    'Removing an override': 'Usuwanie nadpisania',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Nadpisanie, które zmienia przepis, czyli cokolwiek poza `rebuild: true`, zmienia klucz znacznika, więc jego usunięcie przywraca wstępnie zbudowane artefakty przy następnym budowaniu.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Samo `{ rebuild: true }` ma klucz taki jak brak nadpisania, bo jego wynik jest taki sam, więc jego artefakty pozostają w użyciu po jego usunięciu. Aby przywrócić wstępnie zbudowane, usuń pamięć podręczną:',
    'Sharp edges': 'Pułapki',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Kluczem funkcji nadpisania jest ich tekst źródłowy.** Wartość przechwycona z zewnątrz nie zmienia klucza, więc jej edycja zachowuje starą pamięć podręczną: wpisuj każdą wartość wewnątrz funkcji.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Niekompletne przebudowanie, na przykład pozostawione przez przerwane budowanie albo bez `dist/prebuilt/CMakeLists.txt`, liczy się jako brakujące i buduje się ponownie; proces, który tylko je czyta, zapisuje wiersz w logu i wraca do wstępnie zbudowanych artefaktów.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Zależność bez przepisu `crossbind.build`, która nie publikuje budowania ze źródeł, zapisuje w logu `using prebuilt` i nie jest przebudowywana.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS przyjmuje nadpisania podczas instalacji podów:** polecenie prepare z pliku podspec uruchamia przebudowanie i dostarcza xcframework. Po zmianie `overrides` lub `without` uruchom ponownie `pod install`, bo samo budowanie w środowisku Xcode zachowuje poprzednie artefakty.',
    "A library's recipe": 'Przepis biblioteki',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Plik `crossbind.build.js` biblioteki mówi, jak pobrać i zbudować kod projektu źródłowego, który ona opakowuje; aplikacja nigdy go nie pisze. We własnych bibliotekach crossbind każdy wariant platformy ma taki plik, w `extensions/<name>/<platform>/crossbind.build.js`, który importuje lub rozszerza wspólny przepis z `extensions/<name>/base/build.mjs`. Budowanie scala jego eksporty z `config.build` pliku `crossbind.config.js` leżącego obok.',
    'You need to': 'Musisz',
    'Download an upstream tarball': 'Pobrać archiwum tar projektu źródłowego',
    'Pass CMake or configure flags': 'Przekazać flagi CMake lub configure',
    'Patch source files between the download and the build': 'Załatać pliki źródłowe między pobraniem a budowaniem',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList` albo `sourceReplaceList` dla każdego celu w budowaniu `configure`',
    'Backport an upstream fix the pinned release lacks':
        'Przenieść poprawkę z projektu źródłowego, której brakuje przypiętemu wydaniu',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Zacznij od najprostszego hooka, który działa: większość bibliotek potrzebuje tylko `getURL`, `buildType` i `getBuildParams`. Najmniejsza z nich, biblioteka zlib:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Budowanie autotools, na przykład biblioteki OpenSSL, wskazuje swój program configure i przekazuje flagi dla każdej platformy:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` łata rozpakowane źródła raz, dla wszystkich celów. Budowanie `configure` może też łatać kopię każdego celu: `sourceReplaceList(target, depPaths)` działa po skopiowaniu źródeł do katalogu budowania celu, a jego `paths` są względne wobec tego katalogu.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Każdy hook z jego argumentami: [crossbind.build.js](/reference/config/crossbind-build/), a `state` i `target`, które otrzymują: [Stan budowania i cele](/reference/config/build-state/). Tworzenie własnego pakietu biblioteki: [Publikowanie pakietów](/guide/publishing-a-library/).',
    'Anti-patterns': 'Antywzorce',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Zastępowanie całego budowania funkcją `build: async (state)` tam, gdzie wystarczy `getBuildParams`: implementujesz od nowa to, co crossbind już robi. Najpierw nadpisz flagi.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Ustawienia projektu w `~/.crossbind/config.json`: ten plik należy do tej maszyny i CI go nie ma. Miejsce ustawień projektu to `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Flagi Emscripten jednocześnie w `targetSpecs` i `getBuildParams`: wybierz jedno miejsce.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Ręczna edycja rozpakowanych źródeł projektu źródłowego zamiast przez `replaceList`: łatka `replaceList` przetrwa podbicie wersji, a ręczna edycja nie.',
};
