// The reference's "Module" page (src/reference/pages/js/module.js) in Russian, keyed by its English.
export default {
    Module: 'Модуль',
    'The object initNative resolves with: its bound names and its helpers.':
        'Объект, которым завершается initNative: доступные имена и вспомогательные функции.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'То, чем завершается `initNative()`: доступные функции и классы, а также вспомогательные функции для передачи данных и файлов туда и обратно.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'Промис `initNative()` завершается модулем: доступные классы, функции, перечисления и константы\u00a0— те же значения, что получают именованные импорты,\u00a0— а также эти вспомогательные функции. В wasm-сборке это модуль Emscripten.',
    Helpers: 'Вспомогательные функции',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Возвращает доступный `std::vector` как массив. Во всех средах выполнения.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Возвращает массив как доступный вектор; принимает класс или его имя. Во всех средах выполнения.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Виртуальная файловая система Emscripten, например `FS.mkdir` и `FS.writeFile`, на edge\u00a0— в памяти. Только wasm-сборки: браузер, Node.js и edge. В сборке `st` она не достаёт до `/opfs`, а C++ и функции ниже — достают.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Файл как `Uint8Array`. Wasm-сборки для браузера и Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Каждый файл внутри `start` как `[{ path, size }]`. Wasm-сборки для браузера и Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` или `'/memfs'`, как указано в опциях. Только браузер.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Проверяет путь и переносит его в `/memfs`, если OPFS недоступна. Только браузер.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Создаёт новую папку `<start>/<app>/automounted/<random>` вместе с родительскими и возвращает её путь. Только браузер.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Потоково записывает объекты `File`, которые даёт `<input type=file>`, в файловую систему\u00a0— внутрь `parent` или иначе внутрь `getRandomPath()`\u00a0— и завершается путём каждого. Только браузер; см. [Файлы](/guide/files/).',
    Calls: 'Вызовы',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Там, где C++ принимает `std::vector`, обычный массив в режиме worker преобразуется при каждом вызове. В остальных случаях он преобразуется только для функций и конструкторов, поэтому в метод передавайте `toVector(...)`.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Модуль, который делает доступным указатель, также экспортирует функции для указателей (`cstring`, `allocBuffer`, `readBuffer` и остальные); см. [C++](/guide/cpp/#pointers). Каждый модуль заголовочного файла также экспортирует `AllSymbols`\u00a0— сам запущенный модуль; его импорт делает доступными все функции этого заголовочного файла.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Исключение C++, выброшенное вызовом, приходит в JavaScript как `Error`; см. [Исключения](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'В [режиме worker](/reference/js/init-native/#worker) модуль\u00a0— это прокси модуля в worker, как и каждый доступный объект. Каждый вызов возвращает промис, даже если код C++ синхронный, а `toArray` принимает возвращённый вектор так же, как в потоке страницы.',
};
