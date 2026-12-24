// The guide's "Introduction" page (src/guide/pages/introduction.js) in Turkish, keyed by its English.
export default {
    Introduction: 'Giriş',
    'What crossbind does, what one import buys you, and where the output runs.':
        "crossbind'ın ne yaptığı, tek bir içe aktarmanın size ne kazandırdığı ve çıktının nerede çalıştığı.",
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        "crossbind, C++ ve Rust kodunu WebAssembly'ye, Node-API eklentilerine ve native iOS ile Android kütüphanelerine derler ve JavaScript'e sıradan bir modül olarak verir. Bir başlık dosyasını (header) içe aktarırsınız; binding'ler ondan üretilir. Aynı kaynaklar sayfanızı saran uygulamalara ve JavaScript gerektirmeyen programlara da derlenir.",
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        "Ne yapıştırıcı kod ne de ikinci bir derleme sistemi var. Başlık dosyasının bildirdiği her şey (fonksiyonlar, sınıflar, kalıtım, aşırı yüklemeler, vector'ler, map'ler, enum'lar) JavaScript'te aynı adlarla görünür.",
    'One import, no glue': 'Tek içe aktarma, yapıştırıcı kod yok',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        "C++ kodunuzu `src/native` içine koyun ve başlık dosyasını JavaScript'ten içe aktarın. `initNative()` fonksiyonunu bir kez çağırın; tamamlandığında başlık dosyasının bildirdiği her şey çağrılabilir olur. Tarayıcıda modül varsayılan olarak bir Web Worker'da çalışır, bu yüzden çağrılar promise döndürür.",
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        "Rust da aynı şekilde çalışır: uygulamanın bir `.rs` dosyasını ya da `cargo:` ile bir crates.io crate'ini içe aktarın. [Rust](/guide/rust/) sayfasına bakın.",
    'Libraries you do not have to build': 'Derlemeniz gerekmeyen kütüphaneler',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        "16 C ve C++ kütüphanesi `@crossbind/extension-<name>` olarak hazır derlenmiş gelir: GDAL, OpenSSL, SQLite, GEOS, PROJ ve daha fazlası, sabitlenmiş sürümlerde upstream kaynaklarından derlenir. Platformunuzun varyantını kurun ve başlık dosyasını içe aktarın; derlenen yalnızca kendi kodunuz, binding'ler ve son bağlama adımıdır.",
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Tek bir `initNative()` içe aktardığınız her başlık dosyasını kapsar. Ayrıntılar [Hazır kütüphaneler](/guide/prebuilt-libraries/) sayfasında; tüm kütüphaneler [Kütüphaneler](/extensions/#libraries) altında listelenir.',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        "Aynı içe aktarma iki kayıt deposuna da uzanır: `cargo:` ile [crates.io](/guide/crates-io/) üzerinden bir Rust crate'i ve `conan:` ile [ConanCenter](/guide/conan/) üzerinden bir C ya da C++ paketi.",
    'Where the output runs': 'Çıktı nerede çalışır',
    'What is produced': 'Üretilen',
    '[Browser](/guide/browser/)': '[Tarayıcı](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly ve bir JavaScript yükleyicisi, paketleyiciniz üzerinden',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly ya da native bir Node-API eklentisi',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'Cloudflare Workers için WebAssembly ya da bir `wasi:http` bileşeni',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Ana süreçte yüklenen Node-API eklentisi',
    '[Apps](/guide/apps/)': '[Uygulamalar](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Sayfanızı saran bir macOS, Linux, Windows, iOS ya da Android uygulaması',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'JSI üzerinden native iOS ve Android kodu, wasm yok',
    '[Executables](/guide/executables/)': '[Programlar](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'macOS, Linux ve Windows için native programlar ya da bir WASI komutu',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'JavaScript kodunuz bu platformların hepsinde aynı kalır; değişen yalnızca derleme hedefidir. Programlar ve `wasi:http` bileşenleri bir JavaScript ortamı olmadan çalışır.',
    'What ends up in your bundle': "Bundle'ınıza ne girer",
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        "Yalnızca içe aktardığınız başlık dosyalarının ulaştığı kod bağlanır: büyük bir kütüphanenin iki fonksiyonu size yalnızca o iki fonksiyona mal olur, kütüphanenin tamamına değil. İstisna Android'dir: oradaki derlemeler arşivlerin tamamını bağlar.",
    'What you can tune: [Performance and size](/guide/performance/).':
        'Ayarlayabilecekleriniz: [Performans ve boyut](/guide/performance/).',
    'Two ways to use it': 'İki kullanım yolu',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        "**C++ ya da Rust'ı kendiniz yazın.** Kendi kaynaklarınız `src/native` içinde durur ve başlık dosyası üzerinden içe aktarılır. İş native tarafa aitse en iyisi budur: bütün bir işlem hattı tek çağrıda.",
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        "**Hazır bir kütüphaneyi JavaScript'ten çağırın.** Paketin başlık dosyasını içe aktarın ve çağırın. En hızlı başlangıç.",
    'Both use the same `initNative()` and mix freely in one project.':
        'İkisi de aynı `initNative()` fonksiyonunu kullanır ve aynı projede serbestçe bir arada kullanılabilir.',
    'Build time and run time': 'Derleme zamanı ve çalışma zamanı',
    'Two files and one call set crossbind up, each read at its own time:':
        'crossbind iki dosya ve bir çağrıyla yapılandırılır; her biri kendi zamanında okunur:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, derlediğinizde `crossbind build` ve paketleyicinizin eklentisi tarafından okunur: neyin, hangi platformlar için, hangi uzantılarla derleneceği. Her projede bir tane bulunur: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, uygulamanız çalışırken çağrılır: modülün hangi worker, dosyalar ve ortamla başlayacağı. Her uygulama onu çağırır: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`; derlediğinizde okunur ve yalnızca bir C ya da C++ kütüphanesini saran bir pakette yer alır: [Kütüphane tarifleri](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Bir seçenek, okunduğu yere yazılır: `crossbind.config.js` içindeki `useWorker: true` hiçbir şey yapmaz, çünkü bu bir `initNative()` seçeneğidir. `useWorker` ve `threading: 'mt'` ise ayrı seçimlerdir: iş parçacıkları olmadan bir worker ya da worker olmadan iş parçacıkları.",
    'Why crossbind': 'Neden crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Başlık dosyası içe aktarmanın altında crossbind, JavaScript çalışma ortamları için native kütüphaneler dağıtır: sürümlü paketler, hedef başına ikili dosyalar, bunların bağımlılıkları, derleme tarifleri ve çalışma zamanı adaptörleri.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Hedefe göre dağıtım.** Tek bir paket ailesi WebAssembly, iOS, Android, masaüstü ve WASI varyantlarını taşır; her derleme yalnızca kendi hedefine uyanı alır.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Native bağımlılık çözümleme.** Paketler native bağımlılıklarını bildirir, böylece doğru sırayla derlenir ve bağlanırlar.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        "**Yeniden üretilebilir bir paket sözleşmesi.** Kütüphane tarifleri upstream sürümlerini, kaynak hash'lerini ve lisansları sabitler.",
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        "**Elle yazılan binding kodu yok.** Fonksiyonlar, sınıflar, enum'lar, container'lar ve standart kütüphane tipleri zaten elinizdeki başlık dosyasından JavaScript'e açılır.",
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        "**C++ ve Rust.** Kendi kaynaklarınızı, bir `cargo:` crate'ini ya da native bir paketi aynı şekilde içe aktarın.",
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Birinci taraf entegrasyonlar ve kütüphaneler.** Paketleyici eklentileri yalnızca değişeni yeniden derler; hazır kütüphaneler GDAL, SQLite, OpenSSL, GEOS, PROJ ve daha fazlasını getirir.',
    'When you may not need it': 'Gerekmeyebileceği durumlar',
    'A narrower problem may have a simpler answer:': 'Daha dar bir sorunun daha basit bir cevabı olabilir:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        "Node-API paketleri ihtiyacını zaten karşılayan bir Node.js projesi onları koruyabilir: crossbind'da bir kütüphanenin bulunması, tek başına onları değiştirmek için bir neden değildir.",
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        "Bir Electron uygulaması Electron'da kalabilir ve C++ kodunu crossbind üzerinden, ana sürecinde bir Node-API eklentisi olarak alabilir ([Electron](/guide/electron/)). Bir crossbind uygulaması ise sayfasını, içinde Node.js olmayan, sistemin webview'ında çalıştırır.",
    'A small C module for the browser alone may need only Emscripten.':
        'Yalnızca tarayıcı için küçük bir C modülüne Emscripten yeterli olabilir.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Uygulamanızın çağırdığı bir servis, büyük bir native kütüphaneyi her istemciye göndermekten daha basit olabilir.',
    'Limits worth knowing': 'Bilinmesi gereken sınırlar',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        "Tarayıcıda OPFS, `useWorker: true` gerektirir: tarayıcılar eşzamanlı dosya erişimini yalnızca worker'larda verir.",
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Tarayıcıda çok iş parçacıklı derlemeler (`runtime: 'mt'`), canlı ortamda COOP/COEP HTTP başlıkları gerektirir. İş parçacığı havuzunda varsayılan olarak iki worker vardır; boyutu ayarlanabilir.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Cloudflare Workers gibi edge ortamları, bellekte duran bir dosya sistemiyle tek iş parçacığında çalışır: worker yok, OPFS yok.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Android derlemeleri arşivlerin tamamını bağlar: kullanılmayan kod orada atılmaz.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        "iOS ve macOS derlemeleri bir Mac'te Xcode, iOS ayrıca CocoaPods gerektirir. Bu platformlarda Rust için yerel bir cargo gerekir. WASI komutları için wasmtime'ın PATH üzerinde olması gerekir.",
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        "crossbind genel bir performans garantisi vermez. Hız; iş yüküne, çalışma ortamına ve native sınırdan geçen veriye bağlıdır; JIT JavaScript'te elle yazılmış bir döngü de Wasm'daki aynı algoritmaya yetişebilir. [Yayınlanan karşılaştırmalarda](/compare/) yöntem ve ham sonuçlar da yer alır.",
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 beta aşamasında: ilk kararlı sürüme kadar ön sürümler uyumluluk garantisi taşımaz.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Her seçenek ve varsayılan değer [Yapılandırma](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) ve [CLI](/reference/cli/) sayfalarında.',
    'Where to next': 'Sırada ne var',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Hızlı başlangıç](/guide/quick-start/): boş bir klasörden çalışan bir uygulamaya.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Öğretici](/tutorial/): tarayıcınızda çalışan, hiçbir şey kurmanızı gerektirmeyen kısa adımlar.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): başlık dosyalarınızın uyduğu kurallar ve tip tablosu.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Sorun giderme](/guide/troubleshooting/): en sık görülen hatalar ve çözümleri.',
    Guide: 'Rehber',
    Platform: 'Platform',
};
