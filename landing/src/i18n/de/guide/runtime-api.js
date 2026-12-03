// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in German, keyed by its English.
export default {
    'Runtime API': 'Runtime-API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) vollständig: woher es kommt, jede Option, die es annimmt, und das Modul, zu dem es aufgelöst wird.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` startet die native Laufzeit und wird zum Modul aufgelöst. Jedes generierte Modul exportiert es, und ein Aufruf bedient jeden nativen Import der App. Seine Optionen sind Entscheidungen zur Laufzeit: `crossbind.config.js` erreicht es nicht, abgesehen vom `env` des Builds.',
    'The 30-second model': 'Das Modell in 30 Sekunden',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Beim Build kompiliert `crossbind build` (oder dein Bundler-Plugin) den nativen Code so, wie es `crossbind.config.js` vorgibt. Zur Laufzeit ruft deine App `initNative()` einmal auf; sobald es aufgelöst ist, ist jedes Binding bereit.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Benannte Importe sind `null`, bis das Promise aufgelöst ist. Ein Modul, das nach dem Start der Laufzeit importiert wird, ist verfügbar, sobald es geladen ist.',
    'Where it comes from': 'Woher es kommt',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Mit einem Bundler-Plugin importierst du es aus einer beliebigen Header-Datei, `.rs`-Datei, einem `cargo:`-Crate oder einer `conan:`-Header-Datei, die du bereits importierst: Alle exportieren dieselbe Funktion. Der erste Aufruf startet die Laufzeit und macht jedes importierte Modul verfügbar. Spätere Aufrufe werden zum selben Modul aufgelöst und ignorieren ihre Optionen.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Ohne Bundler importierst du den gebauten Loader aus dem Ausgabeordner (`paths.output`, hier `dist`) und rufst seinen Standardexport auf. Builds für Node.js und Edge-Laufzeitumgebungen schreiben außerdem je Laufzeit ein ES-Modul, das `initNative` und jeden verfügbaren Namen exportiert: `node/wasm.mjs`, `node/napi.mjs` und `edge/wasm.mjs`. Auf einer einfachen Seite definiert ein `<script>`-Tag mit dem Browser-Loader ein globales `initNative`.',
    Options: 'Optionen',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Die wasm-Laufzeitumgebungen (Browser, Node.js und Edge) nehmen dieselben Optionen mit unterschiedlichen Standardwerten an. Eine Laufzeitumgebung ignoriert eine Option, mit der sie nichts anfangen kann.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Browser: führt das Modul in einem Web Worker aus, daher gibt jeder Aufruf ein Promise zurück ([Worker-Modus](#worker)). OPFS braucht es.',
    '`true` where `Worker` exists, as in every browser': '`true`, wo `Worker` existiert, wie in jedem Browser',
    'Browser, worker mode: the script the worker starts from.':
        'Browser, Worker-Modus: das Skript, mit dem der Worker startet.',
    'the loader script': 'das Loader-Skript',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Browser: bindet das Origin Private File System unter `/opfs` ein, nur im Worker. Siehe [Dateien](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` in einem `mt`-Browser-Build, `false` in einem `st`-Build',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Umgebungsvariablen des nativen Prozesses, über die des Builds gelegt. `_CROSSBIND_DATA_PATH_` in einem Wert wird zum Datenordner.',
    "the build's `env`": 'das `env` des Builds',
    'Receives each line the C++ writes to stdout.': 'Empfängt jede Zeile, die das C++ nach stdout schreibt.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` mit dem Präfix `wasm stdout:`',
    'Receives each line written to stderr.': 'Empfängt jede Zeile, die nach stderr geschrieben wird.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` mit dem Präfix `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Läuft, sobald die Laufzeit bereit ist, bevor das Promise aufgelöst wird.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Instanziiert ein Modul, das du bereits hast, statt die `.wasm`-Datei abzurufen. Edge-Laufzeitumgebungen brauchen es; `dist/edge/wasm.mjs` übergibt es für dich.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Wo der Loader seine `.wasm`-, Daten- und Worker-Dateien findet: eine URL, ein Pfad ab dem Stamm oder ein Pfad relativ zur Seite.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'die Basis des Bundlers; `/` auf einer einfachen Seite; der Ordner des Loaders in Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Dateinamen unter `path`. Ein Bundler-Plugin setzt sie selbst und ignoriert deine.',
    "the build's file names": 'die Dateinamen des Builds',
    'Function options do not cross into a worker': 'Funktionsoptionen gelangen nicht in einen Worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Mit `useWorker: true` werden `logHandler`, `errorHandler`, `onRuntimeInitialized` und `getWasmFunction` ignoriert: Eine Funktion lässt sich nicht an einen Worker senden, daher protokolliert der Worker mit den Standardpräfixen. Übergib `useWorker: false`, wenn du sie brauchst.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Ein Node-API-Add-on (`-e node` auf einer Desktop-Plattform) nimmt drei Optionen an:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Umgebungsvariablen. Ein hier übergebener Wert ersetzt den eigenen des Prozesses; ein Wert aus dem Build tut das nie.',
    'Where the addon is.': 'Wo das Add-on liegt.',
    'next to the loader, or in its platform package': 'neben dem Loader oder in seinem Plattformpaket',
    'The data folder. It cannot change once the addon has started.':
        'Der Datenordner. Er kann sich nicht mehr ändern, sobald das Add-on gestartet ist.',
    '`data/` next to the loader': '`data/` neben dem Loader',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'In React Native nimmt `initNative()` keine Optionen an; es gilt das `env` des Builds.',
    'The module': 'Das Modul',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Das Promise wird zum Modul aufgelöst: die verfügbaren Klassen, Funktionen, Enums und Konstanten (dieselben Werte, die die benannten Importe bekommen) sowie diese Hilfsfunktionen:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Gibt einen verfügbaren `std::vector` als Array zurück. Jede Laufzeitumgebung.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Gibt ein Array als verfügbaren Vektor zurück; nimmt die Klasse oder ihren Namen an. Jede Laufzeitumgebung.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Das virtuelle Dateisystem von Emscripten, in Edge-Laufzeitumgebungen im Arbeitsspeicher. Nur wasm-Builds: Browser, Node.js und Edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Eine Datei als `Uint8Array`; eine rekursive Auflistung als `[{ path, size }]`. wasm-Builds für Browser und Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Einbindungen von OPFS und im Arbeitsspeicher sowie Dateien, die jemand ausgewählt hat; siehe [Dateien](/guide/filesystem/). Nur Browser.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Wo C++ einen `std::vector` annimmt, wird ein einfaches Array im Worker-Modus bei jedem Aufruf konvertiert. Sonst wird es nur für Funktionen und Konstruktoren konvertiert, daher übergib einer Methode `toVector(...)`.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Ein Modul, das einen Zeiger verfügbar macht, exportiert auch die Hilfsfunktionen für Zeiger (`cstring`, `allocBuffer`, `readBuffer` und den Rest); siehe [C++](/guide/bindings/#pointers). Jedes Modul einer Header-Datei exportiert außerdem `AllSymbols`, das gestartete Modul selbst; sein Import macht jede Funktion dieser Header-Datei verfügbar.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Eine C++-Ausnahme, die ein Aufruf wirft, erreicht JavaScript als `Error`; siehe [Ausnahmen](/guide/bindings/#exceptions).',
    'Worker mode': 'Worker-Modus',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'Im Browser läuft das Modul in einem Web Worker, sofern du nicht `useWorker: false` übergibst. Jeder Aufruf, jedes `new` und jeder Wert, den du liest, Konstanten und Felder eingeschlossen, gibt dann ein Promise zurück:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Ein Aufruf liefert',
    'the value': 'den Wert',
    'a promise of it': 'ein Promise darauf',
    '`new X(...)` returns': '`new X(...)` liefert',
    'the instance': 'die Instanz',
    'a promise: write `await new X(...)`': 'ein Promise: schreibe `await new X(...)`',
    'A returned `std::vector`': 'Ein zurückgegebener `std::vector`',
    'a vector object': 'ein Vektorobjekt',
    'a plain array': 'ein einfaches Array',
    'A JavaScript function passed to C++': 'Eine an C++ übergebene JavaScript-Funktion',
    works: 'funktioniert',
    'cannot cross into the worker': 'gelangt nicht in den Worker',
    'Function options of `initNative`': 'Funktionsoptionen von `initNative`',
    apply: 'gelten',
    ignored: 'werden ignoriert',
    'A path under `/opfs`': 'Ein Pfad unter `/opfs`',
    throws: 'wirft einen Fehler',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'funktioniert, solange `fs.opfs` eingeschaltet ist und der Browser OPFS unterstützt',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Setze `dts: 'promise'` in `crossbind.config.js`, damit auch die generierten Typen Promises zurückgeben.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` stoppt den Worker, und die Aufrufe, die er noch nicht beantwortet hat, werden mit einem `AbortError` abgelehnt: So stoppt eine Seite einen Aufruf, der noch läuft. Das nächste `initNative()` startet einen neuen.',
    'Logging and environment': 'Protokollierung und Umgebung',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Standardmäßig gehen Zeilen aus stdout an `console.debug` und Zeilen aus stderr an `console.error`, mit den Präfixen `wasm stdout:` und `wasm stderr:`. Um sie an deinen eigenen Logger zu senden, behalte das Modul im Thread der Seite:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Werte von `env` zur Laufzeit sind Strings, die über das `env` gelegt werden, das der Build in `targetSpecs` deklariert ([Datendateien](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in einem Wert wird zum Datenordner: `/crossbind` im Browser und in Edge-Laufzeitumgebungen, `data/` neben dem Loader in Node.js.',
    'Object lifetime': 'Lebensdauer von Objekten',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Ein C++-Objekt wird freigegeben, wenn der Garbage Collector sein Handle einsammelt, zu einem Zeitpunkt, den du nicht steuerst. Das gilt im Browser, in Node.js und in React Native ab 0.88. `.delete()` gibt es sofort frei: Rufe es auf, wenn ein Objekt eine Datei, einen Socket oder viel Speicher hält, und bei Objekten, die in einer Schleife entstehen. In React Native vor 0.88 ist `.delete()` der einzige Weg.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Ein Objekt oder Speicher, den eine Bibliothek über einen rohen Zeiger zurückgibt, gehört weiter der Bibliothek: Gib ihn mit der eigenen Funktion der Bibliothek frei.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'In wasm-Builds für Browser und Node.js verwirft `initNative.terminate()` das Modul (und stoppt im Worker-Modus den Worker), sodass das nächste `initNative()` ein neues startet. Ein Node-API-Add-on lässt sich nicht entladen: Der nächste Aufruf wird zum selben Modul aufgelöst, mit unverändertem nativem Zustand.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind schreibt Deklarationen für jeden nativen Import unter `.crossbind/types/`, `.crossbind/rust-crates/types/` und `.crossbind/conan/types/`. Installiere die gemeinsame Konfiguration und erweitere sie einmal (TypeScript 5.5 oder neuer):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Aus einer C++-Header-Datei bekommen Klassen typisierte Konstruktoren, Felder und Methoden; andere Namen sind `any`, und `initNative` gibt `Promise<unknown>` zurück. Setze im Worker-Modus `dts: 'promise'`, damit jeder generierte Rückgabetyp ein `Promise` ist. Konstruktoren bleiben synchron typisiert, da TypeScript keinen asynchronen Konstruktor kennt: Schreibe trotzdem `await new X()`.",
    'Common pitfalls': 'Häufige Stolperfallen',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` in `crossbind.config.js` bewirkt nichts: Laufzeitoptionen gehören an `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` im Browser bedeutet meist ein `new X()`, auf dessen Promise nie gewartet wurde.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (oder `crossbind: GDALVersionInfo is not bound in the native module` in einem Worker): Eine Funktion aus der Header-Datei einer Abhängigkeit, die du nur über das Modul erreichst, braucht ebenfalls einen benannten Import; siehe [Was die Header-Datei einer Bibliothek verfügbar macht](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Das Einbinden von `/opfs/...` im Thread der Seite wirft einen Fehler, ebenso jeder `/opfs`-Pfad, solange `fs.opfs` ausgeschaltet ist.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` funktioniert im Entwicklungsserver, schlägt aber in der Produktion fehl, wenn der Server die COOP/COEP-Header nicht sendet; siehe [Threads und Worker](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Edge-Laufzeitumgebungen haben keine Web Worker: kein `useWorker`, kein OPFS und kein `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Vollständige Referenz: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) und [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
