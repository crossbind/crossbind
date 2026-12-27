// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Turkish, keyed by its English.
export default {
    'initNative()': 'initNative()',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) bütünüyle: nereden geldiği, aldığı her seçenek ve çözümlendiği modül.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` native çalışma zamanını başlatır ve modüle çözümlenir. Üretilen her modül onu dışa aktarır; tek bir çağrı uygulamanın her native içe aktarmasına hizmet eder. Seçenekleri çalışma zamanı seçimleridir: derlemenin `env` değeri dışında `crossbind.config.js` ona ulaşmaz.',
    'The 30-second model': '30 saniyelik model',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Derleme anında `crossbind build` (ya da paketleyici eklentiniz) native kodu `crossbind.config.js` dosyasının söylediği gibi derler. Çalışma anında uygulamanız `initNative()` çağrısını bir kez yapar; çözümlendiğinde her binding hazırdır.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        "Adlandırılmış içe aktarmalar promise çözümlenene kadar `null` olur. Çalışma zamanı başladıktan sonra içe aktarılan bir modül yüklenir yüklenmez JavaScript'e açılır.",
    'Where it comes from': 'Nereden gelir',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        "Bir paketleyici eklentisiyle onu zaten içe aktardığınız herhangi bir başlık dosyasından (header), `.rs` dosyasından, `cargo:` crate'inden ya da `conan:` başlık dosyasından içe aktarın: hepsi aynı fonksiyonu dışa aktarır. İlk çağrı çalışma zamanını başlatır ve içe aktarılan her modülü JavaScript'e açar. Sonraki çağrılar aynı modüle çözümlenir ve seçeneklerini yok sayar.",
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        "Paketleyici olmadan derlenmiş yükleyiciyi çıktı klasöründen (`outDir`, burada `dist`) içe aktarın ve varsayılan dışa aktarımını çağırın. Node.js ve edge derlemeleri ayrıca her çalışma zamanı için `initNative` fonksiyonunu ve JavaScript'e açılan her adı dışa aktaran bir ES modülü yazar: `node/wasm.mjs`, `node/napi.mjs` ve `edge/wasm.mjs`. Düz bir sayfada tarayıcı yükleyicisini içeren bir `<script>` etiketi global bir `initNative` tanımlar.",
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Bir paket bunları kendi yolları altında, bağımsız (standalone) bir paket ise kökü olarak yayınlar:',
    Options: 'Seçenekler',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'wasm çalışma ortamları (tarayıcı, Node.js ve edge) aynı seçenekleri farklı varsayılanlarla alır. Bir çalışma ortamı işine yaramayan bir seçeneği yok sayar.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        "Tarayıcı: modülü bir Web Worker'da çalıştırır; bu yüzden her çağrı bir promise döndürür ([worker modu](#worker)). OPFS buna ihtiyaç duyar.",
    '`true` where `Worker` exists, as in every browser': 'her tarayıcıda olduğu gibi `Worker` bulunan yerde `true`',
    'Browser, worker mode: the script the worker starts from.': "Tarayıcı, worker modu: worker'ın başladığı betik.",
    'the loader script': 'yükleyici betiği',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        "Tarayıcı: Origin Private File System'i yalnızca worker'ın içinde `/opfs` konumuna bağlar. Bkz. [Dosyalar](/guide/files/). Chrome 86, Firefox 111 ve Safari 15.2 ile sonrasında çalışır. Bir `st` derlemesi bunun için [`-sJSPI`](/reference/bindings/cpp/#jspi) ister.",
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`mt` tarayıcı derlemesinde `true`, `st` derlemesinde `false`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Native sürecin ortam değişkenleri; derlemeninkilerin üzerine birleştirilir. Bir değerdeki `_CROSSBIND_DATA_PATH_` veri klasörüne dönüşür.',
    "the build's `env`": 'derlemenin `env` değeri',
    'Receives each line the C++ writes to stdout.': "C++'ın stdout'a yazdığı her satırı alır.",
    '`console.debug` with a `wasm stdout:` prefix': '`wasm stdout:` önekiyle `console.debug`',
    'Receives each line written to stderr.': "stderr'e yazılan her satırı alır.",
    '`console.error` with a `wasm stderr:` prefix': '`wasm stderr:` önekiyle `console.error`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Çalışma zamanı hazır olduğunda, promise çözümlenmeden önce çalışır.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        '`.wasm` dosyasını indirmek yerine elinizdeki bir modülü örnekler. Edge çalışma ortamları buna ihtiyaç duyar; `dist/edge/wasm.mjs` onu sizin için verir.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Yükleyicinin `.wasm`, veri ve worker dosyalarını bulduğu yer: bir URL, kökten bir yol ya da sayfaya göre bir yol.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        "paketleyicinin temel yolu; düz bir sayfada `/`; Node.js'te yükleyicinin klasörü",
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        "`path` altındaki dosya adları. Bir paketleyici eklentisi bunları kendisi ayarlar ve sizinkileri yok sayar. Tam bir adres (`https:` ya da `blob:`) veya kökten bir yol olduğu gibi kullanılır, böylece bir dosya başka bir host'tan ya da `URL.createObjectURL()` ile gelebilir.",
    "the build's file names": 'derlemenin dosya adları',
    'Function options do not cross into a worker': "Fonksiyon seçenekleri worker'a geçmez",
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        "`useWorker: true` ile `logHandler`, `errorHandler`, `onRuntimeInitialized` ve `getWasmFunction` yok sayılır: bir fonksiyon worker'a gönderilemez, bu yüzden worker varsayılan öneklerle günlük yazar. Bunlara ihtiyacınız olduğunda `useWorker: false` verin.",
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Bir Node-API eklentisi (bir masaüstü platformunda `-o node-addon`) üç seçenek alır:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Ortam değişkenleri. Burada verilen bir değer sürecin kendi değerinin yerini alır; derlemeden gelen bir değer asla almaz.',
    'Where the addon is.': 'Eklentinin bulunduğu yer.',
    'next to the loader, or in its platform package': 'yükleyicinin yanında ya da kendi platform paketinde',
    'The data folder. It cannot change once the addon has started.':
        'Veri klasörü. Eklenti başladıktan sonra değişemez.',
    '`data/` next to the loader': 'yükleyicinin yanındaki `data/`',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        "Emscripten çalışma zamanı yoktur: worker, sanal dosya sistemi ya da günlük yönlendirmesi yoktur. Modülü JavaScript'e açılan sınıfları ve fonksiyonları, `toArray` ve `toVector` ile birlikte tutar.",
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        "React Native'de `initNative()` seçenek almaz; derlemenin `env` değeri geçerlidir.",
    'The module': 'Modül',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        "Promise modüle çözülür: JavaScript'e açılan sınıflar, fonksiyonlar, enum'lar ve sabitler, yani adlandırılmış içe aktarmaların aldığı aynı değerler, [Modül](/reference/js/module/) sayfasındaki yardımcılarla birlikte.",
    'Worker mode': 'Worker modu',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        "Tarayıcıda, `useWorker: false` vermedikçe modül bir Web Worker'da çalışır. Bu durumda her çağrı, her `new` ve okuduğunuz her değer, sabitler ve alanlar dahil, bir promise döndürür:",
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Bir çağrının döndürdüğü',
    'the value': 'değerin kendisi',
    'a promise of it': "değerin promise'i",
    '`new X(...)` returns': '`new X(...)` döndürür',
    'the instance': 'örneğin kendisi',
    'a promise: write `await new X(...)`': 'bir promise: `await new X(...)` yazın',
    'A returned `std::vector`': 'Döndürülen bir `std::vector`',
    'a vector object': 'bir vector nesnesi',
    'a plain array': 'düz bir dizi',
    'A JavaScript function passed to C++': "C++'a verilen bir JavaScript fonksiyonu",
    works: 'çalışır',
    'cannot cross into the worker': "worker'a geçemez",
    'Function options of `initNative`': '`initNative` fonksiyon seçenekleri',
    apply: 'geçerlidir',
    ignored: 'yok sayılır',
    'A path under `/opfs`': '`/opfs` altındaki bir yol',
    throws: 'hata fırlatır',
    'works while `fs.opfs` is on and the browser supports OPFS':
        "`fs.opfs` açıkken ve tarayıcı OPFS'i destekliyorsa çalışır",
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Üretilen tipler de promise döndürsün diye `crossbind.config.js` içinde `dts: 'promise'` belirleyin. [`-sJSPI`](/reference/bindings/cpp/#jspi) ile her çağrı worker olmadan da bir promise döndürür ve tipler bunu kendiliğinden belirtir.",
    'Stopping the module': 'Modülü durdurmak',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        "Tarayıcı ve Node.js wasm derlemelerinde `initNative.terminate()` modülü bırakır (worker modunda worker'ı da durdurur); böylece sonraki `initNative()` yeni bir modül başlatır. Bir Node-API eklentisi bellekten kaldırılamaz: sonraki çağrı, native durumu olduğu gibi duran aynı modüle çözümlenir.",
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        "Worker modunda worker'ı durdurur. Worker'ın yanıtlamadığı her çağrı bir `AbortError` ile reddedilir, hâlâ başlamakta olan bir `initNative()` de öyle; daha sonra eski modülde ya da onun verdiği bir nesnede yapılan bir çağrı da aynı şekilde reddedilir. Bir sayfa hâlâ çalışan bir çağrıyı böyle durdurur. Eski worker'dan hiçbir şey aktarılmaz: veriyi yeniden açın.",
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        "Worker'ın kodunun ne zaman duracağına tarayıcı karar verir. Chromium, worker'ın içinde bulunduğu çağrının yaklaşık iki saniye daha çalışmasına izin verir; bu yüzden daha kısa bir iş, çağrısı reddedilmiş olsa da yine biter ve çıktısını yazar. Durdurulan çağrının yazdıkları, yarım yazılmış bir çıktı dahil, dosya sisteminde kalır: iş yeniden çalışmadan önce onu kaldırın.",
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Worker olmadan durdurulacak bir şey yoktur: bir çağrı, sayfa iş parçacığında da bir Node-API eklentisinde de, dönene kadar yapıldığı iş parçacığını tutar.',
    'Logging and environment': 'Günlük ve ortam',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Varsayılan olarak stdout satırları `wasm stdout:` önekiyle `console.debug` fonksiyonuna, stderr satırları da `wasm stderr:` önekiyle `console.error` fonksiyonuna gider. Onları kendi günlükçünüze göndermek için modülü sayfa iş parçacığında tutun:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        "Çalışma zamanı `env` değerleri dizedir ve derlemenin `data` içinde bildirdiği `env` üzerine birleştirilir ([Veri dosyaları](/guide/data-files/#env)). Bir değerdeki `_CROSSBIND_DATA_PATH_` veri klasörüne dönüşür: tarayıcıda ve edge'de `/crossbind`, Node.js'te yükleyicinin yanındaki `data/`.",
    'Object lifetime': 'Nesne ömrü',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Bir modülün verdiği nesnelerin ne zaman serbest bırakıldığı ve `.delete()` çağrısının ne zaman yapılacağı: bkz. [Nesne ömrü](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'crossbind her native içe aktarma için bir `.d.ts` yazar: bkz. [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Sık yapılan hatalar',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`crossbind.config.js` içindeki `useWorker: true` hiçbir şey yapmaz: çalışma zamanı seçenekleri `initNative()` çağrısına verilir.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        "Tarayıcıda `x.method is not a function` genellikle promise'i hiç beklenmemiş bir `new X()` anlamına gelir.",
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        "`m.GDALVersionInfo is not a function` (ya da bir worker'da `crossbind: GDALVersionInfo is not bound in the native module`): bir bağımlılığın başlık dosyasındaki, yalnızca modül üzerinden ulaştığınız bir fonksiyonun da adlandırılmış bir içe aktarmaya ihtiyacı vardır; bkz. [Bir kütüphanenin başlık dosyası neyi JavaScript'e açar](/guide/cpp/#imports).",
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        '`/opfs/...` yolunu sayfa iş parçacığından bağlamak hata fırlatır; `fs.opfs` kapalıyken her `/opfs` yolu da öyle.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` geliştirme sunucusunda çalışır, ama sunucu COOP/COEP başlıklarını göndermediğinde canlı ortamda başarısız olur; bkz. [İş parçacıkları ve worker'lar](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Edge çalışma ortamlarında Web Worker yoktur: `useWorker`, OPFS ve `mt` de yoktur.',
};
