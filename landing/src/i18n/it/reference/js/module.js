// The reference's "Module" page (src/reference/pages/js/module.js) in Italian, keyed by its English.
export default {
    Module: 'Modulo',
    'The object initNative resolves with: its bound names and its helpers.':
        'L’oggetto con cui si risolve initNative: i suoi nomi esposti e le sue funzioni di supporto.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Ciò con cui si risolve `initNative()`: le funzioni e le classi esposte, e funzioni di supporto per spostare dati e file in entrata e in uscita.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'La Promise di `initNative()` si risolve con il modulo: le classi, le funzioni, gli enum e le costanti esposti, gli stessi valori che ricevono gli import con nome, con queste funzioni di supporto. In una build wasm è il modulo di Emscripten.',
    Helpers: 'Funzioni di supporto',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Restituisce come array uno `std::vector` esposto. In ogni runtime.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Restituisce un array come vettore esposto; accetta la classe o il suo nome. In ogni runtime.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Il file system virtuale di Emscripten, come `FS.mkdir` e `FS.writeFile`, in memoria sull’edge. Solo build wasm: browser, Node.js ed edge. In una build `st` non raggiunge `/opfs`; il C++ e le funzioni di supporto qui sotto sì.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Un file come `Uint8Array`. Build wasm per browser e Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Ogni file sotto `start`, come `[{ path, size }]`. Build wasm per browser e Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` o `'/memfs'`, come indicano le opzioni. Solo browser.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Controlla un percorso, e lo sposta in `/memfs` dove OPFS non è disponibile. Solo browser.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Crea una nuova cartella, `<start>/<app>/automounted/<random>`, con le cartelle superiori, e ne restituisce il percorso. Solo browser.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Trasferisce in streaming oggetti `File`, come li fornisce un `<input type=file>`, nel file system, sotto `parent` o altrimenti un `getRandomPath()`, e si risolve con il percorso di ciascuno. Solo browser; vedi [File](/guide/files/).',
    Calls: 'Chiamate',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Dove il C++ accetta uno `std::vector`, un semplice array viene convertito a ogni chiamata in modalità worker. Altrove viene convertito solo per funzioni e costruttori, quindi passa `toVector(...)` a un metodo.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Un modulo che espone un puntatore esporta anche le funzioni di supporto per i puntatori (`cstring`, `allocBuffer`, `readBuffer` e le altre); vedi [C++](/guide/cpp/#pointers). Ogni modulo di file di intestazione esporta anche `AllSymbols`, il modulo avviato stesso; importarlo espone ogni funzione di quel file di intestazione.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Un’eccezione C++ lanciata da una chiamata raggiunge JavaScript come `Error`; vedi [Eccezioni](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'In [modalità worker](/reference/js/init-native/#worker) il modulo è un proxy di quello nel worker, e lo è anche ogni oggetto esposto. Ogni chiamata restituisce una Promise, anche dove il C++ è sincrono, e `toArray` accetta un vettore restituito come sul thread della pagina.',
};
