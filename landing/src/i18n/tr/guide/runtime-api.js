// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Turkish, keyed by its English.
export default {
    'Runtime API':
        'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) bütünüyle: nereden geldiği, aldığı her seçenek ve çözümlendiği modül.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` native çalışma zamanını başlatır ve modüle çözümlenir. Üretilen her modül onu dışa aktarır; tek bir çağrı uygulamanın her native içe aktarmasına hizmet eder. Seçenekleri çalışma zamanı seçimleridir: derlemenin `env` değeri dışında `crossbind.config.js` ona ulaşmaz.',
    'The 30-second model':
        '30 saniyelik model',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Derleme anında `crossbind build` (ya da paketleyici eklentiniz) native kodu `crossbind.config.js` dosyasının söylediği gibi derler. Çalışma anında uygulamanız `initNative()` çağrısını bir kez yapar; çözümlendiğinde her binding hazırdır.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        "Adlandırılmış içe aktarmalar promise çözümlenene kadar `null` olur. Çalışma zamanı başladıktan sonra içe aktarılan bir modül yüklenir yüklenmez JavaScript'e açılır.",
    'Where it comes from':
        'Nereden gelir',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        "Bir paketleyici eklentisiyle onu zaten içe aktardığınız herhangi bir başlık dosyasından (header), `.rs` dosyasından, `cargo:` crate'inden ya da `conan:` başlık dosyasından içe aktarın: hepsi aynı fonksiyonu dışa aktarır. İlk çağrı çalışma zamanını başlatır ve içe aktarılan her modülü JavaScript'e açar. Sonraki çağrılar aynı modüle çözümlenir ve seçeneklerini yok sayar.",
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        "Paketleyici olmadan derlenmiş yükleyiciyi çıktı klasöründen (`paths.output`, burada `dist`) içe aktarın ve varsayılan dışa aktarımını çağırın. Node.js ve edge derlemeleri ayrıca her çalışma zamanı için `initNative` fonksiyonunu ve JavaScript'e açılan her adı dışa aktaran bir ES modülü yazar: `node/wasm.mjs`, `node/napi.mjs` ve `edge/wasm.mjs`. Düz bir sayfada tarayıcı yükleyicisini içeren bir `<script>` etiketi global bir `initNative` tanımlar.",
    'Options':
        'Seçenekler',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'wasm çalışma ortamları (tarayıcı, Node.js ve edge) aynı seçenekleri farklı varsayılanlarla alır. Bir çalışma ortamı işine yaramayan bir seçeneği yok sayar.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        "Tarayıcı: modülü bir Web Worker'da çalıştırır; bu yüzden her çağrı bir promise döndürür ([worker modu](#worker)). OPFS buna ihtiyaç duyar.",
    '`true` where `Worker` exists, as in every browser':
        'her tarayıcıda olduğu gibi `Worker` bulunan yerde `true`',
    'Browser, worker mode: the script the worker starts from.':
        "Tarayıcı, worker modu: worker'ın başladığı betik.",
    'the loader script':
        'yükleyici betiği',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        "Tarayıcı: Origin Private File System'i yalnızca worker'ın içinde `/opfs` yoluna bağlar. Bkz. [Dosyalar](/guide/filesystem/).",
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`mt` tarayıcı derlemesinde `true`, `st` derlemesinde `false`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Native sürecin ortam değişkenleri; derlemeninkilerin üzerine birleştirilir. Bir değerdeki `_CROSSBIND_DATA_PATH_` veri klasörüne dönüşür.',
    "the build's `env`":
        'derlemenin `env` değeri',
    'Receives each line the C++ writes to stdout.':
        "C++'ın stdout'a yazdığı her satırı alır.",
    '`console.debug` with a `wasm stdout:` prefix':
        '`wasm stdout:` önekiyle `console.debug`',
    'Receives each line written to stderr.':
        "stderr'e yazılan her satırı alır.",
    '`console.error` with a `wasm stderr:` prefix':
        '`wasm stderr:` önekiyle `console.error`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Çalışma zamanı hazır olduğunda, promise çözümlenmeden önce çalışır.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        '`.wasm` dosyasını indirmek yerine elinizdeki bir modülü örnekler. Edge çalışma ortamları buna ihtiyaç duyar; `dist/edge/wasm.mjs` onu sizin için verir.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Yükleyicinin `.wasm`, veri ve worker dosyalarını bulduğu yer: bir URL, kökten bir yol ya da sayfaya göre bir yol.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        "paketleyicinin temel yolu; düz bir sayfada `/`; Node.js'te yükleyicinin klasörü",
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        '`path` altındaki dosya adları. Bir paketleyici eklentisi bunları kendisi belirler ve sizinkileri yok sayar.',
    "the build's file names":
        'derlemenin dosya adları',
    'Function options do not cross into a worker':
        "Fonksiyon seçenekleri worker'a geçmez",
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        "`useWorker: true` ile `logHandler`, `errorHandler`, `onRuntimeInitialized` ve `getWasmFunction` yok sayılır: bir fonksiyon worker'a gönderilemez, bu yüzden worker varsayılan öneklerle günlük yazar. Bunlara ihtiyacınız olduğunda `useWorker: false` verin.",
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Bir Node-API eklentisi (bir masaüstü platformunda `-e node`) üç seçenek alır:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Ortam değişkenleri. Burada verilen bir değer sürecin kendi değerinin yerini alır; derlemeden gelen bir değer asla almaz.',
    'Where the addon is.':
        'Eklentinin bulunduğu yer.',
    'next to the loader, or in its platform package':
        'yükleyicinin yanında ya da kendi platform paketinde',
    'The data folder. It cannot change once the addon has started.':
        'Veri klasörü. Eklenti başladıktan sonra değişemez.',
    '`data/` next to the loader':
        'yükleyicinin yanındaki `data/`',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        "React Native'de `initNative()` seçenek almaz; derlemenin `env` değeri geçerlidir.",
    'The module':
        'Modül',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        "Promise modüle çözümlenir: JavaScript'e açılan sınıflar, fonksiyonlar, enum'lar ve sabitler (adlandırılmış içe aktarmaların aldığı değerlerin aynısı) ile şu yardımcılar:",
    'Returns a bound `std::vector` as an array. Every runtime.':
        "JavaScript'e açılmış bir `std::vector` değerini dizi olarak döndürür. Her çalışma ortamında.",
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        "Bir diziyi JavaScript'e açılmış bir vector olarak döndürür; sınıfı ya da adını alır. Her çalışma ortamında.",
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        "Emscripten sanal dosya sistemi; edge'de bellekte. Yalnızca wasm derlemeleri: tarayıcı, Node.js ve edge.",
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Bir dosya, `Uint8Array` olarak; özyinelemeli bir `[{ path, size }]` listesi. Tarayıcı ve Node.js wasm derlemeleri.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'OPFS ve bellek içi bağlamalar ile kullanıcının seçtiği dosyalar; bkz. [Dosyalar](/guide/filesystem/). Yalnızca tarayıcı.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        "C++'ın bir `std::vector` aldığı yerde, worker modunda düz bir dizi her çağrıda dönüştürülür. Başka yerlerde yalnızca fonksiyonlar ve yapıcılar için dönüştürülür; bu yüzden bir metoda `toVector(...)` verin.",
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        "Bir işaretçiyi (pointer) JavaScript'e açan modül, işaretçi yardımcılarını da dışa aktarır (`cstring`, `allocBuffer`, `readBuffer` ve diğerleri); bkz. [C++](/guide/bindings/#pointers). Her başlık dosyası modülü ayrıca başlatılmış modülün kendisi olan `AllSymbols` değerini dışa aktarır; onu içe aktarmak o başlık dosyasının her fonksiyonunu JavaScript'e açar.",
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        "Bir çağrının fırlattığı C++ istisnası JavaScript'e `Error` olarak ulaşır; bkz. [İstisnalar](/guide/bindings/#exceptions).",
    'Worker mode':
        'Worker modu',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        "Tarayıcıda, `useWorker: false` vermedikçe modül bir Web Worker'da çalışır. Bu durumda her çağrı, her `new` ve okuduğunuz her değer, sabitler ve alanlar dahil, bir promise döndürür:",
    'useWorker: false':
        'useWorker: false',
    'useWorker: true':
        'useWorker: true',
    'A call returns':
        'Bir çağrının döndürdüğü',
    'the value':
        'değerin kendisi',
    'a promise of it':
        "değerin promise'i",
    '`new X(...)` returns':
        '`new X(...)` döndürür',
    'the instance':
        'örneğin kendisi',
    'a promise: write `await new X(...)`':
        'bir promise: `await new X(...)` yazın',
    'A returned `std::vector`':
        'Döndürülen bir `std::vector`',
    'a vector object':
        'bir vector nesnesi',
    'a plain array':
        'düz bir dizi',
    'A JavaScript function passed to C++':
        "C++'a verilen bir JavaScript fonksiyonu",
    'works':
        'çalışır',
    'cannot cross into the worker':
        "worker'a geçemez",
    'Function options of `initNative`':
        '`initNative` fonksiyon seçenekleri',
    'apply':
        'geçerlidir',
    'ignored':
        'yok sayılır',
    'A path under `/opfs`':
        '`/opfs` altındaki bir yol',
    'throws':
        'hata fırlatır',
    'works while `fs.opfs` is on and the browser supports OPFS':
        "`fs.opfs` açıkken ve tarayıcı OPFS'i destekliyorsa çalışır",
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Üretilen tipler de promise döndürsün diye `crossbind.config.js` içinde `dts: 'promise'` belirleyin.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        "`initNative.terminate()` worker'ı durdurur ve worker'ın yanıtlamadığı çağrılar bir `AbortError` ile reddedilir: bir sayfa hâlâ çalışan bir çağrıyı böyle durdurur. Sonraki `initNative()` yeni bir worker başlatır.",
    'Logging and environment':
        'Günlük ve ortam',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Varsayılan olarak stdout satırları `wasm stdout:` önekiyle `console.debug` fonksiyonuna, stderr satırları da `wasm stderr:` önekiyle `console.error` fonksiyonuna gider. Onları kendi günlükçünüze göndermek için modülü sayfa iş parçacığında tutun:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        "Çalışma zamanı `env` değerleri dizedir ve derlemenin `targetSpecs` içinde bildirdiği `env` üzerine birleştirilir ([Veri dosyaları](/guide/assets/#env)). Bir değerdeki `_CROSSBIND_DATA_PATH_` veri klasörüne dönüşür: tarayıcıda ve edge'de `/crossbind`, Node.js'te yükleyicinin yanındaki `data/`.",
    'Object lifetime':
        'Nesne ömrü',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        "Bir C++ nesnesi, çöp toplayıcı handle'ını geri aldığında, sizin denetlemediğiniz bir anda serbest bırakılır. Bu tarayıcıda, Node.js'te ve React Native 0.88 ile sonrasında geçerlidir. `.delete()` onu hemen serbest bırakır: bir nesne bir dosya, bir soket ya da çok bellek tutuyorsa ve bir döngüde oluşturulan nesnelerde onu çağırın. React Native 0.88 öncesinde tek yol `.delete()` çağrısıdır.",
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Bir kütüphanenin ham bir işaretçi üzerinden döndürdüğü nesne ya da bellek kütüphaneye ait kalır: onu kütüphanenin kendi fonksiyonuyla serbest bırakın.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        "Tarayıcı ve Node.js wasm derlemelerinde `initNative.terminate()` modülü bırakır (worker modunda worker'ı da durdurur); böylece sonraki `initNative()` yeni bir modül başlatır. Bir Node-API eklentisi bellekten kaldırılamaz: sonraki çağrı, native durumu olduğu gibi duran aynı modüle çözümlenir.",
    'TypeScript':
        'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind her native içe aktarma için tip bildirimlerini `.crossbind/types/`, `.crossbind/rust-crates/types/` ve `.crossbind/conan/types/` altına yazar. Ortak yapılandırmayı kurun ve onu bir kez genişletin (TypeScript 5.5 ya da sonrası):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Bir C++ başlık dosyasından sınıflar tipli yapıcılar, alanlar ve metotlar alır; diğer adlar `any` olur ve `initNative` `Promise<unknown>` döndürür. Worker modunda, üretilen her dönüş tipi `Promise` olsun diye `dts: 'promise'` belirleyin. TypeScript'te async yapıcı olmadığı için yapıcılar eşzamanlı tiplenmiş kalır: yine de `await new X()` yazın.",
    'Common pitfalls':
        'Sık yapılan hatalar',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`crossbind.config.js` içindeki `useWorker: true` hiçbir şey yapmaz: çalışma zamanı seçenekleri `initNative()` çağrısına verilir.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        "Tarayıcıda `x.method is not a function` genellikle promise'i hiç beklenmemiş bir `new X()` anlamına gelir.",
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        "`m.GDALVersionInfo is not a function` (ya da bir worker'da `crossbind: GDALVersionInfo is not bound in the native module`): bir bağımlılığın başlık dosyasındaki, yalnızca modül üzerinden ulaştığınız bir fonksiyonun da adlandırılmış bir içe aktarmaya ihtiyacı vardır; bkz. [Bir kütüphanenin başlık dosyası neyi JavaScript'e açar](/guide/bindings/#imports).",
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        '`/opfs/...` yolunu sayfa iş parçacığından bağlamak hata fırlatır; `fs.opfs` kapalıyken her `/opfs` yolu da öyle.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` geliştirme sunucusunda çalışır, ama sunucu COOP/COEP başlıklarını göndermediğinde canlı ortamda başarısız olur; bkz. [İş parçacıkları ve worker'lar](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Edge çalışma ortamlarında Web Worker yoktur: `useWorker`, OPFS ve `mt` de yoktur.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Başvuru belgesinin tamamı: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) ve [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
