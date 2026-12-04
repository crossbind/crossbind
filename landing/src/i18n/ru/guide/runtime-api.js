// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Russian, keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) полностью: откуда он берётся, все параметры, которые он принимает, и модуль, которым он завершается.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` запускает нативную среду выполнения и завершается модулем. Его экспортирует каждый сгенерированный модуль, и одного вызова хватает на все нативные импорты приложения. Его параметры\u00a0— это выбор времени выполнения: `crossbind.config.js` до него не доходит, кроме `env` сборки.',
    'The 30-second model': 'Модель за 30 секунд',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Во время сборки `crossbind build` (или плагин вашего бандлера) компилирует нативный код так, как сказано в `crossbind.config.js`. Во время выполнения приложение один раз вызывает `initNative()`; когда он завершается, все биндинги готовы.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Именованные импорты равны `null`, пока промис не завершится. Модуль, импортированный после запуска среды выполнения, становится доступен, как только загрузится.',
    'Where it comes from': 'Откуда он берётся',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'С плагином бандлера импортируйте его из любого заголовочного файла, файла `.rs`, крейта `cargo:` или заголовочного файла `conan:`, который вы уже импортируете: все они экспортируют одну и ту же функцию. Первый вызов запускает среду выполнения и связывает все импортированные модули. Последующие вызовы завершаются тем же модулем и игнорируют свои параметры.',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Без бандлера импортируйте собранный загрузчик из папки результатов (`paths.output`, здесь `dist`) и вызовите его экспорт по умолчанию. Сборки для Node.js и edge также записывают для каждой среды выполнения ES-модуль, который экспортирует `initNative` и все доступные имена: `node/wasm.mjs`, `node/napi.mjs` и `edge/wasm.mjs`. На обычной странице тег `<script>` с браузерным загрузчиком определяет глобальный `initNative`.',
    Options: 'Параметры',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Wasm-среды (браузер, Node.js и edge) принимают одни и те же параметры с разными значениями по умолчанию. Среда выполнения игнорирует параметр, который ей не нужен.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Браузер: запускает модуль в Web Worker, поэтому каждый вызов возвращает промис ([режим worker](#worker)). Нужен для OPFS.',
    '`true` where `Worker` exists, as in every browser': '`true` там, где есть `Worker`, как в любом браузере',
    'Browser, worker mode: the script the worker starts from.':
        'Браузер, режим worker: скрипт, с которого стартует worker.',
    'the loader script': 'скрипт загрузчика',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Браузер: монтирует Origin Private File System в `/opfs`, только внутри worker. См. [Файлы](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` в сборке `mt` для браузера, `false` в сборке `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Переменные окружения нативного процесса, поверх переменных сборки. `_CROSSBIND_DATA_PATH_` в значении заменяется папкой данных.',
    "the build's `env`": '`env` сборки',
    'Receives each line the C++ writes to stdout.': 'Получает каждую строку, которую C++ пишет в stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` с префиксом `wasm stdout:`',
    'Receives each line written to stderr.': 'Получает каждую строку, записанную в stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` с префиксом `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Выполняется один раз, когда среда выполнения готова, до завершения промиса.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Инстанцирует уже имеющийся у вас модуль вместо загрузки `.wasm`. Он нужен средам edge; `dist/edge/wasm.mjs` передаёт его за вас.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Где загрузчик находит свои файлы `.wasm`, данных и worker: URL, корневой путь или путь относительно страницы.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'base бандлера; `/` на обычной странице; папка загрузчика в Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Имена файлов внутри `path`. Плагин бандлера задаёт их сам и игнорирует ваши.',
    "the build's file names": 'имена файлов сборки',
    'Function options do not cross into a worker': 'Параметры-функции не попадают в worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'С `useWorker: true` параметры `logHandler`, `errorHandler`, `onRuntimeInitialized` и `getWasmFunction` игнорируются: функцию нельзя отправить в worker, поэтому worker пишет логи со стандартными префиксами. Передайте `useWorker: false`, если они вам нужны.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Аддон Node-API (`-e node` на десктопной платформе) принимает три параметра:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Переменные окружения. Значение, переданное здесь, заменяет собственное значение процесса; значение из сборки\u00a0— никогда.',
    'Where the addon is.': 'Где находится аддон.',
    'next to the loader, or in its platform package': 'рядом с загрузчиком или в его платформенном пакете',
    'The data folder. It cannot change once the addon has started.':
        'Папка данных. Её нельзя изменить после запуска аддона.',
    '`data/` next to the loader': '`data/` рядом с загрузчиком',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'В React Native `initNative()` не принимает параметров; действует `env` сборки.',
    'The module': 'Модуль',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Промис завершается модулем: доступные классы, функции, перечисления и константы (те же значения, что получают именованные импорты), а также эти вспомогательные функции:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Возвращает доступный `std::vector` как массив. Во всех средах выполнения.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Возвращает массив как доступный вектор; принимает класс или его имя. Во всех средах выполнения.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Виртуальная файловая система Emscripten, на edge\u00a0— в памяти. Только wasm-сборки: браузер, Node.js и edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Файл как `Uint8Array`; рекурсивный список `[{ path, size }]`. Wasm-сборки для браузера и Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Монтирование OPFS и памяти, а также файлы, выбранные пользователем; см. [Файлы](/guide/filesystem/). Только браузер.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Там, где C++ принимает `std::vector`, обычный массив в режиме worker преобразуется при каждом вызове. В остальных случаях он преобразуется только для функций и конструкторов, поэтому в метод передавайте `toVector(...)`.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Модуль, который делает доступным указатель, также экспортирует функции для указателей (`cstring`, `allocBuffer`, `readBuffer` и остальные); см. [C++](/guide/bindings/#pointers). Каждый модуль заголовочного файла также экспортирует `AllSymbols`\u00a0— сам запущенный модуль; его импорт делает доступными все функции этого заголовочного файла.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Исключение C++, выброшенное вызовом, приходит в JavaScript как `Error`; см. [Исключения](/guide/bindings/#exceptions).',
    'Worker mode': 'Режим worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'В браузере модуль работает в Web Worker, если вы не передали `useWorker: false`. Тогда каждый вызов, каждый `new` и каждое прочитанное значение, включая константы и поля, возвращают промис:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Вызов возвращает',
    'the value': 'значение',
    'a promise of it': 'промис значения',
    '`new X(...)` returns': '`new X(...)` возвращает',
    'the instance': 'экземпляр',
    'a promise: write `await new X(...)`': 'промис: пишите `await new X(...)`',
    'A returned `std::vector`': 'Возвращённый `std::vector`',
    'a vector object': 'объект вектора',
    'a plain array': 'обычный массив',
    'A JavaScript function passed to C++': 'Функция JavaScript, переданная в C++',
    works: 'работает',
    'cannot cross into the worker': 'не может попасть в worker',
    'Function options of `initNative`': 'Параметры-функции `initNative`',
    apply: 'действуют',
    ignored: 'игнорируются',
    'A path under `/opfs`': 'Путь внутри `/opfs`',
    throws: 'выбрасывает ошибку',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'работает, пока включён `fs.opfs` и браузер поддерживает OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Задайте `dts: 'promise'` в `crossbind.config.js`, чтобы сгенерированные типы тоже возвращали промисы.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` останавливает worker, а вызовы, на которые он не ответил, отклоняются с `AbortError`: так страница останавливает вызов, который ещё выполняется. Следующий `initNative()` запускает новый.',
    'Logging and environment': 'Логи и окружение',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'По умолчанию строки stdout идут в `console.debug`, а строки stderr\u00a0— в `console.error`, с префиксами `wasm stdout:` и `wasm stderr:`. Чтобы отправлять их в собственный логгер, держите модуль в потоке страницы:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Значения `env` времени выполнения\u00a0— строки, которые накладываются поверх `env`, объявленного сборкой в `targetSpecs` ([Файлы данных](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` в значении заменяется папкой данных: `/crossbind` в браузере и на edge, `data/` рядом с загрузчиком в Node.js.',
    'Object lifetime': 'Время жизни объектов',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Объект C++ освобождается, когда сборщик мусора забирает его дескриптор, в момент, который вы не контролируете. Это верно в браузере, в Node.js и в React Native 0.88 и новее. `.delete()` освобождает его сразу: вызывайте его, когда объект держит файл, сокет или много памяти, и для объектов, создаваемых в цикле. В React Native до 0.88 `.delete()`\u00a0— единственный способ.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Объект или память, которые библиотека возвращает через сырой указатель, остаются собственностью библиотеки: освобождайте их собственной функцией библиотеки.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'В wasm-сборках для браузера и Node.js `initNative.terminate()` сбрасывает модуль (а в режиме worker останавливает worker), поэтому следующий `initNative()` запускает новый. Аддон Node-API нельзя выгрузить: следующий вызов завершается тем же модулем с нетронутым нативным состоянием.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind записывает объявления для каждого нативного импорта в `.crossbind/types/`, `.crossbind/rust-crates/types/` и `.crossbind/conan/types/`. Установите общую конфигурацию и один раз расширьте её (TypeScript 5.5 или новее):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Из заголовочного файла C++ классы получают типизированные конструкторы, поля и методы; остальные имена имеют тип `any`, а `initNative` возвращает `Promise<unknown>`. В режиме worker задайте `dts: 'promise'`, чтобы каждый сгенерированный тип возврата был `Promise`. Конструкторы остаются типизированными как синхронные, поскольку в TypeScript нет асинхронных конструкторов: всё равно пишите `await new X()`.",
    'Common pitfalls': 'Частые ошибки',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` в `crossbind.config.js` ничего не делает: параметры времени выполнения передаются в `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` в браузере обычно означает `new X()`, промис которого так и не дождались через await.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (или `crossbind: GDALVersionInfo is not bound in the native module` в worker): функции из заголовочного файла зависимости, до которой вы добираетесь только через модуль, тоже нужен именованный импорт; см. [Что даёт заголовочный файл библиотеки](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Монтирование `/opfs/...` из потока страницы выбрасывает ошибку, как и любой путь `/opfs`, пока `fs.opfs` выключен.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` работает на dev-сервере, но ломается в продакшене, если хостинг не отправляет заголовки COOP/COEP; см. [Потоки и worker](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'У сред edge нет Web Workers: ни `useWorker`, ни OPFS, ни `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Полный справочник: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) и [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
