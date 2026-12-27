// The reference's "Module" page (src/reference/pages/js/module.js) in German, keyed by its English.
export default {
    Module: 'Modul',
    'The object initNative resolves with: its bound names and its helpers.':
        'Das Objekt, mit dem initNative aufgelöst wird: seine in JavaScript verfügbaren Namen und seine Hilfsfunktionen.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Womit `initNative()` aufgelöst wird: die in JavaScript verfügbaren Funktionen und Klassen sowie Hilfsfunktionen, um Daten und Dateien hinein- und herauszubewegen.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'Das Promise von `initNative()` wird zum Modul aufgelöst: die in JavaScript verfügbaren Klassen, Funktionen, Enums und Konstanten, dieselben Werte, die die benannten Importe erhalten, mit diesen Hilfsfunktionen. In einem Wasm-Build ist es das Emscripten-Modul.',
    Helpers: 'Hilfsfunktionen',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Gibt einen verfügbaren `std::vector` als Array zurück. Jede Laufzeitumgebung.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Gibt ein Array als verfügbaren Vektor zurück; nimmt die Klasse oder ihren Namen an. Jede Laufzeitumgebung.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Das virtuelle Dateisystem von Emscripten, etwa `FS.mkdir` und `FS.writeFile`, in Edge-Laufzeitumgebungen im Arbeitsspeicher. Nur Wasm-Builds: Browser, Node.js und Edge. In einem `st`-Build erreicht es `/opfs` nicht, C++ und die Hilfsfunktionen unten schon.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Eine Datei als `Uint8Array`. Wasm-Builds für Browser und Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Jede Datei unter `start`, als `[{ path, size }]`. Wasm-Builds für Browser und Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` oder `'/memfs'`, je nach Optionen. Nur Browser.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Prüft einen Pfad und verschiebt ihn nach `/memfs`, wo OPFS nicht verfügbar ist. Nur Browser.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Legt einen neuen Ordner an, `<start>/<app>/automounted/<random>`, mit seinen übergeordneten Ordnern, und gibt seinen Pfad zurück. Nur Browser.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Streamt `File`-Objekte, wie ein `<input type=file>` sie liefert, in das Dateisystem, unter `parent` oder sonst unter einem `getRandomPath()`, und wird mit dem Pfad jedes einzelnen aufgelöst. Nur Browser; siehe [Dateien](/guide/files/).',
    Calls: 'Aufrufe',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Wo C++ einen `std::vector` annimmt, wird ein einfaches Array im Worker-Modus bei jedem Aufruf konvertiert. Sonst wird es nur für Funktionen und Konstruktoren konvertiert, daher übergib einer Methode `toVector(...)`.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Ein Modul, das einen Zeiger verfügbar macht, exportiert auch die Hilfsfunktionen für Zeiger (`cstring`, `allocBuffer`, `readBuffer` und den Rest); siehe [C++](/guide/cpp/#pointers). Jedes Modul einer Header-Datei exportiert außerdem `AllSymbols`, das gestartete Modul selbst; sein Import macht jede Funktion dieser Header-Datei verfügbar.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Eine C++-Ausnahme, die ein Aufruf wirft, erreicht JavaScript als `Error`; siehe [Ausnahmen](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'Im [Worker-Modus](/reference/js/init-native/#worker) ist das Modul ein Proxy des Moduls im Worker, ebenso jedes in JavaScript verfügbare Objekt. Jeder Aufruf gibt ein Promise zurück, auch wo das C++ synchron ist, und `toArray` nimmt einen zurückgegebenen Vektor wie im Thread der Seite an.',
};
