// The guide's "Node.js" page (src/guide/pages/node.js) in Polish, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Uruchamiaj kod C++ w środowisku Node.js jako WebAssembly albo jako natywny addon Node-API i importuj pliki nagłówkowe bezpośrednio.',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js uruchamia Twój kod C++ na dwa sposoby: jako WebAssembly, jeden plik `.wasm` dla każdego systemu operacyjnego, albo jako addon Node-API, kod natywny budowany dla każdej platformy. Oba zachowują kontrakt `initNative()`, więc ten sam kod aplikacji działa z każdym z nich.',
    'Which one': 'Który wybrać',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Addon Node-API',
    Output: 'Wynik',
    'one `.wasm` and a loader, for every OS and CPU':
        'jeden plik `.wasm` i moduł ładujący dla każdego systemu i procesora',
    'a `.node` file per platform, and a loader that picks one':
        'plik `.node` dla każdej platformy i moduł ładujący, który wybiera jeden z nich',
    'Built on': 'Budowanie',
    'any machine with Docker': 'na dowolnej maszynie z narzędziem Docker',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'addony dla systemów Linux i Windows w kontenerze Docker na dowolnym hoście, addony dla systemu macOS na komputerze Mac',
    Files: 'Pliki',
    '`m.FS` reads and writes the host disk': '`m.FS` odczytuje i zapisuje dysk hosta',
    'C++ uses the OS directly; there is no `m.FS`':
        'kod C++ korzysta bezpośrednio z systemu operacyjnego; nie ma `m.FS`',
    Threads: 'Wątki',
    '`-r mt` runs pthreads, with no setup': '`-r mt` uruchamia wątki pthread bez żadnej konfiguracji',
    'one Node environment per process, so no `worker_threads`':
        'jedno środowisko Node na proces, więc bez `worker_threads`',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'Wybierz addon dla procesu głównego aplikacji [Electron](/guide/electron/), dla dostępu do pamięci natywnej lub systemu albo aby użyć gotowej biblioteki bez budowania. Nie jest automatycznie szybszy: niektóre wywołania są szybsze w addonie, a inne w wasm ([pomiary](/guide/performance/#speed)), więc przed zmianą zmierz swoje obciążenie.',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        'Zainstaluj pakiet `crossbind`, wskaż w `paths.output` folder `dist` i zbuduj z `-e node`:',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'Moduł ładujący, `dist/my-app-wasm-wasm32-st-release.node.js`, to CommonJS, więc ładują go zarówno `require`, jak i `import`. Wywołania są synchroniczne: Node.js uruchamia moduł bez workera.',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "To samo budowanie zapisuje `dist/node/wasm.mjs`, który bezpośrednio eksportuje każdą udostępnioną nazwę: `import { initNative, Native } from '../dist/node/wasm.mjs'`.",
    'Import headers directly': 'Bezpośredni import plików nagłówkowych',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Aplikacja Node.js może też importować swój kod natywny tak jak aplikacja z bundlerem: własny plik nagłówkowy, plik nagłówkowy biblioteki, plik nagłówkowy `conan:`, plik `.rs` albo crate `cargo:`.',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        'Podczas pracy uruchamiaj środowisko Node przez `crossbind/node/dev`: buduje on projekt przed startem aplikacji, gdy zmieniły się źródła natywne, konfiguracja lub importy. Drugi wiersz dodatkowo uruchamia aplikację ponownie, gdy zmieni się plik w `src/native`:',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` znajduje te importy w źródłach, udostępnia je i zapisuje hooki, które je obsługują, `dist/node/wasm.register.mjs`. Wdrożona aplikacja startuje z nimi i nie potrzebuje platformy crossbind:',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        'Import, którego budowanie nie widziało, na przykład ścieżka importu obliczana w czasie działania, kończy się błędem do czasu ponownego budowania. `require()` pliku nagłówkowego też działa; odczytuj jego nazwy po rozwiązaniu obiektu Promise zwróconego przez `initNative()`.',
    'Files and threads': 'Pliki i wątki',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` to system plików hosta: kod C++ otwiera prawdziwe ścieżki względem `process.cwd()`, a `/memfs/` jest w pamięci. Pliki danych czytane przez bibliotekę trafiają do `dist/data`; dostarczaj je razem z modułem ładującym. Buduj z `-r mt`, aby uzyskać moduł wielowątkowy, który Node uruchamia bez konfiguracji; `dist/node/wasm.mjs` obejmuje tylko kompilację jednowątkową.',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'Addon to kod natywny wewnątrz procesu Node: plik `.node` dla każdej platformy i architektury oraz moduł ładujący CommonJS, który wybiera właściwy (w systemie Linux także według biblioteki C).',
    Prebuilt: 'Gotowe addony',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        'Każda biblioteka publikuje swój gotowy addon jako `@crossbind/extension-<name>-standalone-napi`: bez budowania, bez kontenerów Docker i bez platformy crossbind. npm instaluje tylko addon dla danej maszyny. Te pakiety wymagają środowiska Node.js 22.12 lub nowszego.',
    'Your own addon': 'Własny addon',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "Zbuduj go, gdy aplikacja ma własny kod C++. Zainstaluj host Node-API obok pakietu `crossbind`, zostaw `output: 'dist'` w konfiguracji i zbuduj dla platformy tej maszyny z `-p host`:",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'To zapisuje addon dla każdej architektury (na przykład `dist/my-app.darwin-arm64.node`), loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` z każdą udostępnioną nazwą i pliki danych bibliotek w `dist/data`. Biblioteka potrzebuje swoich pakietów desktopowych, na przykład `@crossbind/extension-zlib-linux`, które instaluje `crossbind add -p`; zobacz [Gotowe biblioteki](/guide/libraries/).',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'Hooki importu działają tak samo: gdy pakiet `@crossbind/core-embind-napi` jest zainstalowany, `crossbind/node/dev` buduje addon zamiast wasm, a wdrożona aplikacja startuje z `--import ./dist/node/napi.register.mjs`.',
    Platform: 'Platforma',
    'Runs on': 'Wymagania',
    "a Mac with Xcode's command line tools": 'na komputerze Mac z narzędziami wiersza poleceń Xcode',
    'macOS 11 or later': 'macOS w wersji 11 lub nowszej',
    'any host, in Docker': 'na dowolnym hoście, w kontenerze Docker',
    'glibc 2.28 or later': 'glibc w wersji 2.28 lub nowszej',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl w wersji 1.2.5 lub nowszej (Alpine 3.21 i nowsze)',
    'Windows 10 or later': 'Windows w wersji 10 lub nowszej',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` wybiera platformę tej maszyny (w systemie Linux `linux` lub `linuxmusl` według jego biblioteki C); `-p darwin,linux,linuxmusl,win32` buduje wszystkie cztery, każdą dla arm64 i x64. Komputer Mac buduje własne addony bez kontenera Docker. Aby opublikować addony tak, by npm instalował tylko ten potrzebny danej maszynie, zobacz [Publikowanie pakietów](/guide/publishing/#package-types).',
    Limits: 'Ograniczenia',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**Jedno środowisko Node na proces.** Addonu nie można ponownie załadować w workerze `worker_threads`; `initNative()` kończy się tam błędem.',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Addon dla systemu Linux ładuje się tylko z biblioteką C, dla której go zbudowano.** Dostarczaj zarówno `linux`, jak i `linuxmusl`, gdy aplikacja może działać w systemie Alpine; moduł ładujący wybiera między nimi.',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**Kompilacja dla przeglądarki nie działa w środowisku Node.** Moduł ładujący `-e browser` jest budowany tylko dla przeglądarki; buduj z `-e node`.',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        'Kompletne aplikacje: {wasm}, {native} i {standalone}. Każda jest też szablonem: `{create} my-app Backend Node.js WebAssembly`, z `Node-API` lub `Standalone` jako ostatnim słowem.',
};
