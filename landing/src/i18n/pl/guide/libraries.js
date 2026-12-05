// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Polish, keyed by its English.
export default {
    'crossbind ports': 'Porty crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Używaj gotowej biblioteki C lub C++ z rejestru npm: zainstaluj ją dla każdej platformy, wpisz na listę i importuj jej pliki nagłówkowe.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 bibliotek natywnych jest opublikowanych jako gotowe pakiety npm: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF i inne. Zainstaluj pakiet dla każdej platformy docelowej, wpisz go w `crossbind.config.js` i importuj własne pliki nagłówkowe biblioteki.',
    'Install, list, import': 'Instalacja, lista, import',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Zainstaluj pakiet dla swojej platformy i wpisz jego konfigurację w `dependencies`. Twoje budowanie kompiluje tylko bindingi dla importowanych plików nagłówkowych i linkuje gotową bibliotekę.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Ścieżka po `@crossbind/port-gdal/` jest względna wobec folderu include biblioteki: `@crossbind/port-gdal/gdal.h` to własny plik `gdal.h` biblioteki GDAL. Udostępniane jest tylko to, co importujesz; zobacz [co udostępnia plik nagłówkowy biblioteki](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Metapakiet i warianty platform',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Każda biblioteka to rodzina pakietów. Metapakiet `@crossbind/port-gdal` zawiera przepis i metadane licencji oraz daje nazwę, pod którą importujesz pliki nagłówkowe; zależy od niego każdy pakiet platformy. Zainstaluj i wpisz pakiety platform, dla których budujesz: każde budowanie linkuje ten dla swojego celu. Aplikacja React Native wpisuje dwa:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'Przepis, metadane licencji i nazwa plików nagłówkowych. Instalowany z każdym wariantem.',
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
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Pole npm `license` portu to licencja opakowanej biblioteki, a każdy pakiet platformy zawiera jej tekst jako `LICENSE` (pakiet GDAL także licencje bibliotek, które wkompilowuje, w `dist/licenses/`). Pakiety nie zawierają pliku z informacjami o licencjach ani SBOM: zapisz je dla tego, co linkuje Twoje budowanie, poleceniem `crossbind licenses --notices --sbom`, które oznacza też licencje copyleft, takie jak LGPL bibliotek GEOS i libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Twoja własna biblioteka może być dostarczana tak samo: zobacz [Publikowanie pakietów](/guide/publishing/).',
    'The catalog': 'Katalog',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Katalog](/ports/) wymienia każdą bibliotekę z jej wersją z projektu źródłowego i licencją. Strona każdej biblioteki zawiera polecenia instalacji dla każdej platformy oraz, jeśli istnieją, działające w przeglądarce aplikacje, opracowane przykłady i narzędzia wiersza poleceń.',
    'Nothing to build': 'Bez budowania',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Dwa rodzaje pakietów nie wymagają budowania przez crossbind. Każdy port ma pakiet `-standalone-napi` dla środowiska Node.js: npm instaluje gotowy addon dla Twojej maszyny, a pakiet eksportuje każdą funkcję, klasę i stałą z publicznych plików nagłówkowych ([Node.js](/guide/node/#addon)). W przypadku części portów (liczba: {count}) pakiet `-standalone-wasi` publikuje narzędzia wiersza poleceń projektu źródłowego jako polecenia npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) uruchamiane w środowisku wasmtime ([Programy](/guide/executables/#tools)). Oba rodzaje pakietów zawierają SBOM i pole `license` obejmujące wszystko, co zostało wlinkowane.',
    'Rebuilding from source': 'Budowanie ze źródeł',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Aby zmienić wersję portu, flagę lub poprawkę, dodaj `crossbind.overrides.js` obok konfiguracji. crossbind buduje wtedy tę zależność ze źródeł do `.crossbind/deps/` dla każdej budowanej platformy i linkuje ją zamiast gotowej.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` buduje ponownie jednorazowo bez tego pliku. W systemie iOS nadpisania są uwzględniane przy `pod install`, więc po ich zmianie uruchom to polecenie ponownie.',
};
