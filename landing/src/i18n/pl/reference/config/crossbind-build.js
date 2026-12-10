// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Polish, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        'Każdy eksport pliku hooków budowania pakietu i moment, w którym CLI wywołuje każdy z nich.',
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Plik autora pakietu: jak pobrać i zbudować bibliotekę projektu źródłowego, którą pakiet opakowuje. Aplikacje nigdy go nie piszą. Budowanie scala jego eksporty z `config.build` pliku `crossbind.config.js` obok niego.',
    Shape: 'Kształt',
    Source: 'Kod źródłowy',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        'Adres URL archiwum tar (tarball) projektu źródłowego, które CLI pobiera i rozpakowuje do `state.config.paths.build`. `version` to pole `nativeVersion` z `package.json`.',
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        'Inne adresy URL https, które udostępniają to samo archiwum tar. Gdy pobieranie z `getURL` się nie powiedzie albo jego bajty nie zgadzają się z `sha256`, CLI próbuje ich po kolei. Wiersze licencji i SBOM nadal wskazują `getURL`.',
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        'Suma kontrolna archiwum tar zwracanego przez `getURL`, sprawdzana przy pobieraniu. Wiersze licencji i SBOM oraz blok zapisu pochodzenia pakietu `-bin` biorą ją stąd, a pakiet publikujący pliki binarne jej wymaga.',
    'Build system': 'System budowania',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` uruchamia kroki konfiguracji i budowania CMake. `'configure'` uruchamia `./configure && make` dla projektu autotools, tak jak robi to [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl).",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "Z `buildType: 'configure'`: skrypt konfiguracyjny do uruchomienia. W OpenSSL to `./Configure`, z wielką literą C.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "Z `buildType: 'configure'`: krok make podzielony na fazy tam, gdzie jedno `make` nie wystarcza, tak jak OpenSSL potrzebuje `make all`, a potem `make install`.",
    'Tools and vendored copies': 'Narzędzia i dołączone kopie',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Tylko w pakiecie `-bin`: mapa jego narzędzi. Na jej podstawie budowanie wyprowadza nakładki poleceń npm (shims), `.npmignore`, `crossbind-bin.json` i narzędzie wielowywołaniowe (multicall), a do `package.json` zapisuje `crossbind.provenance` i licencję złożoną. Jej schemat znajduje się w [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        'Kod stron trzecich, który projekt źródłowy wkompilowuje do artefaktu, według platformy, na przykład wbudowane kodeki biblioteki GDAL. `crossbind licenses` tworzy z niego wiersze informacji o licencjach i SBOM, z tekstami licencji z drzewa źródeł, które budowanie kopiuje do `dist/licenses/<name>/`, więc pakiet zainstalowany z npm nadal je ma.',
    'Configure step': 'Krok konfiguracji',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Dodatkowe flagi CMake `-D` albo argumenty `configure`. `target` to cel budowania, `{ platform, arch, runtime, … }`; `depPaths` to ścieżki zależności tego celu, `depPaths.<libName>.header` i `.lib`; `ext` to `'so'` w systemie Android i `'a'` gdzie indziej; a `buildPath` to folder budowania celu. Rozgałęziaj według `target.platform`, na przykład `'wasm'`, `'android'` lub `'ios'`, i według `target.runtime`, `'st'` lub `'mt'`.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        'Zmienne środowiskowe budowania, takie jak `CFLAGS`, `CXXFLAGS` i `LDFLAGS`, każda jako ciąg `NAME=value`. To nie `targetSpecs[].specs.env` z `crossbind.config.js`, które ustawia środowisko, w którym działa kod.',
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        'Biblioteki dodawane do wiersza linkowania poza tymi, które linkują `dependencies`. Rzadko potrzebne: większość bibliotek projektów źródłowych deklaruje własne.',
    'Changing the source': 'Zmiana kodu źródłowego',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        'Zmienia rozpakowany kod źródłowy przed konfiguracją: `regex` jest dopasowywany do plików wskazanych przez `paths`, wzorców glob względem `state.config.paths.build`, i zastępowany przez `replacement`. Kompilacja wasm biblioteki GDAL w ten sposób warunkowo wyłącza funkcję wewnętrzną procesora (intrinsic), kompilacja curl podstawia Fetch API narzędzia Emscripten, a kompilacja SQLite dla systemu Android naprawia swój plik Makefile.',
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        '`replaceList` jako funkcja, dla wyrażenia regularnego lub zamiany utworzonych z celu i ścieżek jego zależności.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        'Ujednolicone pliki różnic (unified diff) względem wydanego kodu źródłowego, ze ścieżkami względem jego folderu głównego, nakładane raz przez `git apply` przed `replaceList`, więc git musi być w `PATH`. Łatka, której nie da się nałożyć, zatrzymuje budowanie, a dodanie, zmiana lub usunięcie łatki ponownie rozpakowuje kod źródłowy i buduje od nowa każdy cel. `advisories` wskazuje, co naprawia łatka, więc bot zależności przestaje zgłaszać te ostrzeżenia dotyczące bezpieczeństwa dla przypiętego wydania. Łatka znika, gdy wydanie ją zawiera. zlib, jpegturbo i expat przenoszą w ten sposób poprawki bezpieczeństwa z projektów źródłowych.',
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Pliki kopiowane do folderu budowania przed konfiguracją, każdy do wymienionych przez niego ścieżek. GDAL dodaje w ten sposób pusty plik `.cpp`, dzięki któremu linker dołącza pliki obiektowe, które inaczej by pominął.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Pliki dostarczane obok zbudowanych artefaktów, każdy do wymienionych przez niego ścieżek w folderze wyjściowym. OpenSSL dostarcza w ten sposób swój pakiet certyfikatów CA.',
    Lifecycle: 'Cykl życia',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        'Zmienia `state` raz, po wczytaniu konfiguracji i przed zbudowaniem jakiegokolwiek celu. Większość pakietów nigdy tego nie potrzebuje.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        'Polecenia uruchamiane przed krokiem konfiguracji CMake, na przykład gdy projekt autotools generuje ponownie swój skrypt configure po tym, jak zmieni go `replaceList`.',
    'How the CLI uses these hooks': 'Jak CLI używa tych hooków',
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Dla każdego pakietu platformy (`-wasm`, `-android`, `-ios` i pozostałych) budowanie:',
    "Reads the package's `nativeVersion` from `package.json`.": 'Odczytuje `nativeVersion` pakietu z `package.json`.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        'Wywołuje `getURL(version)`, aby wypełnić `state.config.paths.build`, a potem kolejno każdy adres z `getMirrors(version)`, dopóki pobieranie się nie udaje lub nie zgadza się z `sha256`.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Buduje go: z `buildType: 'cmake'` przez `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`, a z `buildType: 'configure'` przez `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Zbiera artefakty (`.a`, `include/`, …) w `state.config.paths.output`.',
};
