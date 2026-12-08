// The guide's "Electron" page (src/guide/pages/electron.js) in Polish, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Załaduj addon Node-API w procesie głównym aplikacji Electron, wywołuj go z okna i spakuj aplikację.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Proces główny aplikacji Electron to Node.js, więc ładuje ten sam addon Node-API, który crossbind buduje dla [Node.js](/guide/node/#addon). W oknie nie ma środowiska Node.js: skrypt preload udostępnia potrzebne mu wywołania, a proces główny odpowiada na nie przez IPC.',
    Setup: 'Konfiguracja',
    'Start from the template:': 'Zacznij od szablonu:',
    'Or, in an existing app, add this config and build the addon:':
        'Albo, w istniejącej aplikacji, dodaj tę konfigurację i zbuduj addon:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'Kod C++ trafia do `src/native`. Budowanie zapisuje addony tej maszyny, po jednym na architekturę, jako `dist/my-app.<platform>-<arch>.node`, oraz moduł ładujący `dist/my-app.native.cjs`, który wybiera jeden z nich w czasie działania. `-p darwin,linux,win32` buduje dla wszystkich trzech platform desktopowych.',
    'The addon in the main process': 'Addon w procesie głównym',
    'Load the addon in the main process and answer the window over IPC:':
        'Załaduj addon w procesie głównym i odpowiadaj oknu przez IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'Strona wywołuje `await window.native.sample()` i zachowuje izolowane środowisko (sandbox) frameworka Electron. Gotowa biblioteka działa tak samo: zainstaluj jej pakiet `-standalone-napi` i zaimportuj go w procesie głównym, tak jak w środowisku [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Nic nie jest budowane ponownie dla każdej wersji frameworka Electron: Node-API ma stabilne ABI, więc ten sam addon ładuje się w środowisku Node.js i we frameworku Electron, także w systemie Windows, a `electron-rebuild` nie jest potrzebny.',
    Packaging: 'Pakowanie',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Trzymaj wynik crossbind poza archiwum asar: kod natywny biblioteki czyta swoje dane, takie jak `proj.db`, przez API plików, które nie potrafią otworzyć pliku wewnątrz archiwum. Z narzędziem electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` przenosi wynik narzędzia electron-builder poza `dist`, gdzie zapisuje crossbind, a `dist/prebuilt` (archiwa statyczne, z którymi zlinkowano addon) nie trafia do aplikacji. Pakuj każdą platformę z jej addonami w `dist`; moduł ładujący wybiera ten dla danej maszyny.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Pakiet `-standalone-napi` biblioteki trzyma dane we własnym `dist/data`, więc rozpakuj też `node_modules/@crossbind/**`. Electron Forge przyjmuje `packagerConfig.asar.unpackDir: 'dist'`, a z menedżerem pakietów pnpm wymaga też `node-linker=hoisted`.",
    Limits: 'Ograniczenia',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Addony dla systemu macOS buduje się tylko na komputerze Mac** przy użyciu narzędzi wiersza poleceń Xcode. Addony dla systemów Linux i Windows buduje się w kontenerze Docker na dowolnym hoście, także na komputerze Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Jedno środowisko Node na proces.** Addonu nie można ponownie załadować w workerze `worker_threads` procesu głównego; `initNative()` kończy się tam błędem.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) to kompletna aplikacja z pakowaniem przez electron-builder i testem, który CI uruchamia w systemach macOS, Linux i Windows.',
};
