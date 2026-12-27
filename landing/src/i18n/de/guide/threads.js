// The guide's "Threads and workers" page (src/guide/pages/threads.js) in German, keyed by its English.
export default {
    'Threads and workers': 'Threads und Worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st gegenüber mt, useWorker und die COOP/COEP-Header, die die Produktion braucht.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Zwei unabhängige Schalter: `threading: 'st' | 'mt'` wählt beim Build die Threads im wasm-Modul, und `useWorker` wählt zur Laufzeit den JavaScript-Thread, auf dem das Modul läuft. Nutze einen, beide oder keinen.",
    'The two axes': 'Die zwei Achsen',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, der Standard im Browser',
    'wasm in one Web Worker, main thread stays free': 'wasm in einem Web Worker, der Hauptthread bleibt frei',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm in einem Worker, pthreads von dort gestartet: braucht COOP/COEP; OPFS standardmäßig eingeschaltet',
    'wasm on the main thread, synchronous calls': 'wasm im Hauptthread, synchrone Aufrufe',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthreads über `SharedArrayBuffer` im Hauptthread: braucht COOP/COEP',
    'You want': 'Ziel',
    Pick: 'Wahl',
    'The quickest path to C++ in the browser': 'Der schnellste Weg zu C++ im Browser',
    '`st`, the defaults': '`st`, die Standards',
    'Synchronous calls from the page': 'Synchrone Aufrufe von der Seite',
    'Persistent storage in the browser (OPFS)': 'Dauerhafte Speicherung im Browser (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt` oder `st` mit [`-sJSPI`](/reference/bindings/cpp/#jspi), im Standard-Worker',
    'CPU-bound parallelism (image, geo, crypto)': 'CPU-gebundene Parallelität (Bild, Geo, Krypto)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'nur `st`, ohne Worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'immer `mt`; keine Server-Konfiguration nötig',
    'Turning on multithreading': 'Multithreading einschalten',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Ist eine Abhängigkeit `mt`, wird auch dein Projekt `mt`: Eine Bibliothek mit mehreren Threads lässt sich nicht mit einem Thread nutzen.',
    'The COOP/COEP requirement': 'Die COOP/COEP-Anforderung',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'wasm mit mehreren Threads braucht `SharedArrayBuffer`, das Browser nur mit Cross-Origin-Isolierung freigeben. Dein Server muss zwei Antwort-Header senden:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Ohne sie ist `SharedArrayBuffer` undefiniert, und die Initialisierung schlägt still fehl. Prüfe es in der Konsole der bereitgestellten Seite:',
    Host: 'Server',
    'Where the headers go': 'Wo die Header hingehören',
    'Vite dev server and preview': 'Entwicklungsserver und Vorschau von Vite',
    'sent by `crossbind()`': 'von `crossbind()` gesendet',
    'Webpack and Rspack dev servers': 'Entwicklungsserver von Webpack und Rspack',
    'Rsbuild dev server and preview': 'Entwicklungsserver und Vorschau von Rsbuild',
    '`next dev` and `next start`': '`next dev` und `next start`',
    'sent by `crossbind(nextConfig)`': 'von `crossbind(nextConfig)` gesendet',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'das Array `headers` in `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'eine Datei `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` und das Gegenstück für COEP',
    'Express or your own server': 'Express oder dein eigener Server',
    'middleware that sets both on every response': 'Middleware, die beide bei jeder Antwort setzt',
    '`serve`, for a static page': '`serve`, für eine statische Seite',
    'a `serve.json` in the folder it starts in': 'eine `serve.json` in dem Ordner, in dem es startet',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'eine Richtlinie für Antwort-Header',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'keine: Es sendet keine eigenen Header, daher kann ein `mt`-Build dort nicht laufen',
    'require-corp blocks third-party assets': 'require-corp blockiert Assets von Drittanbietern',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Bilder, Schriften und Skripte von anderen Ursprüngen laden nicht mehr, sofern sie nicht `Cross-Origin-Resource-Policy: cross-origin` senden. Lade sie mit einem `crossorigin`-Attribut von einem Server, der CORS beantwortet, wechsle zu `Cross-Origin-Embedder-Policy: credentialless` oder leite sie über deinen eigenen Ursprung weiter.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Die Header betreffen die ganze Seite, und `Cross-Origin-Opener-Policy: same-origin` trennt außerdem die Verbindung zwischen ihr und einem Pop-up eines anderen Ursprungs, das sie öffnet, wie es eine Anmeldung per Pop-up tut.',
    'What changes with useWorker': 'Was sich mit useWorker ändert',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'Das Modul läuft in einem eigenen Web Worker, und die Seite spricht über Proxys mit ihm: dieselbe API, aber jeder Aufruf gibt ein Promise zurück. Es ist in jedem Browser standardmäßig eingeschaltet; übergib `useWorker: false`, um das Modul im Thread der Seite zu behalten. [Worker-Modus](/reference/js/init-native/#worker) listet alles auf, was sich ändert.',
    'Where it does not apply': 'Wo es nicht gilt',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Edge-Laufzeitumgebungen** (Cloudflare Workers, Deno Deploy, Vercel Edge) haben keinen Worker-Konstruktor und kein `SharedArrayBuffer`: nur `st`, mit `m.FS` im Arbeitsspeicher.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React-Native**-Builds sind immer `mt`, mit den eigenen Threads des Geräts: Es sind keine Header nötig, und `useWorker` gilt nicht. Der Web-Build einer Expo-App ist ein Browser-Build: `mt` braucht dort die Header.',
    '**Node.js** runs `mt` without any host configuration.':
        '**Node.js** führt `mt` ohne jede Server-Konfiguration aus.',
    Pitfalls: 'Stolperfallen',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Funktioniert in der Entwicklung, schlägt in der Produktion fehl.** Ein `mt`-Build braucht die Header, die der Entwicklungsserver sendet, dein Server aber womöglich nicht. Prüfe `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Gemischte Builds.** `mt`- und `st`-Builds in einem Bundle zu mischen schlägt mit einem Fehler der Streaming-Kompilierung fehl. Baue nach dem Wechsel von Grund auf neu.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Ein Start mit mehreren Threads, der ohne Fehler hängt.** Verdächtige zuerst ein blockiertes Speicher-Backend: Ein vorhandenes OPFS muss nicht funktionieren, wie in dem WebKit, das Playwright mitliefert. Die Laufzeit probiert es vor dem Einbinden aus und greift mit einem protokollierten Fehler auf `/memfs/` zurück.',
};
