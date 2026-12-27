// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Polish, keyed by its English.
export default {
    'Threads and workers': 'Wątki i workery',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st czy mt, useWorker i nagłówki COOP/COEP, których wymaga środowisko produkcyjne.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Dwa niezależne przełączniki: `threading: 'st' | 'mt'` to wybór na etapie budowania, dotyczący wątków wewnątrz modułu wasm, a `useWorker` to wybór w czasie działania, dotyczący wątku JavaScript, w którym działa moduł. Użyj jednego, obu albo żadnego.",
    'The two axes': 'Dwie osie',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, domyślnie w przeglądarce',
    'wasm in one Web Worker, main thread stays free': 'wasm w jednym Web Workerze, wątek główny pozostaje wolny',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm w workerze, wątki pthread uruchamiane stamtąd: wymaga COOP/COEP; OPFS domyślnie włączony',
    'wasm on the main thread, synchronous calls': 'wasm w wątku głównym, wywołania synchroniczne',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'wątki pthread przez `SharedArrayBuffer` w wątku głównym: wymaga COOP/COEP',
    'You want': 'Potrzebujesz',
    Pick: 'Wybierz',
    'The quickest path to C++ in the browser': 'Najszybsza droga do C++ w przeglądarce',
    '`st`, the defaults': '`st`, ustawienia domyślne',
    'Synchronous calls from the page': 'Synchroniczne wywołania ze strony',
    'Persistent storage in the browser (OPFS)': 'Trwała pamięć w przeglądarce (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt` albo `st` z [`-sJSPI`](/reference/bindings/cpp/#jspi), w domyślnym workerze',
    'CPU-bound parallelism (image, geo, crypto)': 'Równoległe obliczenia (obrazy, geodane, kryptografia)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'tylko `st`, bez workera',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'zawsze `mt`; konfiguracja hosta niepotrzebna',
    'Turning on multithreading': 'Włączanie wielowątkowości',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Jeśli którakolwiek zależność jest `mt`, projekt również staje się `mt`: biblioteki wielowątkowej nie da się używać jednowątkowo.',
    'The COOP/COEP requirement': 'Wymóg COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Wielowątkowy wasm wymaga `SharedArrayBuffer`, który przeglądarki udostępniają tylko przy izolacji między źródłami (cross-origin isolation). Twój serwer musi wysyłać dwa nagłówki odpowiedzi:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Bez nich `SharedArrayBuffer` jest niezdefiniowany, a inicjalizacja po cichu się nie udaje. Sprawdź to w konsoli na wdrożonej stronie:',
    Host: 'Serwer',
    'Where the headers go': 'Gdzie trafiają nagłówki',
    'Vite dev server and preview': 'Serwer deweloperski i podgląd Vite',
    'sent by `crossbind()`': 'wysyła je `crossbind()`',
    'Webpack and Rspack dev servers': 'Serwery deweloperskie Webpack i Rspack',
    'Rsbuild dev server and preview': 'Serwer deweloperski i podgląd Rsbuild',
    '`next dev` and `next start`': '`next dev` i `next start`',
    'sent by `crossbind(nextConfig)`': 'wysyła je `crossbind(nextConfig)`',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'tablica `headers` w `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'plik `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` i bliźniaczy nagłówek COEP',
    'Express or your own server': 'Express lub własny serwer',
    'middleware that sets both on every response': 'middleware, które ustawia oba nagłówki w każdej odpowiedzi',
    '`serve`, for a static page': '`serve` dla strony statycznej',
    'a `serve.json` in the folder it starts in': 'plik `serve.json` w folderze, w którym się uruchamia',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'zasady nagłówków odpowiedzi',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'brak: nie wysyła Twoich nagłówków, więc kompilacja `mt` nie może tam działać',
    'require-corp blocks third-party assets': 'require-corp blokuje zasoby zewnętrzne',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Obrazy, czcionki i skrypty z innych źródeł przestają się ładować, chyba że wysyłają `Cross-Origin-Resource-Policy: cross-origin`. Wczytuj je z atrybutem `crossorigin` z serwera, który obsługuje CORS, przełącz się na `Cross-Origin-Embedder-Policy: credentialless` albo serwuj je przez proxy z własnego źródła.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Nagłówki obejmują całą stronę, a `Cross-Origin-Opener-Policy: same-origin` przerywa też połączenie między nią a otwartym przez nią wyskakującym oknem z innego źródła, z którego korzysta logowanie w wyskakującym oknie.',
    'What changes with useWorker': 'Co zmienia useWorker',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'Moduł działa we własnym Web Workerze, a strona komunikuje się z nim przez obiekty proxy: to samo API, ale każde wywołanie zwraca Promise. Jest to domyślnie włączone w każdej przeglądarce; przekaż `useWorker: false`, aby zostawić moduł w wątku strony. [Tryb worker](/reference/js/init-native/#worker) wymienia wszystko, co się zmienia.',
    'Where it does not apply': 'Gdzie to nie obowiązuje',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Środowiska edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) nie mają konstruktora Worker ani `SharedArrayBuffer`: tylko `st`, z `m.FS` w pamięci.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        'Kompilacje **React Native** są zawsze `mt` i korzystają z wątków urządzenia: nagłówki nie są potrzebne, a `useWorker` nie ma zastosowania. Kompilacja webowa aplikacji Expo to kompilacja dla przeglądarki: `mt` wymaga tam nagłówków.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js** uruchamia `mt` bez żadnej konfiguracji serwera.',
    Pitfalls: 'Pułapki',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Działa w trybie deweloperskim, nie działa w produkcji.** Kompilacja `mt` wymaga nagłówków, które wysyła serwer deweloperski, a Twój serwer może ich nie wysyłać. Sprawdź `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Mieszane kompilacje.** Połączenie kompilacji `mt` i `st` w jednym bundlu kończy się błędem kompilacji strumieniowej. Po przełączeniu zbuduj od zera.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Start wielowątkowy, który zawiesza się bez błędu.** Najpierw podejrzewaj zablokowany mechanizm przechowywania: OPFS, który istnieje, nie musi działać, jak w silniku WebKit dołączonym do Playwright. Warstwa uruchomieniowa sprawdza go przed zamontowaniem i w razie problemu przechodzi na `/memfs/`, zapisując błąd w logu.',
};
