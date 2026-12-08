// The guide's "Electron" page (src/guide/pages/electron.js) in German, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Lade ein Node-API-Add-on im Hauptprozess von Electron, rufe es aus dem Fenster auf und paketiere die App.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Der Hauptprozess von Electron ist Node.js, daher lädt er dasselbe Node-API-Add-on, das crossbind für [Node.js](/guide/node/#addon) baut. Das Fenster hat kein Node.js: Ein Preload-Skript stellt die Aufrufe bereit, die es braucht, und der Hauptprozess beantwortet sie über IPC.',
    Setup: 'Einrichtung',
    'Start from the template:': 'Beginne mit der Vorlage:',
    'Or, in an existing app, add this config and build the addon:':
        'Oder füge in einer bestehenden App diese Konfiguration hinzu und baue das Add-on:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'C++ gehört in `src/native`. Der Build schreibt die Add-ons dieses Rechners, eines je Architektur, als `dist/my-app.<platform>-<arch>.node` und den Loader `dist/my-app.native.cjs`, der zur Laufzeit eines auswählt. `-p darwin,linux,win32` baut alle drei Desktop-Plattformen.',
    'The addon in the main process': 'Das Add-on im Hauptprozess',
    'Load the addon in the main process and answer the window over IPC:':
        'Lade das Add-on im Hauptprozess und antworte dem Fenster über IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'Die Seite ruft `await window.native.sample()` auf und behält die Sandbox von Electron. Eine vorkompilierte Bibliothek funktioniert genauso: Installiere ihr `-standalone-napi`-Paket und importiere es im Hauptprozess, wie unter [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Nichts wird je Electron-Version neu gebaut: Node-API ist ABI-stabil, daher lädt dasselbe Add-on in Node.js und in Electron, auch unter Windows, und `electron-rebuild` wird nicht gebraucht.',
    Packaging: 'Paketierung',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Halte die Ausgabe von crossbind außerhalb des asar-Archivs: Der native Code einer Bibliothek liest seine Daten, etwa `proj.db`, mit Datei-APIs, die keine Datei im Archiv öffnen können. Mit electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` verlegt die Ausgabe von electron-builder aus `dist`, wohin crossbind schreibt, und `dist/prebuilt` (die statischen Archive, aus denen das Add-on gelinkt wurde) bleibt außerhalb der App. Paketiere jede Plattform mit ihren Add-ons in `dist`; der Loader wählt das für den Rechner passende.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Das `-standalone-napi`-Paket einer Bibliothek bewahrt seine Daten in seinem eigenen `dist/data` auf, daher entpacke auch `node_modules/@crossbind/**`. Electron Forge nimmt `packagerConfig.asar.unpackDir: 'dist'` an und verlangt unter pnpm zusätzlich `node-linker=hoisted`.",
    Limits: 'Grenzen',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Add-ons für macOS werden nur auf einem Mac gebaut**, mit den Command Line Tools von Xcode. Add-ons für Linux und Windows werden in Docker auf jedem Rechner gebaut, auch auf einem Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Eine Node-Umgebung je Prozess.** Das Add-on kann nicht noch einmal in einem `worker_threads`-Worker des Hauptprozesses geladen werden; `initNative()` lehnt dort mit einem Fehler ab.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) ist eine vollständige App mit Paketierung über electron-builder und einem Test, den die CI auf macOS, Linux und Windows ausführt.',
};
