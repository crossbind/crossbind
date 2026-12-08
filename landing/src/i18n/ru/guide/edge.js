// The guide's "Edge" page (src/guide/pages/edge.js) in Russian, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Запускайте C++ в Cloudflare Workers или как HTTP-компонент WASI под wasmtime serve, Spin или wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'До edge доходят две сборки. `-e edge` создаёт однопоточный модуль WebAssembly и загрузчик для Cloudflare Worker. `-e http` создаёт HTTP-компонент WASI\u00a0— обработчик запросов на C++ без JavaScript\u00a0— для `wasmtime serve`, Spin и wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers выполняют JavaScript в изолятах V8, без Web Workers и без `SharedArrayBuffer`, и плагина бандлера там нет: Worker сам импортирует результат сборки. Установите CLI и задайте имя проекта, которое даёт имена файлам результата:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Без бандлера сборка делает доступными все файлы `.h` в `src/native`, поэтому до библиотеки добираются через ваш собственный заголовочный файл. Соберите; загрузчик и его wasm окажутся в `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native`\u00a0— это класс в `src/native/native.h`. Workers не умеют компилировать WebAssembly из байтов, поэтому Worker импортирует `.wasm` как модуль, а `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) передаёт его загрузчику. `initNative()` запускается один раз на изолят.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Запускайте его в обработчике, а не через `await` на верхнем уровне: Workers запрещают случайные числа в глобальной области, а стандартная библиотека Rust запрашивает их при старте модуля. Сборка также записывает `dist/edge/wasm.mjs`, который выполняет оба импорта и экспортирует `initNative` и все доступные имена; пакет публикует его как точку входа для edge ([Публикация пакетов](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler упаковывает импорт `.wasm` без дополнительных правил:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Чтобы начать с работающего Worker, `{create} -- {worker} Cloud "Cloudflare Worker"` создаст его.',
    Limits: 'Ограничения',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Только однопоточно.** `-r mt` и `useWorker` требуют Web Workers, которых у изолята нет.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**Файлы живут в памяти.** `m.FS` хранит их только пока жив изолят, и OPFS нет. Храните долговременные данные в хранилище вроде R2 или KV и передавайте их из JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Нет констант из заголовочных файлов.** Значения `#define` и `const` доступны только для имён, которые импортирует приложение, а Worker не импортирует заголовочных файлов.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Ограничения платформы.** Бесплатный Worker получает 10 ms процессорного времени на запрос, а каждый тариф ограничивает размер Worker; сверьте с этим свой `.wasm`.',
    'WASI HTTP components': 'HTTP-компоненты WASI',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` линкует ваш C++ в компонент, который экспортирует `wasi:http/handler@0.3.0` (мир `wasi:http/service`). Здесь нет ни `main()`, ни JavaScript: `src/native` определяет единственную функцию, которую объявляет `<crossbind/http.h>`, а хост вызывает её для каждого запроса.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 обслуживает тот же файл по манифесту командой `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` в wasmCloud принимает его как `build.component_path` в `.wash/config.yaml`. Сборка компилируется как [команда WASI](/guide/executables/#wasi), а библиотеки линкуются из своих пакетов `-wasi`.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` несёт `method`, `authority`, `path` и `query` так, как их отправил клиент, `headers` с именами в нижнем регистре и `body`, прочитанное целиком до запуска `handle`. `Response`\u00a0— это `status` (200, если не задан), `headers` и `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Исключение из `handle` отвечает кодом 500 и пишет в stderr `crossbind: <method> <path> threw: <what>`.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Хост может переиспользовать один экземпляр для многих запросов, поэтому статическое состояние переживает запрос. Вызовы `handle` никогда не пересекаются, но один может выполняться, пока ещё записывается тело предыдущего ответа.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Каждый запрос выполняется на собственном стеке в 1 MiB; `-Wl,-z,stack-size=<bytes>` в `binary.wasiFlags` его меняет.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Пока нет: исходящих запросов (`wasi:http/client`), потоковых тел запросов и ответов, трейлеров, потоков, Rust, а также файлов данных и окружения таких зависимостей, как PROJ, GDAL и OpenSSL, которые ни один хост не передаёт компоненту. Компонент также импортирует интерфейсы окружения, выхода и терминала `wasi:cli`, поэтому хост, который предлагает только импорты `wasi:http/service`, его отклоняет.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker)\u00a0— готовый Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) собирает компонент и тестирует его под `wasmtime serve` и Spin.',
};
