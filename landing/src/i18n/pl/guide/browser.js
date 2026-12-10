// The guide's "Browser" page (src/guide/pages/browser.js) in Polish, keyed by its English.
export default {
    Browser: 'Przeglądarka',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly w przeglądarce: konfiguracja, strona bez bundlera, workery i hosting produkcyjny.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'W przeglądarce Twój kod C++ działa jako WebAssembly za modułem ładującym JavaScript. [Wtyczka bundlera](/reference/extension-options/tools/) zamienia każdy importowany plik nagłówkowy w moduł i dostarcza wasm razem z bundlem; bez bundlera CLI buduje jedno i drugie dla znacznika `<script>`.',
    Setup: 'Konfiguracja',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Projekt dla przeglądarki wymaga wtyczki dla swojego bundlera, pliku `crossbind.config.js` w katalogu głównym i pliku nagłówkowego importowanego w kodzie aplikacji. Generator konfiguruje wszystkie trzy dla aplikacji React, Vue lub Svelte z narzędziem Vite, aplikacji React z narzędziem Rspack albo dla strony bez bundlera:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'W istniejącej aplikacji dodaj `crossbind()` do bundlera ([Wtyczki bundlerów](/reference/extension-options/tools/)) i tę konfigurację:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'Kod C++ znajduje się w `src/native`. Zaimportuj plik nagłówkowy i raz wywołaj `initNative()`:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Wywołania zwracają Promise, ponieważ moduł domyślnie działa w Web Workerze; zobacz [Workery i przechowywanie danych](#runtime).',
    'No bundler': 'Bez bundlera',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Statyczna strona jest budowana przez CLI i ładuje wynik znacznikiem `<script>`. Wskaż w `paths.output` folder, który serwujesz, i zbuduj dla przeglądarki:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'To zapisuje `dist/my-app-wasm-wasm32-st-release.browser.js` i jego plik `.wasm`. Załaduj skrypt klasycznym znacznikiem `<script>`: definiuje on globalną funkcję `initNative`. `path` określa, gdzie są pliki, względem strony.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Bez bundlera budowanie udostępnia każdy plik `.h` w `src/native`, a biblioteka trafia na stronę przez Twój własny plik nagłówkowy. Nie ma serwera deweloperskiego ani ponownego budowania po zapisaniu.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Stronę pokaże każdy serwer statyczny, na przykład `npx serve`. Wdróż z jego pomocą folder `dist`: strona wczytuje stamtąd swoje pliki. Kompilacja wielowątkowa (`-r mt`) potrzebuje też [nagłówków izolacji](/guide/threads/#coop-coep), które `serve` pobiera z pliku `serve.json` w folderze, w którym się uruchamia.',
    'Workers and storage': 'Workery i przechowywanie danych',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "W przeglądarce `initNative()` uruchamia moduł w Web Workerze. Strona nigdy nie blokuje się na kodzie C++, a każde wywołanie zwraca Promise, łącznie z tworzeniem obiektów (`await new X()`). Ustaw `dts: 'promise'` w `crossbind.config.js`, aby wygenerowane typy mówiły to samo.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Przekaż `useWorker: false`, aby zostawić moduł w wątku strony, gdzie wywołania zwracają wartości bezpośrednio, a długie wywołanie blokuje stronę:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "Pliki w `/opfs/<app>/` przetrwają przeładowanie strony; OPFS wymaga workera i jest domyślnie włączony tylko w kompilacjach `mt`. Pliki w `/memfs/<app>/` istnieją do końca sesji. Więcej na stronie [Pliki](/guide/files/). `useWorker` i `runtime: 'mt'` to niezależne wybory ([Wątki i workery](/guide/threads/)).",
    Development: 'Tryb deweloperski',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Pierwsze uruchomienie w trybie deweloperskim kompiluje w kontenerze Docker (albo na [zdalnym runnerze](/guide/remote-builds/)) i trwa dłuższą chwilę; kolejne uruchomienia korzystają z pamięci podręcznej w `.crossbind/`. Serwery deweloperskie budują wersję debug, a budowanie produkcyjne wersję release.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Zapisanie pliku nagłówkowego, źródła C++ lub pliku `.rs` w `src/native` powoduje ponowne budowanie i przeładowanie strony. Serwery deweloperskie Vite i webpack oraz `vite preview` wysyłają nagłówki COOP/COEP, więc kompilacja wielowątkowa działa lokalnie.',
    'Production build': 'Budowanie produkcyjne',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Budowanie produkcyjne (`vite build`, `rspack build` lub webpack) zapisuje w folderze wynikowym `crossbind.js`, `crossbind.wasm` oraz, z [plikami danych](/guide/data-files/), `crossbind.data.txt`. Wdróż je razem z bundlem. Są ładowane z `base` narzędzia Vite lub `output.publicPath` narzędzia webpack, więc aplikacja w podścieżce je znajduje.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Kompilacja jednowątkowa nie wymaga specjalnych nagłówków. Kompilacja `runtime: 'mt'` wymaga `SharedArrayBuffer`, który przeglądarki włączają tylko na stronie z izolacją między źródłami, więc serwer produkcyjny musi wysyłać:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Bez nich moduł nie startuje; w konsoli wdrożonej strony `crossOriginIsolated` musi mieć wartość `true`. Strona [Wątki i workery](/guide/threads/#coop-coep) pokazuje, jak wysyła je każdy serwer. Serwis GitHub Pages na to nie pozwala, więc kompilacja wielowątkowa tam nie działa.',
    Limits: 'Ograniczenia',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** nie ma w repozytorium przykładu ani testu, a wtyczka webpack nie działa z narzędziem Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP w trybie deweloperskim.** Serwery deweloperskie wysyłają `Cross-Origin-Embedder-Policy: require-corp` dla każdej kompilacji, także jednowątkowej, więc obraz lub skrypt z innego źródła bez nagłówka `Cross-Origin-Resource-Policy` nie ładuje się w trybie deweloperskim, choć w produkcji się ładuje.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Synchroniczne wywołania zwrotne do kodu strony** nie przechodzą przez workera: zaprojektuj je jako wymianę komunikatów opartą na Promise albo ustaw `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Kompletne aplikacje, z których każda jest też szablonem generatora: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) i [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
