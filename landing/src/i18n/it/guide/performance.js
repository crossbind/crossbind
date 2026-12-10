// The guide's "Performance and size" page (src/guide/pages/performance.js) in Italian, keyed by its English.
export default {
    'Performance and size': 'Prestazioni e dimensioni',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Cosa viene distribuito in un binario crossbind, le impostazioni di build predefinite, i flag che si possono cambiare senza rischi e come misurare la velocità.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Ogni build collega solo ciò che i tuoi import raggiungono e compila con i flag di produzione. La maggior parte delle app non ha bisogno di nessuna delle impostazioni qui sotto, e il codice nativo è più veloce solo dove lo dice una misurazione.',
    'What ends up in the binary': 'Cosa finisce nel binario',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Le librerie vengono collegate staticamente, quindi viene distribuito solo ciò che i tuoi binding raggiungono. Le build di release compilano con `-O3`; i server di sviluppo servono build di debug, quindi misura dimensioni e velocità su una build di produzione.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Sono i binding a decidere cosa è raggiungibile. Del file di intestazione (header) di una dipendenza viene esposto solo ciò che importi ([C++](/guide/cpp/#imports)), e il codice della libreria che nessuno dei tuoi import raggiunge resta fuori:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` e un semplice `import 'x.h'` espongono l’intero file di intestazione. Nelle demo delle librerie di questo sito (2.0.0-beta.63), esporre solo le funzioni importate ha ridotto il wasm del 47% per GEOS, del 40% per OpenSSL, dell’11% per zlib e del 4% per GDAL.",
    'Android ships libraries whole': 'Android distribuisce le librerie per intero',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind compila le librerie Android come librerie condivise (`.so`), che mantengono tutto ciò che esportano: su Android, importare meno funzioni riduce i binding, non le librerie.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Altre due cose si aggiungono a ciò che viene distribuito: i [file di dati](/guide/data-files/) che dichiari e `export.wholeArchive: true`, che collega ogni archivio per intero (per le librerie i cui membri si registrano da inizializzatori statici).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'Un’[app](/guide/apps/) non include un motore di browser. L’app di esempio pesa 6,7 MB su un Mac arm64, 1,8 MB compressa in zip, di cui 6 MB sono Hermes, il motore JavaScript in cui girano i binding; mostra il suo primo risultato nativo 0,34 s dopo l’avvio su un Mac con chip della serie M. Il suo eseguibile Windows pesa 4,6 MB su x64, la sua app iOS 4,7 MB e il suo APK Android di release 14,8 MB con entrambe le ABI, di cui Google Play ne distribuisce una. Escludere ogni estensione predefinita di una semplice app ha fatto risparmiare 0,22 MB su 12,82 MB su macOS e 0,23 MB su 5,20 MB su Linux.',
    'Speed: measure, do not assume': 'Velocità: misura, non dare per scontato',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Il codice nativo non è automaticamente più veloce di JavaScript. Ogni chiamata converte i suoi argomenti e risultati, e per una funzione piccola questo può costare più del lavoro stesso. Quanto costa una chiamata dipende da cosa attraversa il confine. Misurato in Node.js su un Mac con chip della serie M:',
    Call: 'Chiamata',
    wasm: 'wasm',
    'Node-API addon': 'Addon Node-API',
    'returns a short `std::string`': 'restituisce una `std::string` corta',
    'about 160 ns': 'circa 160 ns',
    'about 70 ns': 'circa 70 ns',
    'takes a short `std::string`': 'accetta una `std::string` corta',
    'about 155 ns': 'circa 155 ns',
    'about 85 ns': 'circa 85 ns',
    'takes a `const char*`': 'accetta un `const char*`',
    'about 0.33 µs': 'circa 0,33 µs',
    'about 1.2 µs': 'circa 1,2 µs',
    'calls back into JavaScript': 'richiama JavaScript',
    'about 0.5 µs': 'circa 0,5 µs',
    'about 2.1 µs': 'circa 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Nei calcoli intensivi i risultati sono andati in entrambe le direzioni. Prima di spostare lavoro nel codice nativo:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Misura il carico di lavoro reale** confrontandolo con il JavaScript che distribuiresti altrimenti, con input rappresentativi, su una build di produzione.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Tieni i cicli sul lato nativo.** Una chiamata che esegue un’intera pipeline attraversa il confine una volta; una chiamata per elemento lo attraversa ogni volta.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Conta il passaggio dal worker.** In un browser `useWorker` è attivo per impostazione predefinita, quindi ogni chiamata è anche un messaggio di andata e ritorno verso il worker del modulo ([API runtime](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Profila con gli strumenti del browser:** la scheda «Performance» per il tempo speso in JavaScript e wasm, la scheda «Memory» per l’heap e Lighthouse per il download, che conta nelle metriche di caricamento della pagina.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Per vedere dove va il tempo, la scheda «Performance» del browser divide un’esecuzione tra JavaScript e wasm, e la sua scheda «Memory» mostra come alloca l’heap. Lighthouse conta il download del wasm nel primo rendering della pagina.',
    'The defaults': 'Le impostazioni predefinite',
    'Every wasm build gets these. If the app works, leave them.':
        'Ogni build wasm le riceve. Se l’app funziona, lasciale come sono.',
    'An `-O` flag of your own comes later and replaces it.': 'Un tuo flag `-O` arriva dopo e lo sostituisce.',
    '`-O3` in release builds, none in debug': '`-O3` nelle build di release, nessuno in debug',
    'On in every wasm build.': 'Attivo in ogni build wasm.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Un throw C++ raggiunge JavaScript come `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Parte dalla dimensione iniziale di Emscripten e cresce su richiesta.',
    'A fixed size with no guard page.': 'Una dimensione fissa senza pagina di guardia.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB, o 1 MB quando il linking include Rust',
    'At most two pthread workers; asking for more aborts.':
        'Al massimo due worker pthread; chiederne di più interrompe l’esecuzione.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, un pool di `Math.min(navigator.hardwareConcurrency || 1, 2)` worker, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Aumentalo in caso di `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS e i file di dati si basano su di essi.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` in ogni build, `WASMFS` nelle build per browser e Node.js',
    'The module runs under a strict Content Security Policy.':
        'Il modulo gira con una Content Security Policy rigorosa.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Le stringhe che attraversano il confine ne hanno bisogno in Firefox e WebKit.',
    'Safe overrides': 'Modifiche sicure',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'I flag di Emscripten vanno in `binary.emccFlags` di una voce di `targetSpecs`. Filtra la voce per `platform`, `arch`, `runtime`, `buildType` o `runtimeEnv` così che un flag raggiunga solo le build che ne hanno bisogno.',
    'Flags worth changing, and when:': 'Flag che vale la pena cambiare, e quando:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'L’avvio alloca molto, come un modello o un grande set di dati, e noti pause mentre l’heap cresce.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'Il C++ usa grandi array locali o una ricorsione profonda. Un overflow è silenzioso in una build di release: più tardi, chiamate non correlate falliscono con `unreachable` o `memory access out of bounds`. Aggiungi `-sSTACK_OVERFLOW_CHECK=2` per trovare la funzione.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Una build `mt` scala in modo misurabile oltre due thread. La modalità strict 1 avvisa e fa crescere il pool invece di interrompere l’esecuzione.',
    'A run fails with `Cannot enlarge function table`.': 'Un’esecuzione fallisce con `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Un heap wasm32 non può superare 4 GB. Per averne di più, compila `wasm64`: `crossbind build -a wasm64` (una build semplice lo salta), oppure `target: { arch: 'wasm64' }` con un plugin del bundler. Ogni flag che crossbind imposta è in [Punti di sostituzione](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Cosa lasciare com’è',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` o `-Oz` per un file più piccolo: un flag `-O` in `emccFlags` arriva dopo il `-O3` predefinito e lo sostituisce, scambiando velocità per dimensione. Misura entrambi sul tuo binario prima di tenerlo: nella demo di GDAL `-Oz` ha tolto l’1,5% al wasm e lo 0,1% a ciò che invia brotli, poiché le librerie arrivano già compilate e il flag raggiunge solo il linking.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Disattivare `ALLOW_MEMORY_GROWTH` per un’allocazione prevedibile: la prima allocazione oltre l’heap iniziale fallisce allora per memoria esaurita invece di farlo crescere.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Un pool di 32 pthread per il parallelismo: ogni pthread è un Web Worker con il suo avvio, il suo runtime e il suo stack (solo l’heap è condiviso), quindi aumenta il pool solo fin dove una misurazione mostra che il lavoro scala.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Flag che contrastano le impostazioni predefinite: il loader, `m.FS`, OPFS e i file di dati dipendono da `MODULARIZE`, `WASMFS` e `FORCE_FILESYSTEM`; le pagine con CSP rigorosa da `DYNAMIC_EXECUTION=0`; e gli errori C++ in JavaScript da `-fwasm-exceptions` (la libreria standard lancia eccezioni anche quando il tuo codice non lo fa).',
    Apps: 'App',
};
