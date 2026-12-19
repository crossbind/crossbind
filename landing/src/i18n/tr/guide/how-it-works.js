// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Turkish, keyed by its English.
export default {
    'How it works': 'Nasıl çalışır',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'Derlediğinizde neler çalışır: hedefler, köprüler, araç zinciri sınırı ve önbellek.',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'Derleyiciyi hiçbir zaman kendiniz çağırmazsınız; bu yüzden bir crossbind derlemesinin `crossbind build` komutundan paketleyicinizin aldığı dosyalara kadar ne yaptığını bilmek işe yarar.',
    'The pipeline': 'Derleme hattı',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**Yapılandırma.** `crossbind.config.js` okunur ve projenin listelediği uzantılarla ve `~/.crossbind/config.json` içindeki makine ayarlarıyla birleştirilir. Bağımlılıkların bağımlılıkları da gelir; biri çok iş parçacıklıysa proje `mt` derlenir.',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**Hedefler.** CLI seçenekleri hedef matrisini, bu makinenin derleyebildiği `{platform, arch, threading, output, buildType}` kombinasyonlarına daraltır.',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        "**Kütüphane.** Her hedef için C++ kodunuz CMake ya da configure ile statik bir kütüphaneye derlenir: wasm, Android ve WASI için Docker'da, iOS için Xcode üzerinden.",
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        "**Köprüler.** İçe aktarılan her başlık dosyası (header), binding'lerini kaydeden bir köprü kaynağına dönüşür; sınıfların ve fonksiyonların JavaScript'te görünmesini sağlayan budur.",
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        "**Bağlama.** Arşivler wasm modülüne ya da WASI komutuna bağlanır, bir Rust crate'inin arşivi hazırlanır, iOS'ta ise Xcode derlemenin listelediği arşivleri bağlar.",
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**Yükleyici.** Çalışma ortamının JavaScript yükleyicisi ikili dosyanın yanına yazılır.',
    'Targets are the unit of work': 'İş birimi hedeftir',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        "Yapılandırmadan sonraki her şey hedef başınadır ve hedef her dosya adında yer alır: `myapp-wasm-wasm32-st-release.browser.js`; platform, mimari, runtime, derleme türü ve çalışma ortamıdır. Böylece `st` ve `mt` derlemeleri karışmaz; onları tek bir bundle'da karıştırmak da açıkça hata verir.",
    'The JavaScript runtime layer': 'JavaScript çalışma zamanı katmanı',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        "Yükleyici, her ortam için küçük bir adaptörü olan tek bir çekirdektir: dosyaların nasıl bulunduğu (tarayıcıda URL'ler, Node.js'te ve edge'de dosya sistemi), tarayıcıda OPFS ve dosya bağlama ile bir worker'a giden köprü. Böylece `initNative()` her yerde aynı davranır.",
    'Where the toolchain lives': 'Araç zinciri nerede çalışır',
    Target: 'Hedef',
    'Runs in': 'Çalıştığı yer',
    Needs: 'Gerekenler',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'digest ile sabitlenmiş Docker imajı',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker ya da yapılandırılmışsa yerel bir wasi-sdk',
    'Docker or wasi-sdk 34+': 'Docker ya da wasi-sdk 34+',
    iOS: 'iOS',
    'the host': 'host makine',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        "platformunkinin yanında Rust'ın araç imajı; iOS ve macOS için ana makine",
    'Docker; on a Mac, the cargo toolchain': "Docker; bir Mac'te cargo araç zinciri",
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker projenin workspace kökünü görür: yukarı doğru, `pnpm-workspace.yaml` dosyası ya da `workspaces` alanı olan bir `package.json` içeren en yakın klasörü, böyle bir klasör yoksa proje klasörünü. Bu kökün dışından bağlanan her paketi de salt okunur olarak görür.',
    'Cache and rebuilds': 'Önbellek ve yeniden derlemeler',
    Path: 'Yol',
    'What it holds': 'Ne tutar',
    'Safe to delete': 'Silinebilir mi',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'derleme önbelleği: CMake çıktısı, projenin kendi arşivi, üretilmiş köprüler, üretilmiş tipler',
    'yes; the next build remakes it': 'evet; sonraki derleme onu yeniden üretir',
    "a library's static archive and headers, which other packages link against":
        'bir kütüphanenin statik arşivi ve başlık dosyaları; diğer paketler bunlara bağlanır',
    'yes, but dependents must rebuild': 'evet, ama ona bağımlı olanlar yeniden derlenmeli',
    'what your app loads': 'uygulamanızın yüklediği şey',
    yes: 'evet',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        'Çıktısı kaynaklardan yeniyse derleme atlanır. Geliştirmede paketleyici eklentileri bir `.h` ya da `.cpp` dosyası değiştiğinde yeniden derler.',
    'When a change is not picked up': 'Bir değişiklik algılanmadığında',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'Önce geliştirme sunucusunu yeniden başlatın. Eskimiş bir çıktı neredeyse her zaman kaynağın çıktıdan eski olduğu ya da `nativeDir` değerinin sandığınız yeri göstermediği anlamına gelir.',
    'The override hierarchy': 'Geçersiz kılma hiyerarşisi',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'Derlemenin yaptığını değiştirmek için işinizi gören **en üst** katmanı kullanın: katman ne kadar üstteyse derlemenin o kadar azı size kalır.',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'Hangi hedeflerin derleneceğini daraltın: `target.{platform, arch, runtime, buildType}`.',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'Derleyici ve bağlayıcı seçenekleri: `compileFlags` ve `linkFlags` bir liste ya da hedefe göre değer döndüren bir fonksiyon alır.',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'Proje genelinde: `extensions`, `overrides`, `without`, `platforms`, `output`.',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        "Paket yazımı: `library.recipe` hook'ları; kaynak indirme, yamalar, derleme parametreleri, ek kütüphaneler.",
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'Makine genelinde: çalıştırıcı (runner), Xcode ekibi ve yerel wasi-sdk için `~/.crossbind/config.json`.',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        'Birinci ile üçüncü katmanlar [Yapılandırma](/reference/config/crossbind-config/) sayfasında, dördüncüsü [Paket yayınlamak](/guide/publishing-a-library/#build-hooks) sayfasında. Her katmanın tamamı: [Geçersiz kılma noktaları](/reference/config/overrides/).',
};
