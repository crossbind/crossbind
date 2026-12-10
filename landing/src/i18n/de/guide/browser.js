// The guide's "Browser" page (src/guide/pages/browser.js) in German, keyed by its English.
export default {
    Browser: 'Browser',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly im Browser: Einrichtung, eine Seite ohne Bundler, Worker und Hosting in der Produktion.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'Im Browser läuft dein C++ als WebAssembly hinter einem JavaScript-Loader. Ein [Bundler-Plugin](/reference/extension-options/tools/) macht aus jeder importierten Header-Datei ein Modul und liefert die wasm-Datei mit deinem Bundle aus; ohne Bundler baut die CLI beides für ein `<script>`-Tag.',
    Setup: 'Einrichtung',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Ein Browserprojekt braucht das Plugin für seinen Bundler, eine Datei `crossbind.config.js` im Stammverzeichnis und eine Header-Datei, die aus dem App-Code importiert wird. Der Projektgenerator richtet alle drei ein, für React, Vue oder Svelte mit Vite, React mit Rspack oder eine Seite ohne Bundler:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'Füge in einer bestehenden App `crossbind()` zu deinem Bundler hinzu ([Bundler-Plugins](/reference/extension-options/tools/)) und diese Konfiguration:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ liegt in `src/native`. Importiere eine Header-Datei und rufe `initNative()` einmal auf:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Aufrufe geben Promises zurück, weil das Modul standardmäßig in einem Web Worker läuft; siehe [Worker und Speicherung](#runtime).',
    'No bundler': 'Ohne Bundler',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Eine statische Seite wird mit der CLI gebaut und lädt das Ergebnis mit einem `<script>`-Tag. Richte `paths.output` auf den Ordner, den du auslieferst, und baue für den Browser:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Das schreibt `dist/my-app-wasm-wasm32-st-release.browser.js` und die zugehörige `.wasm`-Datei. Lade das Skript mit einem klassischen `<script>`-Tag: Es definiert ein globales `initNative`. `path` gibt an, wo die Dateien liegen, relativ zur Seite.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Ohne Bundler macht der Build jede `.h`-Datei in `src/native` verfügbar, und eine Bibliothek erreicht die Seite über eine eigene Header-Datei. Es gibt keinen Entwicklungsserver und keinen neuen Build beim Speichern.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Jeder statische Server zeigt die Seite, etwa `npx serve`. Stelle den Ordner `dist` damit bereit: Die Seite lädt ihre Dateien von dort. Ein Multithread-Build (`-r mt`) braucht außerdem die [Isolations-Header](/guide/threads/#coop-coep), die `serve` aus einer `serve.json` in dem Ordner liest, in dem es startet.',
    'Workers and storage': 'Worker und Speicherung',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "Im Browser startet `initNative()` das Modul in einem Web Worker. Die Seite blockiert nie wegen C++, und jeder Aufruf gibt ein Promise zurück, auch das Erzeugen von Objekten (`await new X()`). Setze `dts: 'promise'` in `crossbind.config.js`, damit die generierten Typen dasselbe sagen.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Übergib `useWorker: false`, um das Modul im Thread der Seite zu halten, wo Aufrufe ihre Werte direkt zurückgeben und ein langer Aufruf die Seite blockiert:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "Dateien unter `/opfs/<app>/` überstehen ein Neuladen; OPFS braucht den Worker und ist standardmäßig nur in `mt`-Builds aktiv. Dateien unter `/memfs/<app>/` halten für die Sitzung. Mehr unter [Dateien](/guide/files/). `useWorker` und `runtime: 'mt'` sind unabhängige Entscheidungen ([Threads und Worker](/guide/threads/)).",
    Development: 'Entwicklung',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Der erste Start im Entwicklungsmodus kompiliert in Docker (oder auf einem [Remote-Runner](/guide/remote-builds/)) und dauert eine Weile; spätere Starts nutzen den Cache in `.crossbind/`. Entwicklungsserver bauen Debug-Builds, Produktions-Builds bauen Release-Builds.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Speicherst du eine Header-Datei, eine C++-Quelldatei oder eine `.rs`-Datei in `src/native`, wird neu gebaut und die Seite neu geladen. Die Entwicklungsserver von Vite und webpack sowie `vite preview` senden die COOP/COEP-Header, sodass ein Multithread-Build lokal läuft.',
    'Production build': 'Produktions-Build',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Ein Produktions-Build (`vite build`, `rspack build` oder webpack) schreibt `crossbind.js`, `crossbind.wasm` und, mit [Datendateien](/guide/data-files/), `crossbind.data.txt` in den Ausgabeordner. Stelle sie mit dem Bundle bereit. Sie werden von `base` in Vite oder `output.publicPath` in webpack geladen, sodass eine App unter einem Unterpfad sie findet.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Ein Single-Thread-Build braucht keine besonderen Header. Ein Build mit `runtime: 'mt'` braucht `SharedArrayBuffer`, das Browser nur auf einer Seite mit Cross-Origin-Isolierung aktivieren, daher muss der Server in der Produktion Folgendes senden:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Ohne sie startet das Modul nicht; `crossOriginIsolated` muss in der Konsole der bereitgestellten Seite `true` sein. [Threads und Worker](/guide/threads/#coop-coep) zeigt, wie jeder Hosting-Anbieter sie sendet. GitHub Pages kann das nicht, daher läuft ein Multithread-Build dort nicht.',
    Limits: 'Grenzen',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** hat kein Beispiel und keinen Test im Repository, und das webpack-Plugin läuft nicht unter Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP in der Entwicklung.** Die Entwicklungsserver senden `Cross-Origin-Embedder-Policy: require-corp` für jeden Build, auch mit einem Thread, daher lädt ein Bild oder Skript von einem anderen Ursprung ohne `Cross-Origin-Resource-Policy`-Header in der Entwicklung nicht, in der Produktion aber schon.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Synchrone Callbacks in Seitencode** gelangen nicht durch den Worker: Gestalte sie als Roundtrips mit Promises oder setze `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Vollständige Apps, jede auch eine Vorlage des Projektgenerators: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) und [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
