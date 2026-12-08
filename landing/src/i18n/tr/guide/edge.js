// The guide's "Edge" page (src/guide/pages/edge.js) in Turkish, keyed by its English.
export default {
    'Edge':
        'Edge',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        "C++ kodunu Cloudflare Workers'ta ya da wasmtime serve, Spin veya wasmCloud altında bir WASI HTTP bileşeni olarak çalıştırın.",
    'Two builds reach the edge. `-e edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-e http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        "Edge'e iki derleme ulaşır. `-e edge`, bir Cloudflare Worker için tek iş parçacıklı bir WebAssembly modülü ve yükleyici üretir. `-e http` ise `wasmtime serve`, Spin ve wasmCloud için bir WASI HTTP bileşeni, yani JavaScript içermeyen bir C++ istek işleyicisi üretir.",
    'Cloudflare Workers':
        'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        "Workers, JavaScript'i Web Worker ve `SharedArrayBuffer` olmayan V8 isolate'lerinde çalıştırır ve bir paketleyici eklentisi yoktur: Worker derleme çıktısını kendisi içe aktarır. CLI'ı kurun ve projeye bir ad verin; bu ad çıktı dosyalarına da verilir:",
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        "Paketleyici olmadan derleme `src/native` içindeki her `.h` dosyasını JavaScript'e açar; bu yüzden bir kütüphaneye sizin yazdığınız bir başlık dosyası (header) üzerinden ulaşılır. Derleyin; yükleyici ve wasm dosyası `dist` içine düşer:",
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        "`Native`, `src/native/native.h` içindeki bir sınıftır. Workers WebAssembly'yi baytlardan derleyemez; bu yüzden Worker `.wasm` dosyasını bir modül olarak içe aktarır ve `getWasmFunction` ([Runtime API](/guide/runtime-api/#options)) onu yükleyiciye verir. `initNative()` her isolate için bir kez başlar.",
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing/#package-types)).":
        "Onu üst düzey bir `await` ile değil, işleyicinin içinde başlatın: Workers global kapsamda rastgele sayıya izin vermez ve Rust'ın standart kütüphanesi modül başlarken rastgele sayı ister. Derleme ayrıca iki içe aktarmayı da yapan, `initNative` fonksiyonunu ve JavaScript'e açılan her adı dışa aktaran `dist/edge/wasm.mjs` dosyasını yazar; bir paket bunu edge giriş noktası olarak yayınlar ([Paket yayınlama](/guide/publishing/#package-types)).",
    'Wrangler bundles the `.wasm` import with no extra rules:':
        'Wrangler `.wasm` içe aktarmasını ek bir kural gerektirmeden paketler:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'Bunun yerine çalışan bir Worker\'dan başlamak isterseniz `{create} -- {worker} Cloud "Cloudflare Worker"` bir tane oluşturur.',
    'Limits':
        'Sınırlar',
    '**Single-threaded only.** `-r mt` and `useWorker` need Web Workers, which an isolate does not have.':
        "**Yalnızca tek iş parçacığı.** `-r mt` ve `useWorker`, bir isolate'te bulunmayan Web Worker'ları gerektirir.",
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        "**Dosyalar bellekte yaşar.** `m.FS` onları yalnızca isolate yaşadığı sürece tutar ve OPFS yoktur. Kalıcı verileri R2 ya da KV gibi bir depoda tutun ve JavaScript'ten verin.",
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        "**Başlık dosyası sabitleri yok.** `#define` ve `const` değerleri yalnızca bir uygulamanın içe aktardığı adlar için JavaScript'e açılır; bir Worker ise hiçbir başlık dosyası içe aktarmaz.",
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        "**Platform sınırları.** Ücretsiz bir Worker istek başına 10 ms CPU alır ve her plan bir Worker'ın boyutunu sınırlar; `.wasm` dosyanızı kendi planınızın sınırıyla karşılaştırın.",
    'WASI HTTP components':
        'WASI HTTP bileşenleri',
    '`-e http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-e http`, C++ kodunuzu `wasi:http/handler@0.3.0` dışa aktaran bir bileşene bağlar (`wasi:http/service` dünyası). `main()` de JavaScript de yoktur: `src/native`, `<crossbind/http.h>` dosyasının bildirdiği tek fonksiyonu tanımlar ve ana ortam onu her istek için çağırır.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'Spin 4 aynı dosyayı bir manifest üzerinden `spin up` ile sunar:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        "wasmCloud'un `wash dev` komutu onu `.wash/config.yaml` içindeki `build.component_path` olarak alır. Derleme bir [WASI komutu](/guide/executables/#wasi) gibi derlenir; kütüphaneler `-wasi` paketlerinden bağlanır.",
    '`Request` carries `method`, `authority`, `path` and `query` as the client sent them, `headers` with lowercase names, and `body`, read whole before `handle` runs. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request`, istemcinin gönderdiği hâliyle `method`, `authority`, `path` ve `query` alanlarını, küçük harfli adlarla `headers` alanını ve `handle` çalışmadan önce tamamı okunan `body` alanını taşır. `Response` ise `status` (belirlenmezse 200), `headers` ve `body` alanlarından oluşur.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr.':
        "`handle` dışına çıkan bir istisna 500 ile yanıtlanır ve stderr'e `crossbind: <method> <path> threw: <what>` yazılır.",
    'A host can reuse one instance for many requests, so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written.':
        'Bir ana ortam tek bir örneği birçok istek için yeniden kullanabilir; bu yüzden statik durum bir isteğin ömründen uzun yaşar. `handle` çağrıları asla çakışmaz, ama biri, önceki bir yanıtın gövdesi hâlâ yazılırken çalışabilir.',
    'Each request runs on a 1 MiB stack of its own; `-Wl,-z,stack-size=<bytes>` in `binary.wasiFlags` changes it.':
        "Her istek kendine ait 1 MiB'lık bir yığında çalışır; `binary.wasiFlags` içindeki `-Wl,-z,stack-size=<bytes>` bunu değiştirir.",
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it.':
        "Henüz olmayanlar: giden istekler (`wasi:http/client`), akışla gelen istek ve yanıt gövdeleri, trailer'lar, iş parçacıkları, Rust ve PROJ, GDAL ve OpenSSL gibi bağımlılıkların veri dosyaları ve ortam değişkenleri; bunları hiçbir ana ortam bir bileşene vermez. Bileşen ayrıca `wasi:cli` ortam, çıkış ve terminal arayüzlerini içe aktarır; bu yüzden yalnızca `wasi:http/service` içe aktarmalarını sunan bir ana ortam onu reddeder.",
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        "[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) eksiksiz bir Worker'dır; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) bir bileşen derler ve onu `wasmtime serve` ile Spin altında test eder.",
};
