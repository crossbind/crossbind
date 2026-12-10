// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Turkish, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Projenin native kodunu her platform, mimari ve çalışma zamanı için derler.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` projenin native kodunu derler. Paketleyici eklentileri ve React Native onu sizin için çalıştırır.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` ya da bu makinenin masaüstü platformu için `host`.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` ve `ios`; masaüstü platformları yalnızca adları verildiğinde derlenir',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` ya da `x64`.',
    'every arch but `wasm64`': '`wasm64` dışındaki her mimari',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (tek iş parçacıklı) ya da `mt` (çok iş parçacıklı).',
    both: 'ikisi de',
    '`release` or `debug`.': '`release` ya da `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Üretilecek ikililer: `browser`, `edge`, `node`, `native`, `wasi`, `http` ya da `app`. Aşağıya bakın.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` içindeki `target.runtimeEnv`; o yoksa yalnızca arşivler',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '`all` ile tüm bağımlılıkları ya da adı verilenleri (virgülle ayrılmış) kaynaktan `.crossbind/deps/` içine derler. `CROSSBIND_REBUILD_DEPS` de aynısını yapar.',
    'the prebuilt dependencies': 'hazır bağımlılıklar',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        "Ayrıca uygulamanın JavaScript'inin içe aktardıklarını bir `browser` modülünde JavaScript'e açar ve deneme alanı gibi içe aktarmalarını kendisi çözümleyen bir sayfa için `browser/imports.json` yazar. Bir paketleyiciyle bunu eklenti yapar.",
    'a `browser` module binds only the headers in `paths.native`':
        "bir `browser` modülü yalnızca `paths.native` içindeki başlık dosyalarını (header) JavaScript'e açar",
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        "Liste alan bir seçenek virgül ya da tekrar kabul eder: `-p darwin,linux` ya da `-p darwin -p linux`. Her kombinasyon yoktur: `android`, `ios` ve masaüstü platformları yalnızca `mt` derlenir, `wasi` ve `edge` tek iş parçacıklıdır, `ios` ve `darwin` ise yalnızca bir Mac'te derlenir (başka yerde atlanır).",
    'What `-e` makes on each platform:': '`-e` her platformda ne üretir:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '`wasm` üzerinde: `browser`, `edge` ve `node` her biri bir modül ve onun yükleyicisini üretir.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Bir masaüstü platformunda: `node` bir Node-API eklentisi, `native` bir program üretir.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '`wasi` üzerinde: `wasi` bir komut, `http` bir wasi:http bileşeni üretir.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Herhangi bir uygulama platformunda: `app`, uygulamayı sayfası olmadan üretir; sayfayı `app build` ekler. Bu, `darwin`, `linux` ve `win32` üzerinde uygulamanın kendisi, `ios` ve `android` üzerinde ise bir Xcode ya da Gradle projesidir.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android ve iOS başka değer almaz: onların arşivlerini React Native bağlar.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Daha fazlası: [Tarayıcı](/guide/browser/), [Node.js](/guide/node/) ve [Programlar](/guide/executables/).',
    '**What it touches:**': '**Neye dokunur:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        "Her adım sabitlenmiş araç zinciri imajının bir container'ında ya da [Uzak derlemeler](/guide/remote-builds/) onu nereye gönderiyorsa orada çalışır. `ios` ve `darwin`, Mac'te Xcode ile derlenir.",
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        "`.crossbind/` içindeki önbelleği, çıktı klasörünü (`paths.output`, varsayılan olarak `.crossbind/build`) ve `~/.crossbind/cache/` içindeki ortak önbellekleri yazar; ortak önbellekler hiçbir derleme çalışmıyorken silinebilir, sonrasında bir `DOCKER_EXEC` container'ı yeniden oluşturulur.",
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        "Conan paketleri ya da crate'leri olan bir proje, yapılandırmasının yanına `conan.lock` ve `crossbind.cargo.lock` dosyalarını alır.",
    'It downloads the crates, Conan packages and sources a build needs.':
        "Bir derlemenin ihtiyaç duyduğu crate'leri, Conan paketlerini ve kaynakları indirir.",
};
