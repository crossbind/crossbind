// The guide's "How it works" page (src/guide/pages/architecture.js) in Turkish, keyed by its English.
export default {
    'How it works':
        'Nasıl çalışır',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Derlediğinizde neler çalışır: hedefler, köprüler, araç zinciri sınırı ve önbellek.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Derleyiciyi hiçbir zaman kendiniz çağırmazsınız; bu yüzden bir crossbind derlemesinin `crossbind build` komutundan paketleyicinizin aldığı dosyalara kadar ne yaptığını bilmek işe yarar.',
    'The pipeline':
        'Derleme hattı',
    '**Config.** `crossbind.config.js` is read and merged with `crossbind.build.js` (packages only) and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Yapılandırma.** `crossbind.config.js` okunur ve `crossbind.build.js` (yalnızca paketlerde) ile `~/.crossbind/config.json` içindeki makine ayarlarıyla birleştirilir. Bağımlılıkların bağımlılıkları da gelir; biri çok iş parçacıklıysa proje `mt` derlenir.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, runtime, runtimeEnv, buildType}` combinations this machine can build.':
        '**Hedefler.** CLI seçenekleri hedef matrisini, bu makinenin derleyebildiği `{platform, arch, runtime, runtimeEnv, buildType}` kombinasyonlarına daraltır.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        "**Kütüphane.** Her hedef için C++ kodunuz CMake ya da configure ile statik bir kütüphaneye derlenir: wasm, Android ve WASI için Docker'da, iOS için Xcode üzerinden.",
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        "**Köprüler.** İçe aktarılan her başlık dosyası (header), binding'lerini kaydeden bir köprü kaynağına dönüşür; sınıfların ve fonksiyonların JavaScript'te görünmesini sağlayan budur.",
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and the iOS slices become an xcframework.":
        "**Bağlama.** Arşivler wasm modülüne ya da WASI komutuna bağlanır, bir Rust crate'inin arşivi hazırlanır ve iOS dilimleri bir xcframework olur.",
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Yükleyici.** Çalışma ortamının JavaScript yükleyicisi ikili dosyanın yanına yazılır.',
    'Targets are the unit of work':
        'İş birimi hedeftir',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        "Yapılandırmadan sonraki her şey hedef başınadır ve hedef her dosya adında yer alır: `myapp-wasm-wasm32-st-release.browser.js`; platform, mimari, runtime, derleme türü ve çalışma ortamıdır. Böylece `st` ve `mt` derlemeleri karışmaz; onları tek bir bundle'da karıştırmak da açıkça hata verir.",
    'The JavaScript runtime layer':
        'JavaScript çalışma zamanı katmanı',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        "Yükleyici, her ortam için küçük bir adaptörü olan tek bir çekirdektir: dosyaların nasıl bulunduğu (tarayıcıda URL'ler, Node.js'te ve edge'de dosya sistemi), tarayıcıda OPFS ve dosya bağlama ile bir worker'a giden köprü. Böylece `initNative()` her yerde aynı davranır.",
    'Where the toolchain lives':
        'Araç zinciri nerede çalışır',
    'Target':
        'Hedef',
    'Runs in':
        'Çalıştığı yer',
    'Needs':
        'Gerekenler',
    'wasm, Android':
        'wasm, Android',
    'the digest-pinned Docker image':
        'digest ile sabitlenmiş Docker imajı',
    'Docker':
        'Docker',
    'WASI':
        'WASI',
    'Docker, or a local wasi-sdk when configured':
        'Docker ya da yapılandırılmışsa yerel bir wasi-sdk',
    'Docker or wasi-sdk 34+':
        'Docker ya da wasi-sdk 34+',
    'iOS':
        'iOS',
    'the host':
        'host makine',
    'macOS, Xcode, CocoaPods':
        'macOS, Xcode, CocoaPods',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        "platformunkinin yanında Rust'ın araç imajı; iOS ve macOS için ana makine",
    'Docker; on a Mac, the cargo toolchain':
        "Docker; bir Mac'te cargo araç zinciri",
    'Docker sees nothing above the project folder; in a monorepo, set `paths.base` ([Configuration](/guide/configuration/#paths)).':
        "Docker proje klasörünün üstündeki hiçbir şeyi görmez; bir monorepo'da `paths.base` belirleyin ([Yapılandırma](/guide/configuration/#paths)).",
    'Cache and rebuilds':
        'Önbellek ve yeniden derlemeler',
    'Path':
        'Yol',
    'What it holds':
        'Ne tutar',
    'Safe to delete':
        'Silinebilir mi',
    'build cache: CMake output, generated bridges, generated types':
        'derleme önbelleği: CMake çıktısı, üretilmiş köprüler, üretilmiş tipler',
    'yes; the next build remakes it':
        'evet; sonraki derleme onu yeniden üretir',
    'the static library and headers other packages link against':
        'diğer paketlerin bağlandığı statik kütüphane ve başlık dosyaları',
    'yes, but dependents must rebuild':
        'evet, ama ona bağımlı olanlar yeniden derlenmeli',
    'what your app loads':
        'uygulamanızın yüklediği şey',
    'yes':
        'evet',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Çıktısı kaynaklardan yeniyse derleme atlanır. Geliştirmede paketleyici eklentileri bir `.h` ya da `.cpp` dosyası değiştiğinde yeniden derler.',
    'When a change is not picked up':
        'Bir değişiklik algılanmadığında',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `paths.native` does not point where you think it does.':
        'Önce geliştirme sunucusunu yeniden başlatın. Eskimiş bir çıktı neredeyse her zaman kaynağın çıktıdan eski olduğu ya da `paths.native` değerinin sandığınız yeri göstermediği anlamına gelir.',
    'The override hierarchy':
        'Geçersiz kılma hiyerarşisi',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Derlemenin yaptığını değiştirmek için işinizi gören **en üst** katmanı kullanın: katman ne kadar üstteyse derlemenin o kadar azı size kalır.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Hangi hedeflerin derleneceğini daraltın: `target.{platform, arch, runtime, buildType}`.',
    'Per-target flags and data, declaratively: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.':
        'Hedef başına bayraklar ve veriler, bildirimsel olarak: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.',
    'Project-wide: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.':
        'Proje genelinde: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.',
    'Package authoring: `crossbind.build.js` hooks - source fetch, patches, build parameters, extra libs.':
        "Paket yazımı: `crossbind.build.js` hook'ları; kaynak indirme, yamalar, derleme parametreleri, ek kütüphaneler.",
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Makine genelinde: çalıştırıcı (runner), Xcode ekibi ve yerel wasi-sdk için `~/.crossbind/config.json`.',
    'Layers one to three are in [Configuration](/guide/configuration/), the fourth in [Publishing packages](/guide/publishing/#build-hooks). Every layer in full: [overrides.md](https://github.com/crossbind/crossbind/blob/main/docs/api/overrides.md).':
        'Birinci ile üçüncü arasındaki katmanlar [Yapılandırma](/guide/configuration/), dördüncüsü [Paket yayınlamak](/guide/publishing/#build-hooks) sayfasındadır. Her katmanın tamamı: [overrides.md](https://github.com/crossbind/crossbind/blob/main/docs/api/overrides.md).',
};
