// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Turkish, keyed by its English.
export default {
    Troubleshooting: 'Sorun giderme',
    'The errors people actually hit, and the standard fix for each.':
        'İnsanların gerçekten karşılaştığı hatalar ve her birinin standart çözümü.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'Çoğu hatanın, üretilmiş dosyalara dokunmayan standart bir çözümü vardır. Hatayı okuyun, katmanını bulun (derleme, bağlama, binding, çalışma zamanı ya da barındırma) ve o katmanın sunduğu en küçük çözümü uygulayın.',
    'Build errors': 'Derleme hataları',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Bir bağımlılık henüz derlenmemiş. Tüm grafiği (`npm install && npm run build`) ya da önce o bağımlılığı derleyin: tek bir paketin süzülmüş derlemesi onun bağımlılıklarını atlar.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Eksik bir kütüphane.** `extensions` içindeki hiçbir kütüphane sembolü sağlamıyor ya da onun bu platform için paketi kurulu değil: onu `crossbind add` ile ekleyin; projenin varsayılan olarak derlemediği bir platform için `-p` ile.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Sembol çakışması.** İki kütüphane aynı adı dışa aktarıyorsa tarifte bir `edits` girdisiyle birinin sembollerini yeniden adlandırın ya da o platform için seçilen kütüphaneleri değiştirin.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'Bağımlılık derlendi, ama beklenenden farklı bir `.a` adı üretti. O paketteki `export.libName` değerini denetleyin ve dosyanın `dist/.../lib/` altında bulunduğunu doğrulayın.',
    'CPU intrinsics that will not compile': "Derlenmeyen CPU intrinsic'leri",
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        '`__asm__`, `CPL_CPUID` ya da `<immintrin.h>` kullanan upstream kodunun wasm karşılığı yoktur. Onu bir `edits` girdisiyle `#ifdef __wasm__` arkasına alın:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Çok iş parçacıklı bir bağlama, atomics olmadan derlenmiş bir Rust arşivini içeri çekmiş; bu neredeyse her zaman bir Rust paketinin eski bir hazır derlemesidir. O paketin wasm çıktısını (`rustup toolchain install nightly --component rust-src` sonrasında) yeniden derleyin ya da `mt` hazır derlemesinde atomics bulunan bir sürüme güncelleyin.',
    'RuntimeError: index out of bounds during the build': 'Derleme sırasında RuntimeError: index out of bounds',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten'in kendisi bağlama sırasında belleği tüketti. Belleği `linkFlags: ['-sINITIAL_MEMORY=512MB']` ile yükseltin.",
    'configure: error: cannot find … (an autotools library)':
        'configure: error: cannot find … (bir autotools kütüphanesi)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Bir paketin `configure` derlemesi bir bağımlılığın başlık dosyasını ya da kütüphanesini bulamıyor. Bağımlılığı listeleyin ve klasörlerini `getBuildParams` içinden geçirin, örneğin `--with-x=${depPaths.x.header}`. Anahtarın bağımlılığın kısa adı olduğunu denetleyin: yanlış bir anahtarla CMake ve configure hiçbir şey söylemeden sistemin başlık dosyalarına geri döner.',
    'Code signing fails on a build utility (iOS)': 'Bir derleme aracında kod imzalama başarısız oluyor (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        "Bir upstream proje kendi aracını derleyip imzalıyor ve bir geliştirici sertifikası yok. iOS hedefleri için tarifin `getBuildParams` fonksiyonundan `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` ve `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` döndürün; libjpeg-turbo'nun tarifi SIMD kapsam aracı için bunu yapar.",
    'Binding errors': 'Binding hataları',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        "Fonksiyon JavaScript'e açılır, ama imzası köprünün tanımadığı bir tipi adlandırır; bu yüzden çağrı hata fırlatır. Ayrıntılar [binding kurallarında](/guide/cpp/#rules):",
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        '`Buffer<int>` gibi bir şablon (template) örneklemesi: önüne sade bir sınıf koyun.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        "`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` ya da `std::variant`: bir struct ya da JavaScript'e açılabilen [vector ve map'lerden](/guide/cpp/#containers) birini döndürün.",
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        "Değer olarak tutulan bir sınıfın vector'ü: `std::vector<std::shared_ptr<MyClass>>` döndürün.",
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Ad, nesnede ya da modülde yok:',
    'A method of a second base class: a class binds with its first base only.':
        "İkinci bir taban sınıfın metodu: bir sınıf yalnızca ilk tabanıyla JavaScript'e açılır.",
    'A template, or a method inherited from one.': 'Bir şablon ya da bir şablondan kalıtılan bir metot.',
    'A private member or an operator.': 'Private bir üye ya da bir operatör.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Yalnızca `.cpp` içinde ya da anonim bir namespace içinde bildirilen bir fonksiyon veya sınıf: public yüzeyin başlık dosyasında (header) olması gerekir.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        "Uygulamanın adıyla içe aktarmadığı, bir kütüphanenin başlık dosyasındaki fonksiyon: bkz. [bir kütüphanenin başlık dosyası neyi JavaScript'e açar](/guide/cpp/#imports).",
    'An overload answers with an argument error': 'Bir aşırı yükleme argüman hatasıyla yanıt veriyor',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Aşırı yüklemeler argüman sayılarına göre ayırt edilir; bu yüzden aynı sayıda argüman alan iki aşırı yüklemeden yalnızca ilk bildirilen JavaScript\'e açılır ve diğerine yönelik bir çağrı `int takes a number, got "…"` gibi bir `TypeError` fırlatır. Derleme dışarıda bıraktığı her aşırı yüklemenin adını verir: ona başka bir ad verin.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        "İki kayıt JavaScript'te aynı adı paylaşıyor. Her dil tek bir ad alanına kaydeder; bu yüzden bir başlık dosyasındaki C++ `class Counter` ile bir `.rs` içe aktarmasındaki Rust `pub struct Counter` çakışır ve sayfa başlarken durur. Taraflardan birini yeniden adlandırın. Diğer kayıt çoğu zaman beklediğiniz yerde değildir: mesajdaki adı içe aktarılan her başlık dosyasında, `.rs` dosyasında ve `cargo:` crate'inde arayın.",
    'SWIG fails to generate a binding': 'SWIG bir binding üretemiyor',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        "Bir `%feature` hatası ya da `Unable to find …`, üretilen arayüzün başlık dosyasına uymadığı anlamına gelir: `.i` dosyasını [Özel binding'ler](/guide/custom-bindings/) sayfasının gösterdiği gibi kendiniz yazın.",
    'Runtime errors': 'Çalışma zamanı hataları',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        "Yalıtım başlıklarını göndermeyen bir sunucuda çok iş parçacıklı bir derleme. COOP/COEP ekleyin; bkz. [İş parçacıkları ve worker'lar](/guide/threads/#coop-coep).",
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        '`/opfs/...` yolunu sayfa iş parçacığında bağlamak. `initNative({ useWorker: true })` kullanın.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS kapalı: `st` derlemelerinde varsayılan budur, ya da `fs: { opfs: false }` belirlenmiş. Onu `fs: { opfs: true }` ile açın ya da `/memfs/...` altına yazın.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        "C++, bekleyemeyeceği bir yerde ağa, `/opfs` altındaki bir dosyaya, bir zamanlayıcıya ya da bir promise'e ihtiyaç duydu: bir özellikte, `m.FS` içinde ya da başka bir C++ kodunun JavaScript üzerinden çağırdığı C++'ta. O işi `await` ile çağırdığınız bir fonksiyona ya da metoda taşıyın; bkz. [Bekleyen C++](/reference/bindings/cpp/#jspi).",
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        "Oturum boyunca süren `/memfs/` altına yazıldılar. Kalıcı olmaları için onları, OPFS açık bir worker'da `/opfs/<app>/` altına yazın; bkz. [Dosyalar](/guide/files/).",
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        "wasm heap'i tavanına ulaştı. `-sINITIAL_MEMORY` ya da `-sMAXIMUM_MEMORY` değerini yükseltin veya girdinin hepsini tutmak yerine akış olarak işleyin. Bellek varsayılan olarak büyür; bu yüzden bu genellikle tasarımın aynı anda fazla şey tuttuğu anlamına gelir.",
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Bir [binding kuralı](/guide/cpp/#rules) çiğnenmiş ya da çağrı `initNative()` çözümlenmeden önce yapılmış. Önce kuralları, sonra sırayı denetleyin.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "Worker modunda nesne oluşturma bir promise döndürdü. `const c = await new X(...)` yazın ve `dts: 'promise'` belirleyin. [`-sJSPI`](/reference/bindings/cpp/#jspi) ile bağlanan bir modülde `await` her yerde gerekir.",
    'Calls hang forever with useWorker: true': 'useWorker: true ile çağrılar sonsuza kadar bekliyor',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        "Ya worker hiç başlamadı (worker betiği için Network sekmesine bakın) ya da içindeki C++ bir döngüde takıldı (Sources sekmesi worker'ı gösterir).",
    'Cross-cutting symptoms': 'Katmanlar arası belirtiler',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Akışlı derleme (streaming compile) başarısız oluyor.** `wasm streaming compile failed`, ya sunucunun `.wasm` dosyasını `application/wasm` yerine `application/octet-stream` olarak sunduğu ya da `mt` ve `st` derlemelerinin karıştığı anlamına gelir: geçiş yaptıktan sonra temizleyip yeniden derleyin.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**Derleme başarılı ama hiçbir şey üretmiyor.** `platforms` ve `output` değerlerinin uyumlu bir hedef seçtiğini ve komut satırının da onu seçtiğini denetleyin.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Anında yeniden yükleme (hot reload) bir C++ değişikliğini yok sayıyor.** Geliştirme sunucusunu yeniden başlatın, sonra `nativeDir` değerinin nereyi gösterdiğini denetleyin: eklentiler tam olarak o dosyaları izler.',
    'When nothing above matches': 'Yukarıdakilerin hiçbiri uymadığında',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        '[Ön koşulları](/guide/quick-start/#prerequisites) denetleyin: tuhaf derleme hatalarının çoğu eksik bir araçtır.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        '`crossbind` komutunu `DEBUG=1` ile yeniden çalıştırın: bir hata tam mesajını, yığınını ve neden zincirini yazdırır; bu da genellikle başarısız adımın adını verir.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Sorunu yeniden üreten en küçük örneğe indirin: yalnızca hata veren bağımlılığı içeren yeni bir proje.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Hata metnini kaynakta arayın; hata mesajları, fırlatıldıkları yeri bulmaya yetecek kadar benzersizdir.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Hata yapılandırmanızdan ya da upstream kütüphaneden değil de araç zincirinin kendisinden geliyorsa bir issue açın.',
};
