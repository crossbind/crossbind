// The guide's "Edge" page (src/guide/pages/edge.js) in Polish, keyed by its English.
export default {
    Edge: 'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'Uruchamiaj kod C++ na platformie Cloudflare Workers albo jako komponent WASI HTTP na hoście wasmtime serve, Spin lub wasmCloud.',
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'Na brzeg sieci prowadzą dwa rodzaje budowania. `-e edge` tworzy jednowątkowy moduł WebAssembly i moduł ładujący dla Workera Cloudflare. `-e http` tworzy komponent WASI HTTP, czyli procedurę obsługi żądań w C++ bez kodu JavaScript, dla hostów `wasmtime serve`, Spin i wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Platforma Cloudflare Workers uruchamia kod JavaScript w izolowanych instancjach V8 (isolate), bez Web Workerów i bez `SharedArrayBuffer`, i nie ma dla niej wtyczki bundlera: Worker sam importuje wynik budowania. Zainstaluj CLI i nadaj projektowi nazwę, od której pochodzą nazwy plików wynikowych:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'Bez bundlera budowanie udostępnia każdy plik `.h` w `src/native`, więc do biblioteki sięga się przez własny plik nagłówkowy. Zbuduj projekt; moduł ładujący i jego wasm trafiają do `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` to klasa w `src/native/native.h`. Workery nie mogą kompilować WebAssembly z bajtów, więc Worker importuje plik `.wasm` jako moduł, a `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) przekazuje go modułowi ładującemu. `initNative()` startuje raz na izolowaną instancję.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        'Uruchamiaj ją w procedurze obsługi, a nie przez `await` na najwyższym poziomie: Workery zabraniają liczb losowych w zakresie globalnym, a biblioteka standardowa języka Rust prosi o nie przy starcie modułu. Budowanie zapisuje też `dist/edge/wasm.mjs`, który wykonuje oba importy i eksportuje `initNative` oraz każdą udostępnioną nazwę; pakiet publikuje go jako swój punkt wejścia dla edge ([Publikowanie pakietów](/guide/publishing/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler dołącza import `.wasm` do bundla bez dodatkowych reguł:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Aby zamiast tego zacząć od działającego Workera, `{create} -- {worker} Cloud "Cloudflare Worker"` tworzy jego szkielet.',
    Limits: 'Ograniczenia',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**Tylko jednowątkowo.** `-r mt` i `useWorker` wymagają Web Workerów, których izolowana instancja nie ma.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**Pliki są w pamięci.** `m.FS` przechowuje je tylko tak długo, jak istnieje izolowana instancja, i nie ma OPFS. Trwałe dane trzymaj w magazynie takim jak R2 lub KV i przekazuj je z kodu JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**Brak stałych z plików nagłówkowych.** Wartości `#define` i `const` są udostępniane tylko dla nazw importowanych przez aplikację, a Worker nie importuje żadnego pliku nagłówkowego.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**Limity platformy.** W bezpłatnym planie Worker dostaje 10 ms czasu procesora na żądanie, a każdy plan ogranicza rozmiar Workera; porównaj z tym limitem swój plik `.wasm`.',
    'WASI HTTP components': 'Komponenty WASI HTTP',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http` linkuje Twój kod C++ do komponentu, który eksportuje `wasi:http/handler@0.3.0` (świat (world) `wasi:http/service`). Nie ma `main()` ani kodu JavaScript: `src/native` definiuje jedyną funkcję, którą deklaruje `<crossbind/http.h>`, a host wywołuje ją dla każdego żądania.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 serwuje ten sam plik na podstawie manifestu, przez `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        '`wash dev` z wasmCloud przyjmuje go jako `build.component_path` w `.wash/config.yaml`. Budowanie kompiluje tak jak [polecenie WASI](/guide/executables/#wasi), a biblioteki są linkowane z pakietów `-wasi`.',
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` zawiera `method`, `authority`, `path` i `query` tak, jak wysłał je klient, `headers` z nazwami pisanymi małymi literami oraz `body`, odczytane w całości przed uruchomieniem `handle`. `Response` to `status` (200, jeśli nie ustawiono), `headers` i `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        'Wyjątek wyrzucony z `handle` daje odpowiedź 500 i zapisuje na stderr `crossbind: <method> <path> threw: <what>`.',
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Host może używać jednej instancji dla wielu żądań, więc stan statyczny żyje dłużej niż żądanie. Wywołania `handle` nigdy się nie nakładają, ale jedno może trwać, gdy treść wcześniejszej odpowiedzi jest jeszcze zapisywana.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        'Każde żądanie działa na własnym stosie o rozmiarze 1 MiB; zmienia go `-Wl,-z,stack-size=<bytes>` w `binary.wasiFlags`.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        'Jeszcze nieobsługiwane: żądania wychodzące (`wasi:http/client`), strumieniowane treści żądań i odpowiedzi, nagłówki końcowe (trailers), wątki, kod Rust oraz pliki danych i środowisko zależności takich jak PROJ, GDAL i OpenSSL, których żaden host nie przekazuje komponentowi. Komponent importuje też interfejsy środowiska, zakończenia i terminala z `wasi:cli`, więc host, który oferuje tylko importy `wasi:http/service`, go odrzuca.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) to kompletny Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) buduje komponent i testuje go z `wasmtime serve` i Spin.',
};
