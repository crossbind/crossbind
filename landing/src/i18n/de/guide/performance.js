// The guide's "Performance and size" page (src/guide/pages/performance.js) in German, keyed by its English.
export default {
    'Performance and size': 'Leistung und Größe',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Was in einer crossbind-Binärdatei landet, die Standards des Builds, die Flags, die sich gefahrlos ändern lassen, und wie du Geschwindigkeit misst.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Jeder Build linkt nur, was deine Importe erreichen, und kompiliert mit Produktions-Flags. Die meisten Apps brauchen keine der Einstellungen unten, und nativer Code ist nur dort schneller, wo eine Messung es zeigt.',
    'What ends up in the binary': 'Was in der Binärdatei landet',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Bibliotheken werden statisch gelinkt, daher wird nur ausgeliefert, was deine Bindings erreichen. Release-Builds kompilieren mit `-O3`; Entwicklungsserver liefern Debug-Builds aus, daher miss Größe und Geschwindigkeit an einem Produktions-Build.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Die Bindings entscheiden, was erreichbar ist. Aus der Header-Datei einer Abhängigkeit wird nur verfügbar, was du importierst ([C++](/guide/cpp/#imports)), und Bibliothekscode, den nichts von dem erreicht, was du importierst, bleibt draußen:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` und ein bloßes `import 'x.h'` machen die ganze Header-Datei verfügbar. Bei den Bibliotheksdemos dieser Website (2.0.0-beta.63) verkleinerte es die wasm-Datei um 47\u00a0% bei GEOS, 40\u00a0% bei OpenSSL, 11\u00a0% bei zlib und 4\u00a0% bei GDAL, nur die importierten Funktionen verfügbar zu machen.",
    'Android ships libraries whole': 'Android liefert Bibliotheken vollständig aus',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind baut Bibliotheken für Android als dynamische Bibliotheken (`.so`), die alles behalten, was sie exportieren: Unter Android verkleinert der Import weniger Funktionen die Bindings, nicht die Bibliotheken.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Zwei weitere Dinge vergrößern, was ausgeliefert wird: die [Datendateien](/guide/data-files/), die du deklarierst, und `export.wholeArchive: true`, das jedes Archiv vollständig linkt (für Bibliotheken, deren Bestandteile sich aus statischen Initialisierern selbst registrieren).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'Eine [App](/guide/apps/) liefert keine Browser-Engine mit. Die Beispiel-App ist auf einem arm64-Mac 6,7 MB groß, gezippt 1,8 MB, davon 6 MB Hermes, die JavaScript-Engine, in der die Bindings laufen; sie zeigt ihr erstes natives Ergebnis 0,34 s nach dem Start auf einem Mac mit M-Chip. Ihre ausführbare Datei für Windows ist auf x64 4,6 MB groß, ihre iOS-App 4,7 MB und ihr Android-Release-APK mit beiden ABIs 14,8 MB, von denen Google Play eine ausliefert. Das Weglassen aller Standarderweiterungen, die eine einfache App hat, sparte unter macOS 0,22 MB von 12,82 MB und unter Linux 0,23 MB von 5,20 MB.',
    'Speed: measure, do not assume': 'Geschwindigkeit: messen, nicht annehmen',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Nativer Code ist nicht automatisch schneller als JavaScript. Jeder Aufruf konvertiert seine Argumente und Ergebnisse, und bei einer kleinen Funktion kann das mehr kosten als die Arbeit selbst. Was ein Aufruf kostet, hängt davon ab, was die Grenze überquert. Gemessen in Node.js auf einem Mac mit M-Chip:',
    Call: 'Aufruf',
    wasm: 'wasm',
    'Node-API addon': 'Node-API-Add-on',
    'returns a short `std::string`': 'gibt einen kurzen `std::string` zurück',
    'about 160 ns': 'etwa 160 ns',
    'about 70 ns': 'etwa 70 ns',
    'takes a short `std::string`': 'nimmt einen kurzen `std::string` an',
    'about 155 ns': 'etwa 155 ns',
    'about 85 ns': 'etwa 85 ns',
    'takes a `const char*`': 'nimmt ein `const char*` an',
    'about 0.33 µs': 'etwa 0,33 µs',
    'about 1.2 µs': 'etwa 1,2 µs',
    'calls back into JavaScript': 'ruft zurück nach JavaScript',
    'about 0.5 µs': 'etwa 0,5 µs',
    'about 2.1 µs': 'etwa 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Rechenintensive Läufe gingen mal so, mal so aus. Bevor du Arbeit in nativen Code verlagerst:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Miss die echte Arbeitslast** gegen das JavaScript, das du sonst ausliefern würdest, mit repräsentativen Eingaben, an einem Produktions-Build.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Halte Schleifen auf der nativen Seite.** Ein Aufruf, der eine ganze Pipeline ausführt, überquert die Grenze einmal; ein Aufruf je Element überquert sie jedes Mal.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Rechne den Weg zum Worker mit ein.** Im Browser ist `useWorker` standardmäßig eingeschaltet, daher ist jeder Aufruf auch eine Nachricht an den Worker des Moduls und zurück ([Runtime-API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Profiliere mit den Tools des Browsers:** den Tab „Performance“ für die Zeit in JavaScript und wasm, den Tab „Memory“ für den Heap und Lighthouse für den Download, der in die Lademetriken der Seite eingeht.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Um zu sehen, wohin die Zeit geht, teilt der Tab „Performance“ des Browsers einen Lauf zwischen JavaScript und wasm auf, und sein Tab „Memory“ zeigt, wie der Heap Speicher reserviert. Lighthouse rechnet den Download des wasm in die ersten Paints der Seite ein.',
    'The defaults': 'Die Standards',
    'Every wasm build gets these. If the app works, leave them.':
        'Jeder wasm-Build bekommt diese. Wenn die App funktioniert, lass sie, wie sie sind.',
    'An `-O` flag of your own comes later and replaces it.': 'Ein eigenes `-O`-Flag kommt später und ersetzt es.',
    '`-O3` in release builds, none in debug': '`-O3` in Release-Builds, keines in Debug-Builds',
    'On in every wasm build.': 'In jedem wasm-Build eingeschaltet.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Eine in C++ geworfene Ausnahme erreicht JavaScript als `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Beginnt bei der Anfangsgröße von Emscripten und wächst bei Bedarf.',
    'A fixed size with no guard page.': 'Eine feste Größe ohne Schutzseite.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB oder 1 MB, wenn Rust mitgelinkt wird',
    'At most two pthread workers; asking for more aborts.':
        'Höchstens zwei pthread-Worker; mehr anzufordern bricht das Programm ab.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, ein Pool aus `Math.min(navigator.hardwareConcurrency || 1, 2)` Workern, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Erhöhe ihn bei `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS und Datendateien sind darauf angewiesen.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` in jedem Build, `WASMFS` in Builds für Browser und Node.js',
    'The module runs under a strict Content Security Policy.':
        'Das Modul läuft unter einer strikten Content Security Policy.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Strings, die die Grenze überqueren, brauchen es in Firefox und WebKit.',
    'Safe overrides': 'Sichere Überschreibungen',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Emscripten-Flags gehören in `binary.emccFlags` eines `targetSpecs`-Eintrags. Filtere den Eintrag nach `platform`, `arch`, `runtime`, `buildType` oder `runtimeEnv`, damit ein Flag nur die Builds erreicht, die es brauchen.',
    'Flags worth changing, and when:': 'Flags, deren Änderung sich lohnt, und wann:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'Der Start belegt viel Speicher, etwa für ein Modell oder einen großen Datensatz, und du siehst Pausen, während der Heap wächst.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'Das C++ nutzt große lokale Arrays oder tiefe Rekursion. Ein Überlauf bleibt in einem Release-Build stumm: Spätere, unbeteiligte Aufrufe schlagen mit `unreachable` oder `memory access out of bounds` fehl. Füge `-sSTACK_OVERFLOW_CHECK=2` hinzu, um die Funktion zu finden.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Ein `mt`-Build skaliert messbar über zwei Threads hinaus. Der strikte Modus 1 warnt und vergrößert den Pool, statt abzubrechen.',
    'A run fails with `Cannot enlarge function table`.': 'Ein Lauf schlägt mit `Cannot enlarge function table` fehl.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Ein wasm32-Heap kann 4 GB nicht überschreiten. Für mehr baue `wasm64`: `crossbind build -a wasm64` (ein einfacher Build überspringt es) oder `target: { arch: 'wasm64' }` mit einem Bundler-Plugin. Jedes Flag, das crossbind setzt, steht in [Überschreibungspunkte](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Was du lassen solltest',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` oder `-Oz` für eine kleinere Datei: Ein `-O`-Flag in `emccFlags` kommt nach dem Standard `-O3` und ersetzt ihn, Geschwindigkeit gegen Größe. Miss beide an deiner eigenen Binärdatei, bevor du eines behältst: Bei der GDAL-Demo verkleinerte `-Oz` das wasm um 1,5\u00a0% und das, was brotli sendet, um 0,1\u00a0%, da die Bibliotheken kompiliert ankommen und das Flag nur das Linken erreicht.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        '`ALLOW_MEMORY_GROWTH` für vorhersehbare Speicherbelegung abschalten: Die erste Belegung über den anfänglichen Heap hinaus schlägt dann mit Speichermangel fehl, statt ihn wachsen zu lassen.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Ein Pool aus 32 pthreads für Parallelität: Jeder pthread ist ein Web Worker mit eigenem Start, eigener Laufzeit und eigenem Stack (nur der Heap wird geteilt), daher vergrößere den Pool nur so weit, wie eine Messung zeigt, dass die Arbeit skaliert.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Flags, die gegen die Standards arbeiten: Der Loader, `m.FS`, OPFS und Datendateien hängen von `MODULARIZE`, `WASMFS` und `FORCE_FILESYSTEM` ab; Seiten mit strikter CSP von `DYNAMIC_EXECUTION=0`; und C++-Fehler in JavaScript von `-fwasm-exceptions` (die Standardbibliothek wirft Ausnahmen, auch wenn dein eigener Code es nicht tut).',
    Apps: 'Apps',
};
