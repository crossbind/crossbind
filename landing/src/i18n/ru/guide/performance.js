// The guide's "Performance and size" page (src/guide/pages/performance.js) in Russian, keyed by its English.
export default {
    'Performance and size': 'Производительность и размер',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Что попадает в бинарник crossbind, значения сборки по умолчанию, флаги, которые безопасно менять, и как измерять скорость.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Каждая сборка линкует только то, до чего доходят ваши импорты, и компилируется с флагами для продакшена. Большинству приложений не нужна ни одна из настроек ниже, а нативный код быстрее только там, где это показывает измерение.',
    'What ends up in the binary': 'Что попадает в бинарник',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Библиотеки линкуются статически, поэтому поставляются только те части, до которых доходят ваши биндинги. Релизные сборки компилируются с `-O3`; dev-серверы отдают отладочные сборки, поэтому измеряйте размер и скорость на сборке для продакшена.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Что достижимо, решают биндинги. Из заголовочного файла зависимости доступно только то, что вы импортируете ([C++](/guide/cpp/#imports)), а код библиотеки, до которого не доходит ни один импорт, остаётся за бортом:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` и голый `import 'x.h'` делают доступным весь заголовочный файл. На демо библиотек этого сайта (2.0.0-beta.63) доступность только импортированных функций уменьшила wasm на 47\u00a0% для GEOS, на 40\u00a0% для OpenSSL, на 11\u00a0% для zlib и на 4\u00a0% для GDAL.",
    'Android ships libraries whole': 'Android поставляет библиотеки целиком',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind собирает библиотеки для Android как разделяемые (`.so`), которые сохраняют всё, что экспортируют: на Android импорт меньшего числа функций уменьшает биндинги, а не библиотеки.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Ещё две вещи увеличивают поставку: объявленные вами [файлы данных](/guide/data-files/) и `export.wholeArchive: true`, который линкует каждый архив целиком (для библиотек, члены которых регистрируют себя из статических инициализаторов).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[Приложение](/guide/apps/) не поставляет браузерный движок. Пример приложения занимает 6,7 MB на Mac с arm64 и 1,8 MB в zip, из них 6 MB\u00a0— Hermes, движок JavaScript, в котором работают биндинги; первый нативный результат оно показывает через 0,34 s после запуска на Mac с процессором серии M. Его исполняемый файл для Windows занимает 4,6 MB на x64, приложение для iOS\u00a0— 4,7 MB, а релизный APK для Android\u00a0— 14,8 MB с обоими ABI, из которых Google Play доставляет один. Отказ от всех расширений по умолчанию, которые есть у простого приложения, сэкономил 0,22 MB из 12,82 MB на macOS и 0,23 MB из 5,20 MB на Linux.',
    'Speed: measure, do not assume': 'Скорость: измеряйте, а не предполагайте',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Нативный код не быстрее JavaScript автоматически. Каждый вызов преобразует свои аргументы и результаты, и для маленькой функции это может стоить больше самой работы. Цена вызова зависит от того, что пересекает границу. Измерено в Node.js на Mac с процессором серии M:',
    Call: 'Вызов',
    wasm: 'wasm',
    'Node-API addon': 'Аддон Node-API',
    'returns a short `std::string`': 'возвращает короткую `std::string`',
    'about 160 ns': 'около 160 нс',
    'about 70 ns': 'около 70 нс',
    'takes a short `std::string`': 'принимает короткую `std::string`',
    'about 155 ns': 'около 155 нс',
    'about 85 ns': 'около 85 нс',
    'takes a `const char*`': 'принимает `const char*`',
    'about 0.33 µs': 'около 0,33 мкс',
    'about 1.2 µs': 'около 1,2 мкс',
    'calls back into JavaScript': 'вызывает JavaScript обратно',
    'about 0.5 µs': 'около 0,5 мкс',
    'about 2.1 µs': 'около 2,1 мкс',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Вычислительные задачи показали разные результаты. Прежде чем переносить работу в нативный код:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Измерьте реальную нагрузку** против JavaScript, который вы иначе поставили бы, на представительных входных данных и на сборке для продакшена.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Держите циклы на нативной стороне.** Один вызов, который выполняет весь конвейер, пересекает границу один раз; вызов на каждый элемент пересекает её каждый раз.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Учитывайте переход в worker.** В браузере `useWorker` включён по умолчанию, поэтому каждый вызов\u00a0— это ещё и сообщение в worker модуля и обратно ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Профилируйте инструментами браузера:** вкладка Performance\u00a0— для времени в JavaScript и wasm, вкладка Memory\u00a0— для кучи, а Lighthouse\u00a0— для загрузки, которая учитывается в метриках загрузки страницы.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Чтобы увидеть, на что уходит время, используйте вкладку Performance в браузере: она разделяет выполнение между JavaScript и wasm, а вкладка Memory показывает, как выделяется память в куче. Lighthouse учитывает загрузку wasm в первых отрисовках страницы.',
    'The defaults': 'Значения по умолчанию',
    'Every wasm build gets these. If the app works, leave them.':
        'Их получает каждая wasm-сборка. Если приложение работает, не трогайте их.',
    'An `-O` flag of your own comes later and replaces it.': 'Ваш собственный флаг `-O` идёт позже и заменяет его.',
    '`-O3` in release builds, none in debug': '`-O3` в релизных сборках, ничего в отладочных',
    'On in every wasm build.': 'Включено в каждой wasm-сборке.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Исключение C++ приходит в JavaScript как `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Начинается с начального размера Emscripten и растёт по требованию.',
    'A fixed size with no guard page.': 'Фиксированный размер без защитной страницы.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB или 1 MB, если линковка включает Rust',
    'At most two pthread workers; asking for more aborts.':
        'Не больше двух worker для pthread; запрос большего числа прерывает выполнение.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, пул из `Math.min(navigator.hardwareConcurrency || 1, 2)` worker, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Увеличьте при `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': 'На них полагаются `m.FS`, OPFS и файлы данных.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` в каждой сборке, `WASMFS` в сборках для браузера и Node.js',
    'The module runs under a strict Content Security Policy.': 'Модуль работает под строгой Content Security Policy.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Это нужно строкам, пересекающим границу, в Firefox и WebKit.',
    'Safe overrides': 'Безопасные переопределения',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Флаги Emscripten указываются в `binary.emccFlags` записи `targetSpecs`. Фильтруйте запись по `platform`, `arch`, `runtime`, `buildType` или `runtimeEnv`, чтобы флаг доходил только до сборок, которым он нужен.',
    'Flags worth changing, and when:': 'Флаги, которые стоит менять, и когда:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'При запуске выделяется много памяти, например для модели или большого набора данных, и вы видите паузы, пока куча растёт.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'C++ использует большие локальные массивы или глубокую рекурсию. В релизной сборке переполнение происходит молча: позже несвязанные вызовы завершаются ошибкой `unreachable` или `memory access out of bounds`. Добавьте `-sSTACK_OVERFLOW_CHECK=2`, чтобы найти функцию.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Сборка `mt` измеримо масштабируется больше чем на два потока. Строгий режим 1 предупреждает и увеличивает пул, а не прерывает выполнение.',
    'A run fails with `Cannot enlarge function table`.': 'Запуск завершается ошибкой `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Куча wasm32 не может превысить 4 GB. Чтобы получить больше, собирайте `wasm64`: `crossbind build -a wasm64` (обычная сборка его пропускает) или `target: { arch: 'wasm64' }` с плагином бандлера. Все флаги, которые задаёт crossbind, перечислены в разделе [Точки переопределения](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Что лучше не трогать',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` или `-Oz` ради меньшего файла: флаг `-O` в `emccFlags` идёт после `-O3` по умолчанию и заменяет его, жертвуя скоростью ради размера. Измерьте оба варианта на своём бинарнике, прежде чем его оставить: на демо GDAL `-Oz` уменьшил wasm на 1,5\u00a0%, а то, что отправляет brotli,\u00a0— на 0,1\u00a0%, поскольку библиотеки приходят уже скомпилированными и флаг влияет только на линковку.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Отключение `ALLOW_MEMORY_GROWTH` ради предсказуемого выделения памяти: тогда первое выделение за пределами начальной кучи завершается нехваткой памяти, вместо того чтобы её увеличить.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Пул из 32 pthread ради параллелизма: каждый pthread\u00a0— это Web Worker со своим запуском, рантаймом и стеком (общая только куча), поэтому увеличивайте пул лишь настолько, насколько измерение показывает масштабирование работы.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Флаги, которые спорят со значениями по умолчанию: загрузчик, `m.FS`, OPFS и файлы данных зависят от `MODULARIZE`, `WASMFS` и `FORCE_FILESYSTEM`; страницы со строгой CSP\u00a0— от `DYNAMIC_EXECUTION=0`; а ошибки C++ в JavaScript\u00a0— от `-fwasm-exceptions` (стандартная библиотека выбрасывает исключения, даже если ваш собственный код этого не делает).',
    Apps: 'Приложения',
};
