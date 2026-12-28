// The guide's "Node.js" page (src/guide/pages/node.js) in Polish, keyed by its English.
export default {
    "Bun and Deno":
        "Bun i Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "Po zbudowaniu dodatku załaduj z wyprzedzeniem wygenerowane punkty zaczepienia, aby importować nagłówki i moduły Rust. Przykład używa Maca z układem Apple. Zezwól Deno na dostęp przez FFI tylko do pliku `.node` dla tej maszyny.",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        'Jeśli masz już dodatek, użyj `prebuilt` dla [Lambda](/reference/config/crossbind-config/#lambda) lub [Vercel](/reference/config/crossbind-config/#vercel). Dotychczasowe importy z `@crossbind/extension-node-addon/functions` nadal działają.',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "Uruchom `crossbind doctor`, aby sprawdzić funkcję obsługi i jej importy. Lambda wymaga też programu `zip` w `PATH`.",
    "Lambda and Vercel functions":
        "Funkcje Lambda i Vercel",
    "Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.":
        "Zbuduj funkcję Node.js 24 dla systemu Linux z glibc. Dla każdej architektury polecenie `crossbind build -b release` tworzy archiwum ZIP dla Lambda i katalog dla Vercel. Wybierz pliki odpowiednie dla procesora, na którym działa funkcja.",
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Dla Lambda wyeksportuj `handler` z pliku `index.mjs`, a dla Vercel domyślną funkcję obsługi żądań HTTP z pliku `serve.mjs`. Zaimportuj lokalne nagłówki i pliki Rust jak zwykle. Sprawdź, [które zależności można spakować](/reference/config/crossbind-config/#function-dependencies).',
    "For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.":
        "Jeśli pakiet wczytuje pliki w czasie działania, zadeklaruj go jako zależność i podaj ścieżkę do każdego wymaganego pliku względem katalogu instalacyjnego pakietu. Podczas budowania dołączany jest plik `package.json` pakietu, a w miejsce `{arch}` wstawiane jest `arm64` lub `x64`. Dla każdego procesora przygotuj plik binarny Node-API dla systemu Linux z glibc. W funkcji obsługi `import(name)` przyjmuje tylko nazwy pakietów z listy.",
    "The build creates the files locally. It does not deploy them.":
        "Polecenie tworzy pliki lokalnie i ich nie wdraża.",
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Uruchamiaj kod C++ w środowisku Node.js jako WebAssembly albo jako natywny addon Node-API i importuj pliki nagłówkowe bezpośrednio.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js uruchamia Twój kod C++ na dwa sposoby: jako WebAssembly, jeden plik `.wasm` dla każdego systemu operacyjnego, albo jako addon Node-API, kod natywny budowany dla każdej platformy. Oba zachowują kontrakt `initNative()`, więc ten sam kod aplikacji działa z każdym z nich.',
    'Which one': 'Który wybrać',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    'one `.wasm` and a loader, for every OS and CPU':
        'jeden plik `.wasm` i moduł ładujący dla każdego systemu i procesora',
    'a `.node` file per platform, and a loader that picks one':
        'plik `.node` dla każdej platformy i moduł ładujący, który wybiera jeden z nich',
    'Built on': 'Budowanie',
    'any machine with Docker': 'na dowolnej maszynie z narzędziem Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addony dla systemów Linux i Windows w kontenerze Docker na dowolnym hoście, addony dla systemu macOS na komputerze Mac',
    '`m.FS` reads and writes the host disk': '`m.FS` odczytuje i zapisuje dysk hosta',
    'C++ uses the OS directly; there is no `m.FS`':
        'kod C++ korzysta bezpośrednio z systemu operacyjnego; nie ma `m.FS`',
    Threads: 'Wątki',
    '`-t mt` runs pthreads, with no setup': '`-t mt` uruchamia wątki pthread bez żadnej konfiguracji',
    'one Node environment per process, so no `worker_threads`':
        'jedno środowisko Node na proces, więc bez `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Wybierz addon dla procesu głównego aplikacji [Electron](/guide/electron/), dla dostępu do pamięci natywnej lub systemu albo aby użyć gotowej biblioteki bez budowania. Nie jest automatycznie szybszy: niektóre wywołania są szybsze w addonie, a inne w wasm ([pomiary](/guide/performance/#speed)), więc przed zmianą zmierz swoje obciążenie.',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        'Zainstaluj pakiet `crossbind`, wskaż w `outDir` folder `dist` i zbuduj z `-o node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'Moduł ładujący, `dist/my-app-wasm-wasm32-st-release.node.js`, to CommonJS, więc ładują go zarówno `require`, jak i `import`. Wywołania są synchroniczne: Node.js uruchamia moduł bez workera. W module zlinkowanym z [`-sJSPI`](/reference/bindings/cpp/#jspi) zwracają Promise.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "To samo budowanie zapisuje `dist/node/wasm.mjs`, który bezpośrednio eksportuje każdą udostępnioną nazwę: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Bezpośredni import plików nagłówkowych',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Aplikacja Node.js może też importować swój kod natywny tak jak aplikacja z bundlerem: własny plik nagłówkowy, plik nagłówkowy biblioteki, plik nagłówkowy `conan:`, plik `.rs` albo crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Podczas pracy uruchamiaj środowisko Node przez `crossbind/node/dev`: buduje on projekt przed startem aplikacji, gdy zmieniły się źródła natywne, konfiguracja lub importy. Drugi wiersz dodatkowo uruchamia aplikację ponownie, gdy zmieni się plik w `src/native`:',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` znajduje te importy w źródłach, udostępnia je i zapisuje hooki, które je obsługują, `dist/node/wasm.register.mjs`. Wdrożona aplikacja startuje z nimi i nie potrzebuje platformy crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Import, którego budowanie nie widziało, na przykład ścieżka importu obliczana w czasie działania, kończy się błędem do czasu ponownego budowania. `require()` pliku nagłówkowego też działa; odczytuj jego nazwy po rozwiązaniu obiektu Promise zwróconego przez `initNative()`.',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'Budowanie czyta `import`, `export … from`, `import()` i `require()` z literałem ciągu znaków w Twoich własnych plikach `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` i `.cts`, poza `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` i folderami zaczynającymi się od kropki. Z tego wynika:',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        'Nazwa zaimportowana po raz pierwszy od ostatniego budowania, stała lub funkcja zależności, zatrzymuje Node.js na imporcie z `does not provide an export named`, dopóki nie zbudujesz ponownie.',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        'Import `cargo:` lub `conan:`, którego konfiguracja nie deklaruje, kończy budowanie błędem.',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Import względny wymaga, aby jego plik był na dysku, gdy działa aplikacja, bo Node.js sprawdza, czy istnieje; import pakietu, `conan:` lub `cargo:` tego nie wymaga.',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` pobiera cały moduł, więc plik nagłówkowy udostępnia każdą swoją stałą i funkcję.',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'Budowanie, którego źródła nie importują niczego natywnego, nie zapisuje hooków i usuwa te zapisane przez wcześniejsze budowanie.',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` zapisuje wynik budowania na stderr, a nieudane budowanie zatrzymuje aplikację z jego błędem; start bez żadnych zmian kosztuje kilkadziesiąt milisekund. Działający proces nie może podmienić wczytanego pliku binarnego: import natywny dodany podczas działania aplikacji wymaga ponownego uruchomienia, które wykonuje `--watch`, a zależność przebudowana w miejscu wymaga `crossbind build`. Polecenie, które samo uruchamia Node.js, przyjmuje hooki jako `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
    'Files and threads': 'Pliki i wątki',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` to system plików hosta: kod C++ otwiera prawdziwe ścieżki względem `process.cwd()`, a `/memfs/` jest w pamięci. Pliki danych czytane przez bibliotekę trafiają do `dist/data`; dostarczaj je razem z modułem ładującym. Buduj z `-t mt`, aby uzyskać moduł wielowątkowy, który Node.js uruchamia bez konfiguracji, choć jego pierwsze wywołanie `initNative()` trwa dłużej, gdy startują wątki workera; `dist/node/wasm.mjs` obejmuje tylko kompilację jednowątkową.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Addon to kod natywny wewnątrz procesu Node: plik `.node` dla każdej platformy i architektury oraz moduł ładujący CommonJS, który wybiera właściwy (w systemie Linux także według biblioteki C).',
    Prebuilt: 'Gotowe addony',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Każda biblioteka publikuje swój gotowy addon jako `@crossbind/extension-<name>-standalone-napi`: bez budowania, bez kontenerów Docker i bez platformy crossbind. npm instaluje tylko addon dla danej maszyny. Te pakiety wymagają środowiska Node.js 22.12 lub nowszego.',
    'Your own addon': 'Własny addon',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Zbuduj go, gdy aplikacja ma własny kod C++. Zainstaluj host Node-API obok pakietu `crossbind`, zostaw `outDir: 'dist'` w konfiguracji i zbuduj dla platformy tej maszyny z `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'To zapisuje addon dla każdej architektury (na przykład `dist/my-app.darwin-arm64.node`), moduł ładujący `dist/my-app.native.cjs`, `dist/node/napi.mjs` z każdą udostępnioną nazwą i pliki danych bibliotek w `dist/data`; kompilacja debug (`-b debug`) zapisuje `my-app.native.debug.cjs` i addony `.debug.node`. Biblioteka potrzebuje swoich pakietów desktopowych, na przykład `@crossbind/extension-zlib-linux`, które instaluje `crossbind add -p`; zobacz [Gotowe biblioteki](/guide/prebuilt-libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Hooki importu działają tak samo: gdy pakiet `@crossbind/core-embind-napi` jest zainstalowany, `crossbind/node/dev` buduje addon zamiast wasm, a wdrożona aplikacja startuje z `--import ./dist/node/napi.register.mjs`.',
    'Runs on': 'Wymagania',
    "a Mac with Xcode's command line tools": 'na komputerze Mac z narzędziami wiersza poleceń Xcode',
    'macOS 11 or later': 'macOS w wersji 11 lub nowszej',
    'any host, in Docker': 'na dowolnym hoście, w kontenerze Docker',
    'glibc 2.28 or later': 'glibc w wersji 2.28 lub nowszej',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl w wersji 1.2.5 lub nowszej (Alpine 3.21 i nowsze)',
    'Windows 10 or later': 'Windows w wersji 10 lub nowszej',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` wybiera platformę tej maszyny (w systemie Linux `linux` lub `linuxmusl` według jego biblioteki C); `-p macos,linux,linuxmusl,windows` buduje wszystkie cztery, każdą dla arm64 i x64. Komputer Mac buduje własne addony bez kontenera Docker.',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Addon dla systemu Linux lub Windows zawiera własną warstwę uruchomieniową C++; addon dla systemu macOS używa systemowej. Addon dla systemu Windows zawiera też części warstwy uruchomieniowej mingw-w64 i biblioteki winpthreads, których licencje wymagają dołączenia informacji o nich przy dystrybucji addonu: `crossbind licenses --platform windows --notices` je wymienia.',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Kod Rust, plik `.rs` lub crate `cargo:`, buduje się w kontenerze Docker dla systemów Linux i Windows. Addon dla systemu macOS buduje go za pomocą języka Rust tej maszyny i celu cargo każdej architektury, na przykład `rustup target add x86_64-apple-darwin` na komputerze Mac z arm64.',
    'Publish addons as packages': 'Publikuj addony jako pakiety',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'Aby opublikować bibliotekę tak, by npm instalował tylko addon potrzebny danej maszynie, podziel ją tak jak pakiety `@crossbind/extension-<name>-standalone-napi`:',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        'Jeden pakiet na każdą platformę, dla której publikujesz, nazwany `<package>-<platform>-<arch>`, na przykład `my-lib-linux-x64`. Ustawia `os`, `cpu`, a w systemie Linux `libc`, kieruje `main` na swój addon w `dist` i sam go buduje: `crossbind build -p linux -a x64 -o node-addon -b release`. Jego `crossbind.config.js` udostępnia to samo, co pakiet instalowany przez użytkowników.',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'Pakiet instalowany przez użytkowników wymienia je w `optionalDependencies`. Jego budowanie, `crossbind build -p <platforms> -o node-addon -b release`, nie linkuje żadnego addonu: zapisuje moduł ładujący, `dist/node/napi.mjs` z jego typami i dane.',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        'Wymień tyle platform, dla ilu publikujesz. Na maszynie, której żadna z nich nie obejmuje, `initNative()` odrzuca wywołanie i podaje platformy, dla których pakiet ma addony. `crossbind licenses -o node --package`, z `--platform <platform>` dla jednej platformy, zapisuje `LICENSE`, `sbom.cdx.json` i pole `license` każdego pakietu.',
    Limits: 'Ograniczenia',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Jedno środowisko Node na proces.** Addonu nie można ponownie załadować w workerze `worker_threads`; `initNative()` kończy się tam błędem.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Addon dla systemu Linux ładuje się tylko z biblioteką C, dla której go zbudowano.** Dostarczaj zarówno `linux`, jak i `linuxmusl`, gdy aplikacja może działać w systemie Alpine; moduł ładujący wybiera między nimi, a addon glibc wczytany ręcznie pod musl powoduje awarię procesu.',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**Kompilacja dla przeglądarki nie działa w środowisku Node.** Moduł ładujący `-o browser` jest budowany tylko dla przeglądarki; buduj z `-o node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Kompletne aplikacje: {wasm}, {native} i {standalone}. Każda jest też szablonem: `{create} my-app Backend Node.js WebAssembly`, z `Node-API` lub `Standalone` jako ostatnim słowem.',
    Output: 'Wynik',
    Files: 'Pliki',
    Platform: 'Platforma',
};
