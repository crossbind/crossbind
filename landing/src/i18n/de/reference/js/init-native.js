// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in German, keyed by its English.
export default {
    'initNative()': 'initNative()',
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
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Ohne Bundler importierst du den gebauten Loader aus dem Ausgabeordner (`outDir`, hier `dist`) und rufst seinen Standardexport auf. Builds für Node.js und Edge-Laufzeitumgebungen schreiben außerdem je Laufzeit ein ES-Modul, das `initNative` und jeden verfügbaren Namen exportiert: `node/wasm.mjs`, `node/napi.mjs` und `edge/wasm.mjs`. Auf einer einfachen Seite definiert ein `<script>`-Tag mit dem Browser-Loader ein globales `initNative`.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Ein Paket veröffentlicht sie unter eigenen Pfaden und ein Standalone-Paket als seine Wurzel:',
    Options: 'Optionen',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Die wasm-Laufzeitumgebungen (Browser, Node.js und Edge) nehmen dieselben Optionen mit unterschiedlichen Standardwerten an. Eine Laufzeitumgebung ignoriert eine Option, mit der sie nichts anfangen kann.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Browser: führt das Modul in einem Web Worker aus, daher gibt jeder Aufruf ein Promise zurück ([Worker-Modus](#worker)). OPFS braucht es.',
    '`true` where `Worker` exists, as in every browser': '`true`, wo `Worker` existiert, wie in jedem Browser',
    'Browser, worker mode: the script the worker starts from.':
        'Browser, Worker-Modus: das Skript, mit dem der Worker startet.',
    'the loader script': 'das Loader-Skript',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'Browser: bindet das Origin Private File System unter `/opfs` ein, nur innerhalb des Workers. Siehe [Dateien](/guide/files/). Es funktioniert ab Chrome 86, Firefox 111 und Safari 15.2. Ein `st`-Build braucht dafür [`-sJSPI`](/reference/bindings/cpp/#jspi).',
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
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'Dateinamen unter `path`. Ein Bundler-Plugin setzt sie selbst und ignoriert deine. Eine vollständige Adresse, `https:` oder `blob:`, oder ein Wurzelpfad wird unverändert verwendet, sodass eine Datei von einem anderen Host oder aus `URL.createObjectURL()` kommen kann.',
    "the build's file names": 'die Dateinamen des Builds',
    'Function options do not cross into a worker': 'Funktionsoptionen gelangen nicht in einen Worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Mit `useWorker: true` werden `logHandler`, `errorHandler`, `onRuntimeInitialized` und `getWasmFunction` ignoriert: Eine Funktion lässt sich nicht an einen Worker senden, daher protokolliert der Worker mit den Standardpräfixen. Übergib `useWorker: false`, wenn du sie brauchst.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Ein Node-API-Add-on (`-o node-addon` auf einer Desktop-Plattform) nimmt drei Optionen an:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Umgebungsvariablen. Ein hier übergebener Wert ersetzt den eigenen des Prozesses; ein Wert aus dem Build tut das nie.',
    'Where the addon is.': 'Wo das Add-on liegt.',
    'next to the loader, or in its platform package': 'neben dem Loader oder in seinem Plattformpaket',
    'The data folder. It cannot change once the addon has started.':
        'Der Datenordner. Er kann sich nicht mehr ändern, sobald das Add-on gestartet ist.',
    '`data/` next to the loader': '`data/` neben dem Loader',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'Es hat keine Emscripten-Laufzeit: keinen Worker, kein virtuelles Dateisystem und keine Umleitung von Logs. Sein Modul enthält die in JavaScript verfügbaren Klassen und Funktionen, mit `toArray` und `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'In React Native nimmt `initNative()` keine Optionen an; es gilt das `env` des Builds.',
    'The module': 'Das Modul',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'Das Promise wird zum Modul aufgelöst: die in JavaScript verfügbaren Klassen, Funktionen, Enums und Konstanten, dieselben Werte, die die benannten Importe erhalten, mit den Hilfsfunktionen aus [Modul](/reference/js/module/).',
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
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Setze `dts: 'promise'` in `crossbind.config.js`, damit auch die generierten Typen Promises zurückgeben. Mit [`-sJSPI`](/reference/bindings/cpp/#jspi) gibt jeder Aufruf auch ohne Worker ein Promise zurück, und die Typen sagen das von selbst.",
    'Stopping the module': 'Das Modul stoppen',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'In wasm-Builds für Browser und Node.js verwirft `initNative.terminate()` das Modul (und stoppt im Worker-Modus den Worker), sodass das nächste `initNative()` ein neues startet. Ein Node-API-Add-on lässt sich nicht entladen: Der nächste Aufruf wird zum selben Modul aufgelöst, mit unverändertem nativem Zustand.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'Im Worker-Modus stoppt es den Worker. Jeder Aufruf, den der Worker nicht beantwortet hat, wird mit einem `AbortError` abgelehnt, ebenso ein `initNative()`, das noch startet; ein späterer Aufruf am alten Modul oder an einem Objekt, das es herausgegeben hat, wird auf dieselbe Weise abgelehnt. So stoppt eine Seite einen Aufruf, der noch läuft. Nichts vom alten Worker wird übernommen: Öffne die Daten erneut.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'Der Browser entscheidet, wann der Code des Workers stoppt. Chromium lässt den Aufruf, in dem sich der Worker befindet, noch etwa zwei Sekunden weiterlaufen, sodass ein kürzerer Job trotzdem fertig wird und seine Ausgabe schreibt, obwohl sein Aufruf abgelehnt wurde. Was der gestoppte Aufruf geschrieben hat, bleibt im Dateisystem, eine halb geschriebene Ausgabe eingeschlossen: Entferne sie, bevor der Job erneut läuft.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Ohne Worker gibt es nichts zu stoppen: Ein Aufruf belegt den Thread, in dem er gemacht wurde, bis er zurückkehrt, im Thread der Seite wie in einem Node-API-Add-on.',
    'Logging and environment': 'Protokollierung und Umgebung',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Standardmäßig gehen Zeilen aus stdout an `console.debug` und Zeilen aus stderr an `console.error`, mit den Präfixen `wasm stdout:` und `wasm stderr:`. Um sie an deinen eigenen Logger zu senden, behalte das Modul im Thread der Seite:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Werte von `env` zur Laufzeit sind Strings, die über das `env` gelegt werden, das der Build in `data` deklariert ([Datendateien](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in einem Wert wird zum Datenordner: `/crossbind` im Browser und in Edge-Laufzeitumgebungen, `data/` neben dem Loader in Node.js.',
    'Object lifetime': 'Lebensdauer von Objekten',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Wann die Objekte, die ein Modul herausgibt, freigegeben werden und wann du `.delete()` aufrufst: siehe [Lebensdauer von Objekten](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'crossbind schreibt eine `.d.ts` für jeden nativen Import: siehe [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Häufige Stolperfallen',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` in `crossbind.config.js` bewirkt nichts: Laufzeitoptionen gehören an `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` im Browser bedeutet meist ein `new X()`, auf dessen Promise nie gewartet wurde.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        '`m.GDALVersionInfo is not a function` (oder `crossbind: GDALVersionInfo is not bound in the native module` in einem Worker): Eine Funktion aus der Header-Datei einer Abhängigkeit, die du nur über das Modul erreichst, braucht ebenfalls einen benannten Import; siehe [Was die Header-Datei einer Bibliothek verfügbar macht](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Das Einbinden von `/opfs/...` im Thread der Seite wirft einen Fehler, ebenso jeder `/opfs`-Pfad, solange `fs.opfs` ausgeschaltet ist.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` funktioniert im Entwicklungsserver, schlägt aber in der Produktion fehl, wenn der Server die COOP/COEP-Header nicht sendet; siehe [Threads und Worker](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Edge-Laufzeitumgebungen haben keine Web Worker: kein `useWorker`, kein OPFS und kein `mt`.',
};
