// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Polish, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, w wersji jednowątkowej i wielowątkowej',
    '`arm64-v8a` devices and the `x86_64` emulator': 'urządzenia `arm64-v8a` i emulator `x86_64`',
    '`arm64` devices and simulators': 'urządzenia i symulatory `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` i `x64`, macOS 11 lub nowszy',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` i `arm64`, glibc w wersji 2.28 lub nowszej',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` i `arm64`, musl w wersji 1.2.5 lub nowszej',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` i `arm64`, Windows 10 lub nowszy',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, w wersji jednowątkowej',
    'Built for': 'Kompilacje',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Działa w przeglądarkach; środowisko Node.js i środowiska edge używają tego samego pakietu. Kompilacje: {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'Sam crossbind jest instalowany razem z wtyczką Twojego bundlera; strona [Wtyczki bundlerów]({href}) opisuje Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun i Next.js.',
    'Prebuilt addon': 'Gotowy addon',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Gotowy pakiet nie wymaga budowania: npm instaluje addon dla danego komputera, a każdy binding jest eksportem.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Pakiet `-wasm` działa też w środowisku Node.js, jako jeden plik dla każdej platformy i bez natywnego budowania. Uruchamiaj środowisko Node przez crossbind, a crossbind zbuduje projekt za każdym razem, gdy zmienią się importy natywne.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'Strona [Node.js]({href}#wasm) opisuje kompilację, od której startuje wdrożona aplikacja.',
    'With C++ of your own': 'Z własnym kodem C++',
    'Build the addon': 'Zbuduj addon',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Twoje własne pliki nagłówkowe i biblioteka są budowane w jeden addon. Zainstaluj pakiety platform, które dostarczasz; addon i jego moduł ładujący, `dist/<name>.native.cjs`, trafiają do `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` buduje dla platformy tego komputera. Strona [Node.js]({href}#addon) opisuje cały proces.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Platforma Cloudflare Workers i środowiska edge, które naśladują jej model, uruchamiają pakiet `-wasm` w trybie jednowątkowym, bez Web Workera i bez OPFS. Worker nie ma wtyczki bundlera, więc korzysta z biblioteki {name} przez Twój własny plik nagłówkowy w `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Bezpłatny Worker dostaje 10 ms czasu procesora na żądanie, a każdy plan ogranicza rozmiar Workera: porównaj rozmiar pliku `.wasm` biblioteki z limitem swojego planu. Strona [Edge]({href}#cloudflare-workers) opisuje resztę.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud i `wasmtime serve` uruchamiają komponent HTTP, czyli taki, który eksportuje `wasi:http/handler`: Twoją własną procedurę obsługi w `src/native`, z dolinkowaną biblioteką {name} z pakietu `-wasi`.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Procedura obsługi dostaje każde żądanie z całą jego treścią. Strona [Edge]({href}#http) opisuje, co już działa, a co jeszcze nie.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Proces główny frameworka Electron ładuje ten sam addon Node-API co środowisko Node.js, bez ponownego budowania dla każdej wersji frameworka. Załaduj go tam i przekazuj wyniki do okna przez IPC; okno nie ma środowiska Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Spakowana aplikacja trzyma addon i jego dane poza archiwum asar, gdzie kod natywny może je odczytać: `asarUnpack: ['node_modules/@crossbind/**']` w narzędziu electron-builder. Strona [Electron]({href}) opisuje całą konfigurację.",
    'Built for {platform} {builds}.': 'Kompilacje dla systemu {platform}: {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Kompilacje dla systemu {platform}: {builds}, a dla systemu {other}: {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Cały proces, łącznie z Expo, opisuje strona [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Uruchamiaj narzędzia wiersza poleceń biblioteki {name} bez zmian albo zbuduj własny program: `main(int, char**)` w `src/native`, biblioteka {name} jako zależność, zbudowany jako natywny plik wykonywalny lub polecenie WASI.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Własny program: `main(int, char**)` w `src/native`, biblioteka {name} jako zależność, zbudowany jako natywny plik wykonywalny lub polecenie WASI.',
    'Prebuilt tools': 'Gotowe narzędzia',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Jedno polecenie z projektu źródłowego jest dostarczane jako pliki wykonywalne npm zbudowane dla `wasm32-wasip3`. Wymagają one `wasmtime` w `PATH` i żadnego kompilatora – zobacz [Programy]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Polecenia z projektu źródłowego ({count}) są dostarczane jako pliki wykonywalne npm zbudowane dla `wasm32-wasip3`. Wymagają one `wasmtime` w `PATH` i żadnego kompilatora – zobacz [Programy]({href}#tools).',
    'All {count} commands': 'Wszystkie polecenia ({count})',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` buduje dla platformy tego komputera, a `-p linux,linuxmusl,darwin,win32` dla wszystkich czterech; plik wykonywalny musl jest w pełni statyczny.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Narzędzie wiersza poleceń w sekcji Przykłady](#{id}) to cały program zbudowany w ten sposób.',
    'With your own build system': 'Z własnym systemem budowania',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Każdy pakiet platformy dostarcza pliki nagłówkowe, archiwa statyczne i pliki pkg-config w `dist/prebuilt/<platform>-<arch>-mt-release`: dodaj jego `lib/pkgconfig` do `PKG_CONFIG_PATH` albo całe drzewo do `CMAKE_PREFIX_PATH` tam, gdzie projekt źródłowy instaluje konfiguracje CMake. Biblioteka C++ i wszystko, co ją linkuje, wymaga kompilatora clang z `-stdlib=libc++`. Strona [Programy]({href}#archives) opisuje reguły.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Każdy z nich to mały plik nagłówkowy C++ i kod JavaScript, który go wywołuje, wraz z tym, co wypisał podczas budowania witryny. Karta **Tylko JavaScript** robi to samo z własnymi plikami nagłówkowymi biblioteki {name}, bez pliku C++. Ostatni to cały program C++ zbudowany dla WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Każdy z nich to mały plik nagłówkowy C++ i kod JavaScript, który go wywołuje, wraz z tym, co wypisał podczas budowania witryny. Karta **Tylko JavaScript** robi to samo z własnymi plikami nagłówkowymi biblioteki {name}, bez pliku C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Każdy z nich to mały plik nagłówkowy C++ i kod JavaScript, który go wywołuje, wraz z tym, co wypisał podczas budowania witryny. Ostatni to cały program C++ zbudowany dla WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Każdy z nich to mały plik nagłówkowy C++ i kod JavaScript, który go wywołuje, wraz z tym, co wypisał podczas budowania witryny.',
    'Setup for the JavaScript only examples': 'Konfiguracja dla przykładów „Tylko JavaScript”',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Importowane bezpośrednio z kodu JavaScript pliki nagłówkowe wymagają dziś tej konfiguracji; jej komentarze wyjaśniają dlaczego.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Gotowe kompilacje: {targets}.',
    'no published target yet': 'jeszcze brak opublikowanych celów',
    '{summary}.': '{summary}.',
    'Port recipe': 'Przepis portu',
    'Upstream source': 'Kod projektu źródłowego',
    'Web and Node.js': 'Web i Node.js',
    'WASI library': 'Biblioteka WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Gotowe biblioteki C i C++, każda skompilowana z przypiętej wersji kodu projektu źródłowego i dostarczana dla platform: {targets} i {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Gotowe biblioteki C i C++, każda skompilowana z przypiętej wersji kodu projektu źródłowego i dostarczana dla platform: {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Gotowe biblioteki C i C++, każda skompilowana z przypiętej wersji kodu projektu źródłowego.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        'Gotowe biblioteki C i C++ ({libraries}) dla platform web, Node.js, iOS, Android i WASI, a także narzędzia wiersza poleceń niektórych z nich ({tools}) jako pliki wykonywalne npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        'Niektóre z nich ({count}) dostarczają też swoje narzędzia wiersza poleceń jako pliki wykonywalne npm działające w środowisku wasmtime; zobacz [Programy]({href}#tools).',
};
