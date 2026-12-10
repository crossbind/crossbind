// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Turkish, keyed by its English.
export default {
    'Build state and targets': 'Derleme durumu ve hedefler',
    'The state and target objects a build hook receives, and every built-in target.':
        "Bir derleme hook'unun aldığı state ve target nesneleri ve her yerleşik hedef.",
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        "Bir `crossbind.build.js` hook'u bir `state` nesnesi ve bir `target` nesnesi alır. Bu sayfa ikisinin de her anahtarını ve yerleşik hedefleri listeler.",
    'The state object': 'state nesnesi',
    'state.config (the resolved configuration)': 'state.config (çözülmüş yapılandırma)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        '`src/state/loadConfig.js` içindeki `loadConfig()` fonksiyonunun çıktısı. Her anahtar:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:':
        'Derlemeler arasında `.crossbind/cache.json` içinde saklanır:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer`, bir hedefin yeniden derlenip derlenmeyeceğine karar vermek için mtime değerini bu önbelleğe göre denetler.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Derleme, `cache.json` dosyasının yanı sıra çıktılarının yanına parmak izi dosyaları yazar ve bir uyuşmazlığı, çıktı var olsa bile önbellekte bulunmama olarak kabul eder:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        "Bridge kütüphanesinin köprü dosyası kümesi (adlar + içerikler ve her köprünün `.key` değeri: başlık dosyası dahil, neyden üretildiğinin hash'i); böylece daha küçük bir köprü kümesinden ya da o zamandan beri değişmiş bir başlık dosyasından derlenen bir kütüphane sonraki derlemeleri karşılayamaz.",
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        'Yapılandırmanın `emccFlags` değeri; derleme zamanı durumunu da (`CROSSBIND_JSPI`) besler.',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        "Son bağlamanın girdileri: çözülmüş `emccFlags`, her arşivin boyutu+mtime değeriyle kütüphane listesi, ön yüklenen veri eşlemesi, çıktıya paketlenen çalışma zamanı dosyaları (`assets/js-runtime` + `assets/cpp-runtime`, içerik hash'iyle) ve bağlama düzeni (hangi arşivlerin `--whole-archive` ile bağlandığı; böylece `export.wholeArchive` değerini değiştirmek otomatik olarak yeniden bağlar).",
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Böylece `emccFlags` değerini değiştirmek, bir `.h` içe aktarması eklemek ya da kaldırmak, bir bağımlılık paketini yeniden derlemek ya da crossbind çalışma zamanını düzenlemek, `.crossbind` temizlenmeden kendiliğinden yeniden bağlar. `crossbind build` var olan bir dist dosyasında da durmaz: kararı bağlama parmak izi verir, silinmiş bir dist de yeni bir bağlamayı zorlar. `.crossbind` klasörünü yalnızca araç zincirinin kendisi değiştiğinde (Docker imajı ya da emsdk) temizleyin.',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        '`~/.crossbind/config.json` dosyasından yüklenir ve `core/crossbind/src/utils/systemKeys.js` içindeki varsayılanlarla birleştirilir:',
    'The target object': 'target nesnesi',
    'A single entry from `state.targets[]`. Every key:': '`state.targets[]` içinden tek bir girdi. Her anahtar:',
    'The 32 built-in targets': '32 yerleşik hedef',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        '`core/crossbind/src/utils/targets.js` dosyasından (tek kaynak; state ve wasi bin çalıştırıcısı ikisi de onu okur):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        "**mt'nin `edge` runtimeEnv'i yoktur.** Edge çalışma zamanları (Cloudflare Workers, Deno Deploy) Web Workers / SharedArrayBuffer sunmaz. Bkz. [Edge](/guide/edge/#limits).",
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; aynı eksenler)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Yukarıdaki wasm32 ile aynı biçimde, ama `arch: 'wasm64'`. 4GB'tan büyük doğrusal belleğe ihtiyaç duyduğunuzda kullanılır. Tarayıcı desteği kısmidir (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        "**Tek modüllü derlemeler** (`wasm32-wasip3`): `wasi` aynı arşivlerden bir komut, `http` de bir HTTP bileşeni (bir `wasi:http/handler` dışa aktarımı) üretir; ikisi de bir JS host'unda değil, wasmtime gibi bir WASI çalışma zamanında çalışır. Bkz. [Programlar ve WASI](/guide/executables/#wasi).",
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android her zaman `mt` olur.** Tek iş parçacıklı bir varyantı yoktur. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        "**iOS her zaman `mt` olur.** Tek iş parçacıklı bir varyantı yoktur. iOS dağıtım hedefi 15.1 (Xcode 27, 15.0'ın altında hiçbir şey kabul etmez; React Native'in alt sınırı 15.1'dir); bitcode gömülü.",
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        '`targetSpecs[]` girdileri yapılandırma sayfasında: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Bir hook yazarken ne yapacağınız',
    'You want to': 'Ne istiyorsunuz',
    'Use this': 'Bunu kullanın',
    'Read which target is being built': 'Hangi hedefin derlendiğini okumak',
    'Find where source code is': 'Kaynak kodun nerede olduğunu bulmak',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (çıkarılan upstream kaynaklar buraya gelir)',
    'Find where artifacts go': 'Çıktıların nereye gittiğini bulmak',
    "Find a dep's installed headers/libs": 'Bir bağımlılığın kurulu başlık dosyalarını/kütüphanelerini bulmak',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Bir tarif derlemesine CMake yapılandırma bayrağı (`-D…`) eklemek',
    '`getBuildParams` return value': '`getBuildParams` dönüş değeri',
    'Add a compiler flag to the sources crossbind compiles itself':
        "crossbind'ın kendisinin derlediği kaynaklara bir derleyici bayrağı eklemek",
    'Add an emcc flag': 'Bir emcc bayrağı eklemek',
    'Inject env to the running Wasm': "Çalışan Wasm'a ortam değişkeni vermek",
    'Patch upstream source': 'Upstream kaynağı yamalamak',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        "`crossbind.build.js` içinde `replaceList` ya da `sourceReplaceList(target, depPaths)` hook'u",
    'Bundle data files into the .data preload': 'Veri dosyalarını .data ön yüklemesine paketlemek',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` ya da platform varyantında `data: {}`',
    'Run something before cmake': "cmake'ten önce bir şey çalıştırmak",
};
