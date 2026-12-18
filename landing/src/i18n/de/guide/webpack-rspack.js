// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in German, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack und Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Füge crossbind einem Webpack- oder Rspack-Projekt hinzu: crossbind() in den Plugins, mit der Regel des Loaders und den Headern und der Middleware des Entwicklungsservers.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack und Rspack nehmen dasselbe `crossbind()` in ihren Plugins an: Jedes ruft zuerst `apply(compiler)` eines Plugins auf, und die webpack-Integration von crossbind bedient beide. Sie macht Header-Dateien und `.rs`-Dateien zu Modulen, liefert das kompilierte Modul mit den Isolations-Headern vom Entwicklungsserver aus und schreibt es neben den Build.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Haben sowohl webpack als auch Rspack eine Konfiguration, setze `page` auf das gewünschte Tool. Wenn du `rspack` wählst, muss die Rspack-Konfiguration im Projekt liegen.',
    'Set up': 'Einrichtung',
    'Add `crossbind()` to the plugins. In Rspack:': 'Füge `crossbind()` zu den Plugins hinzu. In Rspack:',
    'In Webpack, the same:': 'In Webpack genauso:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Der Rest des Projekts, seine `crossbind.config.js`, das C++ in `src/native` und die Header-Datei, die eine Seite importiert, ist für jeden Bundler gleich: siehe [Browser](/guide/browser/#setup).',
    'What crossbind() adds': 'Was crossbind() hinzufügt',
    'As the compiler applies it, `crossbind()` adds:': 'Wenn der Compiler es anwendet, fügt `crossbind()` hinzu:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'die Regel, deren Loader Header-Dateien und `.rs`-Dateien zu Modulen macht und `cargo:`-Crate-Importe, `conan:`-Header-Importe und reine Rust-Paketimporte auflöst;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'die Isolations-Header des Entwicklungsservers und, vor deiner eigenen Middleware, die, die `/crossbind.js`, `/crossbind.wasm` und `/crossbind.data.txt` linkt und ausliefert und die Seite nach einer Änderung unter `nativeDir` neu lädt.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'Die Laufzeit lädt aus `output.publicPath`, wie webpack ihn auflöst, `auto` eingeschlossen, sodass eine unter `/app/` ausgelieferte App sie dort findet. Ein Produktions-Build schreibt `crossbind.js`, `crossbind.wasm` und, mit [Datendateien](/guide/data-files/), `crossbind.data.txt` neben die Ausgabe von webpack.',
    'Your own devServer': 'Dein eigener devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Ein eigener `devServer`-Block bleibt, wie er ist: crossbind fügt seine Header zu deinen hinzu und setzt seine Middleware vor die, die dein `setupMiddlewares` liefert.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Ein eigener Header namens `Cross-Origin-Opener-Policy` oder `Cross-Origin-Embedder-Policy` tritt an die Stelle des Headers von crossbind, und ein Multithread-Build braucht dafür `same-origin` und `require-corp`. In der Produktion sendet sie der Server: [Threads und Worker](/guide/threads/#coop-coep).',
    'Check it': 'Prüfen',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Der Entwicklungsserver startet, und die Seite lädt ohne 404 für `/crossbind.js` oder `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Das Speichern einer `.cpp`- oder `.h`-Datei unter `src/native` baut neu und lädt die Seite neu.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Der Produktions-Build schreibt `dist/` mit `crossbind.js` und `crossbind.wasm` sowie `crossbind.data.txt`, wenn Datendateien vorab geladen werden.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Ein Aufruf in das C++ kehrt nach `await initNative()` zurück, und eine Seite mit mehreren Threads hat `crossOriginIsolated === true`.',
    Pitfalls: 'Stolperfallen',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Eine eigene Regel für Header-Dateien.** `crossbind()` fügt die Regel für `.h`-Dateien hinzu; eine weitere würde sie an Babel oder SWC übergeben, die C nicht parsen können.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Andere Isolations-Header.** Andere Werte als `same-origin` und `require-corp` in `devServer.headers` stoppen einen Multithread-Build.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Seine Konfiguration wird von `crossbind(nextConfig)` umschlossen, statt ein Plugin aufzunehmen: siehe [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Ein vollständiges Projekt: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
