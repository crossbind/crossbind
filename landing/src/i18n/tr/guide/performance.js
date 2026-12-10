// The guide's "Performance and size" page (src/guide/pages/performance.js) in Turkish, keyed by its English.
export default {
    'Performance and size': 'Performans ve boyut',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Bir crossbind ikilisinde neler gönderilir, derleme varsayılanları, değiştirilmesi güvenli bayraklar ve hızın nasıl ölçüleceği.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Her derleme yalnızca içe aktarmalarınızın ulaştığını bağlar ve canlı ortam bayraklarıyla derler. Çoğu uygulamanın aşağıdaki ayarların hiçbirine ihtiyacı yoktur; native kod da yalnızca bir ölçümün gösterdiği yerde daha hızlıdır.',
    'What ends up in the binary': 'İkili dosyaya neler girer',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        "Kütüphaneler statik bağlanır; bu yüzden yalnızca binding'lerinizin ulaştığı kısımlar gönderilir. Release derlemeleri `-O3` ile derlenir; geliştirme sunucuları debug derlemeleri sunar, bu yüzden boyutu ve hızı canlı ortam derlemesinde ölçün.",
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        "Neyin ulaşılabilir olduğuna binding'ler karar verir. Bir bağımlılığın başlık dosyasından (header) yalnızca içe aktardığınız JavaScript'e açılır ([C++](/guide/cpp/#imports)); içe aktardığınız hiçbir şeyin ulaşmadığı kütüphane kodu dışarıda kalır:",
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` ve yalın bir `import 'x.h'` başlık dosyasının tamamını JavaScript'e açar. Bu sitenin kütüphane demolarında (2.0.0-beta.63) yalnızca içe aktarılan fonksiyonları JavaScript'e açmak wasm'ı GEOS için %47, OpenSSL için %40, zlib için %11 ve GDAL için %4 küçülttü.",
    'Android ships libraries whole': 'Android kütüphaneleri bütün olarak gönderir',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        "crossbind Android kütüphanelerini, dışa aktardıkları her şeyi tutan paylaşılan kütüphaneler (`.so`) olarak derler: Android'de daha az fonksiyon içe aktarmak kütüphaneleri değil, binding'leri küçültür.",
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Gönderilenlere iki şey daha eklenir: bildirdiğiniz [veri dosyaları](/guide/data-files/) ve her arşivi bütün olarak bağlayan `export.wholeArchive: true` (üyeleri kendilerini statik başlatıcılardan kaydeden kütüphaneler için).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        "Bir [uygulama](/guide/apps/) içinde tarayıcı motoru gönderilmez. Örnek uygulama arm64 bir Mac'te 6,7 MB tutar, zip'lenince 1,8 MB; bunun 6 MB'ı, binding'lerin içinde çalıştığı JavaScript motoru Hermes'tir. M serisi bir Mac'te açılıştan 0,34 sn sonra ilk native sonucunu gösterir. Windows programı x64'te 4,6 MB, iOS uygulaması 4,7 MB, Android release APK'sı da iki ABI ile 14,8 MB tutar; Google Play bunlardan yalnızca birini teslim eder. Düz bir uygulamadaki her varsayılan uzantıyı dışarıda bırakmak macOS'ta 12,82 MB'tan 0,22 MB, Linux'ta 5,20 MB'tan 0,23 MB kazandırdı.",
    'Speed: measure, do not assume': 'Hız: varsaymayın, ölçün',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        "Native kod kendiliğinden JavaScript'ten hızlı değildir. Her çağrı argümanlarını ve sonuçlarını dönüştürür; küçük bir fonksiyon için bu, işin kendisinden pahalı olabilir. Bir çağrının maliyeti sınırı neyin geçtiğine bağlıdır. M serisi bir Mac'te Node.js'te ölçüldü:",
    Call: 'Çağrı',
    wasm: 'wasm',
    'Node-API addon': 'Node-API eklentisi',
    'returns a short `std::string`': 'kısa bir `std::string` döndürür',
    'about 160 ns': 'yaklaşık 160 ns',
    'about 70 ns': 'yaklaşık 70 ns',
    'takes a short `std::string`': 'kısa bir `std::string` alır',
    'about 155 ns': 'yaklaşık 155 ns',
    'about 85 ns': 'yaklaşık 85 ns',
    'takes a `const char*`': 'bir `const char*` alır',
    'about 0.33 µs': 'yaklaşık 0,33 µs',
    'about 1.2 µs': 'yaklaşık 1,2 µs',
    'calls back into JavaScript': "JavaScript'i geri çağırır",
    'about 0.5 µs': 'yaklaşık 0,5 µs',
    'about 2.1 µs': 'yaklaşık 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Hesaplama ağırlıklı çalıştırmalarda sonuç iki yöne de çıktı. İşi native koda taşımadan önce:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        "**Gerçek iş yükünü ölçün**; aksi hâlde göndereceğiniz JavaScript'le karşılaştırarak, temsil edici girdilerle ve bir canlı ortam derlemesinde.",
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Döngüleri native tarafta tutun.** Bütün bir işlem hattını çalıştıran tek bir çağrı sınırı bir kez geçer; her öğe için bir çağrı ise sınırı her seferinde geçer.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        "**Worker'a gidiş gelişi de hesaba katın.** Tarayıcıda `useWorker` varsayılan olarak açıktır; bu yüzden her çağrı aynı zamanda modülün worker'ına gidip gelen bir mesajdır ([Runtime API](/reference/js/init-native/#worker)).",
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        "**Tarayıcının araçlarıyla profil çıkarın:** JavaScript'te ve wasm'da geçen süre için Performance sekmesi, heap için Memory sekmesi, sayfanın yükleme metriklerine sayılan indirme için de Lighthouse.",
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        "Zamanın nereye gittiğini görmek için tarayıcının Performance sekmesi bir çalışmayı JavaScript ve wasm arasında böler, Memory sekmesi de yığının (heap) nasıl bellek ayırdığını gösterir. Lighthouse, wasm'ın indirilmesini sayfanın ilk boyamalarına dahil eder.",
    'The defaults': 'Varsayılanlar',
    'Every wasm build gets these. If the app works, leave them.':
        'Her wasm derlemesi bunları alır. Uygulama çalışıyorsa onlara dokunmayın.',
    'An `-O` flag of your own comes later and replaces it.':
        'Sizin bir `-O` bayrağınız sonra gelir ve onun yerini alır.',
    '`-O3` in release builds, none in debug': "release derlemelerinde `-O3`, debug'da yok",
    'On in every wasm build.': 'Her wasm derlemesinde açık.',
    'A C++ throw reaches JavaScript as an `Error`.': "C++'ta fırlatılan bir hata JavaScript'e `Error` olarak ulaşır.",
    "Starts at Emscripten's initial size and grows on demand.":
        "Emscripten'in başlangıç boyutuyla başlar ve gerektikçe büyür.",
    'A fixed size with no guard page.': 'Koruma sayfası olmayan sabit bir boyut.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB; bağlamada Rust varsa 1 MB',
    'At most two pthread workers; asking for more aborts.':
        "En fazla iki pthread worker'ı; daha fazlasını istemek programı durdurur.",
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        "`-pthread`, `Math.min(navigator.hardwareConcurrency || 1, 2)` worker'lık bir havuz, `PTHREAD_POOL_SIZE_STRICT=2`",
    'Raise it on `Cannot enlarge function table`.': '`Cannot enlarge function table` hatasında yükseltin.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS ve veri dosyaları bunlara dayanır.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        'her derlemede `FORCE_FILESYSTEM=1`, tarayıcı ve Node.js derlemelerinde `WASMFS`',
    'The module runs under a strict Content Security Policy.':
        'Modül katı bir Content Security Policy altında çalışır.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        "Sınırı geçen dizeler Firefox ve WebKit'te buna ihtiyaç duyar.",
    'Safe overrides': 'Güvenli geçersiz kılmalar',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Emscripten bayrakları bir `targetSpecs` girdisinin `binary.emccFlags` alanına yazılır. Bir bayrak yalnızca ona ihtiyaç duyan derlemelere ulaşsın diye girdiyi `platform`, `arch`, `runtime`, `buildType` ya da `runtimeEnv` ile süzün.',
    'Flags worth changing, and when:': 'Değiştirmeye değer bayraklar ve ne zaman:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'Başlangıçta bir model ya da büyük bir veri kümesi gibi çok bellek ayrılıyor ve heap büyürken duraksamalar görüyorsunuz.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'C++ kodu büyük yerel diziler ya da derin özyineleme kullanıyor. Bir release derlemesinde taşma sessizdir: daha sonra ilgisiz çağrılar `unreachable` ya da `memory access out of bounds` ile başarısız olur. Fonksiyonu bulmak için `-sSTACK_OVERFLOW_CHECK=2` ekleyin.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Bir `mt` derlemesi ölçülebilir şekilde iki iş parçacığının ötesine ölçekleniyor. Katı mod 1, durdurmak yerine uyarır ve havuzu büyütür.',
    'A run fails with `Cannot enlarge function table`.':
        'Bir çalıştırma `Cannot enlarge function table` ile başarısız oluyor.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Bir wasm32 yığını 4 GB'ı aşamaz. Daha fazlası için `wasm64` derleyin: `crossbind build -a wasm64` (düz bir derleme onu atlar) ya da bir paketleyici eklentisiyle `target: { arch: 'wasm64' }`. crossbind'ın ayarladığı her bayrak [Geçersiz kılma noktaları](/reference/config/overrides/#defaults-reference) sayfasında.",
    'What to leave alone': 'Dokunulmaması gerekenler',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        "Daha küçük bir dosya için `-Os` ya da `-Oz`: `emccFlags` içindeki bir `-O` bayrağı varsayılan `-O3` bayrağından sonra gelir ve onun yerini alarak hızı boyutla takas eder. Kalıcı yapmadan önce ikisini de kendi ikili dosyanızda ölçün: GDAL demosunda `-Oz` wasm'dan %1,5, brotli'nin gönderdiğinden %0,1 kırptı, çünkü kütüphaneler derlenmiş gelir ve bayrak yalnızca bağlamaya ulaşır.",
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        "Öngörülebilir bellek ayırma için `ALLOW_MEMORY_GROWTH` bayrağını kapatmak: o zaman başlangıç heap'ini aşan ilk ayırma, büyümek yerine bellek yetersizliğiyle başarısız olur.",
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        "Paralellik için 32 pthread'lik bir havuz: her pthread kendi başlangıcı, çalışma zamanı ve yığını olan bir Web Worker'dır (yalnızca heap paylaşılır); bu yüzden havuzu yalnızca bir ölçümün işin ölçeklendiğini gösterdiği kadar büyütün.",
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        "Varsayılanlarla çatışan bayraklar: yükleyici, `m.FS`, OPFS ve veri dosyaları `MODULARIZE`, `WASMFS` ve `FORCE_FILESYSTEM` bayraklarına; katı CSP'li sayfalar `DYNAMIC_EXECUTION=0` bayrağına; JavaScript'teki C++ hataları da `-fwasm-exceptions` bayrağına dayanır (kendi kodunuz fırlatmasa bile standart kütüphane fırlatır).",
    Apps: 'Uygulamalar',
};
