// The reference's "Module" page (src/reference/pages/js/module.js) in Spanish, keyed by its English.
export default {
    Module: 'Module',
    'The object initNative resolves with: its bound names and its helpers.':
        'El objeto con el que se resuelve initNative: sus nombres expuestos y sus funciones auxiliares.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'Aquello con lo que se resuelve `initNative()`: las funciones y clases expuestas, y funciones auxiliares para meter y sacar datos y archivos.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'La promesa de `initNative()` se resuelve con el módulo: las clases, funciones, enums y constantes expuestas, los mismos valores que reciben las importaciones con nombre, con estas funciones auxiliares. En una compilación wasm, es el módulo de Emscripten.',
    Helpers: 'Funciones auxiliares',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Devuelve un `std::vector` expuesto como array. En todos los entornos.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Devuelve un array como vector expuesto; admite la clase o su nombre. En todos los entornos.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'El sistema de archivos virtual de Emscripten, como `FS.mkdir` y `FS.writeFile`, en memoria en el edge. Solo compilaciones wasm: navegador, Node.js y edge. En una compilación `st` no llega a `/opfs`; el C++ y las funciones auxiliares de abajo, sí.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Un archivo como `Uint8Array`. Compilaciones wasm de navegador y Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Todos los archivos dentro de `start`, como `[{ path, size }]`. Compilaciones wasm de navegador y Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` o `'/memfs'`, según indiquen las opciones. Solo navegador.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Comprueba una ruta, y la pasa a `/memfs` donde OPFS no está disponible. Solo navegador.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Crea una carpeta nueva, `<start>/<app>/automounted/<random>`, con sus carpetas superiores, y devuelve su ruta. Solo navegador.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Transmite objetos `File`, tal como los da un `<input type=file>`, al sistema de archivos, dentro de `parent` o, si no, de un `getRandomPath()`, y se resuelve con la ruta de cada uno. Solo navegador; consulta [Archivos](/guide/files/).',
    Calls: 'Llamadas',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Donde C++ recibe un `std::vector`, un array simple se convierte en cada llamada en modo worker. En los demás casos solo se convierte para funciones y constructores, así que pasa `toVector(...)` a un método.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Un módulo que expone un puntero también exporta las funciones auxiliares de punteros (`cstring`, `allocBuffer`, `readBuffer` y las demás); consulta [C++](/guide/cpp/#pointers). Cada módulo de archivo de encabezado también exporta `AllSymbols`, el propio módulo iniciado; importarlo expone todas las funciones de ese archivo de encabezado.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Una excepción de C++ lanzada por una llamada llega a JavaScript como un `Error`; consulta [Excepciones](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'En el [modo worker](/reference/js/init-native/#worker), el módulo es un proxy del que está en el worker, y también lo es cada objeto expuesto. Cada llamada devuelve una promesa, incluso cuando el C++ es síncrono, y `toArray` acepta un vector devuelto como en el hilo de la página.',
};
