// The guide's "Vite" page (src/guide/pages/vite.js) in German, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Füge crossbind einem Vite-Projekt hinzu: crossbind() neben dem Plugin deines Frameworks, ein Entwicklungsserver, der das wasm neu baut, und ein Build, der es ausliefert.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` in den Plugins von Vite macht aus jeder importierten Header-Datei und `.rs`-Datei ein Modul. `vite` baut das wasm neu, wenn sich eine native Datei ändert, und lädt die Seite neu, und `vite build` legt es neben dein Bundle. React, Vue, Svelte, Solid und Preact brauchen nichts außer ihrem eigenen Plugin.',
    'Set up': 'Einrichtung',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Füge `crossbind()` zu den Plugins hinzu, neben das deines Frameworks:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Der Rest des Projekts, seine `crossbind.config.js`, das C++ in `src/native` und die Header-Datei, die eine Seite importiert, ist für jeden Bundler gleich: siehe [Browser](/guide/browser/#setup).',
    'Develop and build': 'Entwickeln und bauen',
    'The plugin:': 'Das Plugin:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'sendet `Cross-Origin-Opener-Policy` und `Cross-Origin-Embedder-Policy` vom Entwicklungsserver und von `vite preview`, sodass ein Multithread-Build ohne eigene Serverkonfiguration läuft;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'überwacht die nativen Quellen, `paths.native` (ohne Angabe `src/native`): Das Speichern einer `.cpp`-, `.h`- oder `.rs`-Datei dort baut das wasm neu und lädt die Seite neu;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'liefert `/crossbind.js`, `/crossbind.wasm` und `/crossbind.data.txt` aus dem neuesten Build aus;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'lädt sie aus `base` von Vite, sodass ein Build mit `--base /app/` unter `/app/` läuft.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` und `crossbind app build` führen ebenfalls Vite aus, um aus der Seite eine App zu machen: siehe [Apps](/guide/apps/).',
    'Threads in production': 'Threads in der Produktion',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Das Plugin sendet die Isolations-Header nur vom Entwicklungsserver und von `vite preview`. Ein Multithread-Build (`target.runtime: 'mt'`) läuft in `vite preview` und scheitert auf einem Server, der sie nicht sendet, ohne dass die Ausgabe des Builds dich warnt: Setze sie auf dem Server, wie [Threads und Worker](/guide/threads/#coop-coep) für jeden zeigt. Ein Build mit einem Thread braucht keine.",
    'Check it': 'Prüfen',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` startet, und der Tab „Network“ zeigt kein 404 für `/crossbind.js`, `/crossbind.wasm` oder `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Ein Aufruf in das C++ kehrt nach `await initNative()` zurück.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` schreibt `dist/` mit dem Bundle, `crossbind.js` und `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` liefert den Build aus, und eine Seite mit mehreren Threads hat in der Konsole `crossOriginIsolated === true`.',
    Pitfalls: 'Stolperfallen',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Eigene Isolations-Header.** Das Plugin sendet sie in Entwicklung und Vorschau bereits: Eine weitere Schicht verwirrt nur die nächste Person, die die Konfiguration liest.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Die Pfade von crossbind in der Vite-Konfiguration.** Das Plugin liest sie aus `crossbind.config.js`: Ändere sie dort.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Eine andere Laufzeit als beabsichtigt.** Threads laufen nur, wenn `crossbind.config.js` `target.runtime: 'mt'` setzt.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Ein Build-Fehler, während die Seite noch lädt.** Der Entwicklungsserver zeigt den Fehler in seinem Overlay, und die Seite führt den letzten funktionierenden Build aus: Ein einmaliges `npx vite build` zeigt den Fehler vollständig.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Kein Neubau nach einer C++-Änderung.** Der Entwicklungsserver überwacht `paths.native`: Wenn die Quellen aus `src/native` verschoben wurden, lass es auf sie zeigen.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Vollständige Projekte: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) und [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
