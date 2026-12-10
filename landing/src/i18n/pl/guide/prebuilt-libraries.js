// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Polish, keyed by its English.
export default {
    'Prebuilt libraries': 'Gotowe biblioteki',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Użyj gotowej biblioteki C lub C++ z npm: dodaj ją, importuj jej pliki nagłówkowe.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '16 bibliotek natywnych jest publikowanych jako gotowe pakiety npm: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF i inne. `crossbind add` instaluje bibliotekę z jej pakietem dla każdej budowanej platformy i wpisuje ją na listę w pliku `crossbind.config.js`; potem importuj własne pliki nagłówkowe biblioteki.',
    'Add, import': 'Dodaj, importuj',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` instaluje bibliotekę z jej pakietami dla platform, które buduje projekt, czyli web, Android i iOS, chyba że `-p` wymienia inne, i wpisuje ją na listę w `extensions`. Budowanie kompiluje tylko bindingi dla importowanych plików nagłówkowych i linkuje gotową bibliotekę.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'Ścieżka po `@crossbind/extension-gdal/` jest względna wobec folderu include biblioteki: `@crossbind/extension-gdal/gdal.h` to własny plik `gdal.h` biblioteki GDAL. Udostępniane jest tylko to, co importujesz; zobacz [co udostępnia plik nagłówkowy biblioteki](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Metapakiet i warianty platform',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Każda biblioteka jest rodziną. Metapakiet, `@crossbind/extension-gdal`, zawiera przepis i metadane licencji, daje nazwę, pod którą importujesz pliki nagłówkowe, i to jego ma na liście Twoja konfiguracja; każdy pakiet platformy od niego zależy. Każde budowanie linkuje pakiet platformy swojego celu: `-p` instaluje pakiety innych platform, a budowanie dla platformy, której pakietu brakuje, zatrzymuje się i podaje jego nazwę.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'Przepis, metadane licencji, nazwa plików nagłówkowych i to, co ma na liście Twoja konfiguracja. Instalowany z każdym wariantem.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Biblioteki wasm32, `st` i `mt`, dla przeglądarki, środowiska Node.js i edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Biblioteki arm64-v8a i x86_64 dla frameworka [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Biblioteki dla urządzeń i symulatora jako xcframework, dla frameworka [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Biblioteki arm64 i x64 dla [addonów Node.js](/guide/node/#addon), frameworka [Electron](/guide/electron/) i [natywnych plików wykonywalnych](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Biblioteki `wasm32-wasip3` dla poleceń i komponentów [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.': 'Gotowe addony Node-API: Node.js bez budowania.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Narzędzia wiersza poleceń projektu źródłowego jako polecenia npm uruchamiane w środowisku wasmtime.',
    Licenses: 'Licencje',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'Pole npm `license` biblioteki to jej licencja z projektu źródłowego, a każdy pakiet platformy zawiera jej tekst jako `LICENSE` (pakiet GDAL także licencje bibliotek, które wkompilowuje, w `dist/licenses/`). Pakiety nie zawierają pliku z informacjami o licencjach ani SBOM: zapisz je dla tego, co linkuje Twoje budowanie, poleceniem `crossbind licenses --notices --sbom`, które oznacza też licencje copyleft, takie jak LGPL bibliotek GEOS i libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Twoja własna biblioteka może być dostarczana tak samo: zobacz [Publikowanie pakietów](/guide/publishing-a-library/).',
    'The catalog': 'Katalog',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Katalog](/extensions/#libraries) wymienia każdą bibliotekę z jej wersją z projektu źródłowego i licencją. Strona każdej biblioteki zawiera polecenia instalacji dla każdej platformy oraz, jeśli istnieją, działające w przeglądarce aplikacje, opracowane przykłady i narzędzia wiersza poleceń.',
    'Nothing to build': 'Bez budowania',
    'Two kinds of package need no crossbind build. Every library has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dwa rodzaje pakietów nie wymagają budowania przez crossbind. Każda biblioteka ma pakiet `-standalone-napi` dla środowiska Node.js: npm instaluje gotowy addon dla Twojej maszyny, a pakiet eksportuje każdą funkcję, klasę i stałą z publicznych plików nagłówkowych ([Node.js](/guide/node/#addon)). W przypadku części bibliotek (liczba: {count}) pakiet `-standalone-wasi` publikuje narzędzia wiersza poleceń projektu źródłowego jako polecenia npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) uruchamiane w środowisku wasmtime ([Programy](/guide/executables/#tools)). Oba rodzaje pakietów zawierają SBOM i pole `license` obejmujące wszystko, co zostało wlinkowane.',
    'Rebuilding from source': 'Budowanie ze źródeł',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Funkcje (features) biblioteki włączają to, co pomija jej gotowa wersja, albo wyłączają to, co ma: `gdal({ features: { jpeg2000: true, curl: false } })`. Biblioteka, od której żąda się innych funkcji niż w jej gotowej wersji, albo wymieniona w `overrides`, aby zmienić jej wersję, flagę lub poprawkę, jest budowana ponownie ze źródeł do `.crossbind/deps/` dla każdej budowanej platformy i linkowana zamiast gotowej.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` pomija bibliotekę wszędzie, gdzie graf ją linkuje. `overrides` i `without` są odczytywane tylko w budowanym projekcie i zatrzymują publikowanie biblioteki, która je ma. `crossbind build --rebuild-deps <names>` buduje ponownie jednorazowo bez nadpisania. iOS przejmuje nadpisania przy `pod install`, więc uruchom je ponownie po ich zmianie.',
};
