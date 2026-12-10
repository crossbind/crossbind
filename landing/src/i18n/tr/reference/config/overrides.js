// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Turkish, keyed by its English.
export default {
    'Override points': 'Geçersiz kılma noktaları',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Bir derlemenin değiştirilebileceği on altı yer, en az müdahale edenden en çok müdahale edene, ve değiştirdikleri varsayılanlar.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind her derleme bayrağı, ortam değişkeni, yol ve araç zinciri için bir varsayılan seçer. Bunlar, birini değiştirmek için en az müdahale edenden en çok müdahale edene beş katmandaki on altı yerdir; işi gören en az müdahale edenle başlayın.',
    'Layer 1: Target filter (narrow the build matrix)': 'Katman 1: Hedef filtresi (derleme matrisini daraltmak)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Hangi yerleşik hedeflerin derleneceğini kısıtlar. Hiçbir varsayılanı değiştirmez; ihtiyacınız olmayan hedefleri atlar.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Buna **önce** ne zaman başvurulur: daha hızlı yayın için (dahili bir Node aracı için iOS derlemeyin) ya da paket başına bir derlemeyi kısıtlamak için (yalnızca wasm olan bir paketin ios/android varyantları tanımlaması için bir neden yoktur).',
    'Layer 2: Per-target declarative overrides': 'Katman 2: Hedef başına bildirimsel geçersiz kılmalar',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        "Eşleşen hedefler için crossbind'ın kendi CMakeLists'iyle derlediği kaynaklara (native kaynaklarınız ve üretilen binding'ler) derleyici bayrakları ekler. Bağımlılıklardan gelen girdiler de eklenir. Bir upstream kütüphane için CMake yapılandırma bayrakları (`-D…`) onun tarifinin `getBuildParams` fonksiyonuna aittir (#11); `specs.cmake` altındaki bir dizi reddedilir.",
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.':
        'emcc komutuna `-s` / `-O` bayrakları ekler. Yalnızca wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Çalışan modülün ortam değişkenleri. Bir değer `(state, target)` alan saf bir fonksiyon olabilir; crossbind onu ortamı okuduğu her yerde çağırır ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)). Bir değerdeki `_CROSSBIND_DATA_PATH_` çalışma zamanındaki veri klasörüne dönüşür. `crossbind.config.js` dosyasında üst düzey bir `env` yoktur.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Veri dosyalarını `.data` ön yüklemesine paketler.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Belirli `.a` adlarını bağlama satırından çıkarır. Bir upstream kütüphane başka bir dolaylı bağımlılıkla çakıştığında kullanın.',
    'Layer 3: crossbind.config.js global': 'Katman 3: crossbind.config.js genel ayarları',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Varsayılan "bu hedef derlenebilir mi?" denetimini geçersiz kılar (varsayılan: hedefin çıktı ikili dosyası zaten varsa true döndürür). CI alt kümelerinde ağır hedefleri atlamak için kullanışlıdır.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without ve overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions`, projenin neyle derlendiğini listeler: kütüphaneler, paket kaynakları, diller ve bir uygulamanın uzantıları; her biri seçenekleriyle çağrılır, örneğin `gdal({ features: ['jpeg2000'] })` ([Bağımlılık grafiği](/reference/extension-api/libraries/#the-graph)). Bir kütüphanenin platform paketleri `package.json` dosyalarının verdiği sırayla bağlanır (ADR-0002'ye göre pnpm topolojik sırası); grafikteki `target.runtime` değeri `'mt'` olan bir kütüphane sizi otomatik olarak `mt` yapar.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` grafiğin getireceği bir kütüphaneyi ya da uzantıyı dışarıda bırakır, `overrides: { proj: { getBuildParams } }` ise bir kütüphaneyi başka bayraklarla kaynaktan yeniden derler ([Derlemeyi özelleştirmek](/guide/customizing-a-build/)). İkisi de yalnızca derlenen projede okunur.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        "Projenin varsayılanı yerine özel bir `CMakeLists.txt` dosyasını gösterir. Nadiren gerekir: crossbind'ın birlikte gelen CMakeLists'i neredeyse her projede çalışır.",
    'Layer 4: crossbind.build.js hooks (package authors only)':
        "Katman 4: crossbind.build.js hook'ları (yalnızca paket yazarları)",
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Bunlar, `extensions/` içindeki, bir upstream kütüphaneyi saran kütüphane ailelerinin yazarları içindir. Onları kullanan uygulamalar `crossbind.build.js` yazmaz.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        "Kaynağın edinilmesi: CLI bu URL'deki tarball'ı indirir ve çıkarır.",
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "`cmake configure` komutuna (ya da `buildType: 'configure'` ise varsayılanı `./configure` olan `configureProgram` komutuna) eklenen bayrakları döndürür. Geçerli `target` değerini, bu hedefin bağımlılık yollarını (`depPaths.<libName>.header`, `.lib`), kütüphane uzantısını (Android'de `'so'`, diğer yerlerde `'a'`) ve hedefin derleme dizinini alır.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        '`dependencies` ile zaten bağlananların ötesinde bağlama satırına eklenecek ek kütüphaneleri döndürür.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Derleme zamanı ortam değişkenleri (string olarak CFLAGS, CXXFLAGS, LDFLAGS). Çalışma zamanı için olan `targetSpecs[].specs.env` (#4) ile farklıdır.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] ya da sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        "Upstream kaynağı regex ile yamalar. Upstream kütüphanede hedefiniz için derlenmeyen CPU intrinsic'leri, ham işaretçiler ya da platforma özgü assembly bulunduğunda kullanın.",
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        "Gerçek örnek: gdal-wasm bunu CPU intrinsic'lerini koşula bağlamak için, curl-wasm da soket çağrılarını `emscripten_fetch` ile değiştirmek için kullanır.",
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` çıkarılan kaynağı her hedef için bir kez yamalar. `sourceReplaceList` ise bir `configure` derlemesinde hedef başına, kaynağın hedefe ait kopyasında çalışır.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Sabitlenmiş sürümde olmayan bir upstream düzeltmesi ise upstream'in yayınladığı birleşik diff olarak `patches` içine yazılır: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. `replaceList` öncesinde `git apply` ile uygulanır; uygulanamayan bir yama derlemeyi durdurur ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'cmake configure öncesinde kabuk komutları çalıştırır (örneğin autotools projeleri için `autoreconf -fi`).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        "`copyToSource`, configure öncesinde derleme dizinine dosyalar ekler (gdal'ın bağlayıcı ipucu olan empty.cpp dosyası). `copyToDist`, çıktıların yanında ek dosyalar gönderir (openssl'in cacert.pem dosyası).",
    'Layer 5: System (machine-wide)': 'Katman 5: Sistem (makine genelinde)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: makine genelindeki anahtarlar',
    'Required for iOS device builds (not the simulator).':
        'iOS cihaz derlemeleri için gereklidir (simülatör için değil).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        "Bu makinenin, bir Android uygulamasının release derlemesini ve bundle'ını imzalayan yükleme anahtarı; onu `crossbind app key upload` ayarlar ([Yükleme anahtarı](/guide/google-play/#upload-key)). Ortam: `CROSSBIND_ANDROID_KEYSTORE`.",
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Yükleme anahtarının `ANDROID_KEYSTORE` içindeki takma adı. Ortam: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        "`crossbind app store --send` ve `crossbind app release` komutlarının App Store Connect'e ulaştığı, yüklemelerin Xcode'un hesabı yerine onunla gittiği ve Apple'ın bir macOS uygulamasını onunla notarize ettiği bir App Store Connect API anahtarının `.p8` dosyası ([Bir macOS uygulamasını imzalamak](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` onun tam yolunu saklar ve anahtarın kendi metnini reddeder. Ortam: `CROSSBIND_APPLE_API_KEY`.",
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        "Anahtarın ID'si; dosyanın adı `AuthKey_<key id>.p8` biçimindeyse addan alınır. Ortam: `CROSSBIND_APPLE_API_KEY_ID`.",
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        "Anahtarın, App Store Connect'in anahtarlarının üstünde gösterdiği issuer ID'si. Ortam: `CROSSBIND_APPLE_API_ISSUER`.",
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Araç zinciri adımlarının nerede çalışacağı. `'DOCKER_EXEC'` kendiniz oluşturduğunuz uzun ömürlü bir container'ı yeniden kullanır. crossbind hiçbir zaman bir tane oluşturmaz; container yoksa ya da yanlışsa tam `docker run` komutunu, adı ve iki bağlamayı yazdırır. `'LOCAL'` Docker'ı atlar ve her araç zincirinin kurulu olmasını gerektirir. `'REMOTE'` her imajın adımlarını aşağıdaki kilidi beklemeden o imajın çalıştırıcısına gönderir ve imajının adresi olmayan bir adımı durdurur ([Uzak derlemeler](/guide/remote-builds/)). Bir Mac'te `@crossbind/bridge-tools`, Android'inki dışındaki her köprüyü her çalıştırıcı altında üretir; bu yüzden Xcode'un derlediği bir macOS ya da iOS derlemesi yalnızca Mac'te çalışır. İki Docker çalıştırıcısında da aynı anda çalışan derlemeler, container'ları Docker VM'inin belleğini paylaştığı için birer birer derlenir; bekleyen bir derleme bunu söyler ve `~/.crossbind/docker-compile.lock` dosyasını adlandırır. Ortam: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        '`RUNNER=REMOTE` altında o imajın çalıştırıcısının adresi. Belirteci yalnızca ortamdaki `CROSSBIND_TOKEN_<IMAGE>` değişkeninden gelir. Ortam: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        '`RUNNER=REMOTE` altında kendi adresi olmayan her imajın çalıştırıcısı; belirteci `CROSSBIND_TOKEN` değişkeninden gelir. Ortam: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        "Derleme imajlarının çekileceği bir registry ön eki, örneğin `registry.example.dev/crossbind`. crossbind sürüm digest'ini ekler, böylece derlemeler yeniden üretilebilir kalır. Ortam: `CROSSBIND_REGISTRY_MIRROR`.",
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        "wasm ve wasi derlemeleri için sabitlenmiş imaj yerine kullanılacak imaj. Sürüm digest'i olmayan bir referans yeniden üretilebilirlik güvencesini kaybeder. Ortam: `CROSSBIND_IMAGE_WEB`.",
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Aynısı, android derlemeleri için. Ortam: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Aynısı, android-app imajında derlenen ve paketlenen Android uygulamaları için. Ortam: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        "Yalnızca ortam değişkeni. O imajın derlemelerinin, birini denemek için Rust'ın araç imajı olarak bağladığı, bu makinenin Docker'ındaki bir imaj. Yeniden üretilebilirlik güvencesini kaybeder. Bir imajı bağlamak Docker Engine 28 ya da sonrasını gerektirir.",
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Bunlar makinedeki her crossbind projesine uygulanır. Az kullanın: projeyle birlikte taşınmazlar.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        "`~/.crossbind/`, crossbind'ın makinede tuttuğu geri kalan her şeyi saklar: crossbind cloud oturumu (`credentials.json`), Android yükleme anahtarı (`keys/`), Android'in debug anahtarı (`android/`) ve Windows'ta uzantıların secret'ları (`secrets/`). crossbind'ın yeniden indirdiği ya da yeniden derlediği şeyler (crate'ler, Conan paketleri, Hermes, Gradle'ın önbellekleri) `~/.crossbind/cache/` içindedir; bu klasör hiçbir derleme çalışmıyorken silinebilir. Önceki sürümler ayarları `~/.crossbind.json` içinde, önbelleklerini de doğrudan `~/.crossbind/` içinde tutuyordu; bunlardan birinden yükseltmeden sonraki ilk çalıştırma ayarları `~/.crossbind/config.json` dosyasına taşır ve o önbellekleri siler; derlemeler onları ardından `cache/` içine yeniden indirir. Bir `RUNNER=DOCKER_EXEC` container'ı `cache/` klasörünün bölümlerini bağlar: yükseltmeden sonra ve `cache/` klasörünü sildikten sonra onu yeniden oluşturun.",
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        "Yalnızca ortamda ayarlanan `CROSSBIND_SCCACHE=1`, her C, C++, Objective-C ve Objective-C++ derlemesini [sccache](https://github.com/mozilla/sccache) üzerinden geçirir; sccache'i kendi `SCCACHE_*` değişkenleri bir önbelleğe yönlendirir: varsayılan olarak bir klasör ya da `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` ve `AWS_*` anahtarlarıyla S3 ve R2.",
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        "Bir wasm derlemesi onsuz derlenir: sccache emscripten'in derlemelerinin hiçbirini önbelleğe alamaz.",
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        "crossbind, hedefin platformunu ve mimarisini sccache'in her anahtara kattığı `SCCACHE_C_CUSTOM_CACHE_BUSTER` değerine ekler, çünkü Windows imajının derleyicileri hedeflerini kendi adlarından alır.",
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        "Bir Mac'te sccache `PATH` üzerinde olmalıdır (`brew install sccache`). Docker derlemeleri, 1.0.21 imaj ailesinden itibaren imajın kendi sccache'ini çalıştırır ve ayarları adlarıyla alır, böylece hiçbir anahtar komut satırında durmaz; `SCCACHE_DIR` bağlanır ve `DOCKER_EXEC` altında proje içinde olmalıdır.",
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` bunu reddeder, çünkü çalıştırıcının önbelleğinizin anahtarlarına ihtiyacı olurdu.',
    'Defaults reference': 'Varsayılanlar referansı',
    'Emscripten flags (always-on, set by buildWasm.js)':
        'Emscripten bayrakları (her zaman açık, buildWasm.js tarafından ayarlanır)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 dokunmayın, ✅ geçersiz kılmak güvenli, ⚠️ yalnızca verilen nedenle değiştirin.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: en yüksek optimizasyon. Bir kod üretimi sorununu ayıklamıyorsanız dokunmayın.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: optimizasyon yok.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: SIMD128 komut kümesi.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, yalnızca wasm64: bir bayrakla değil, `target.arch` ile ayarlanan 64 bit bellek.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        "✅ **`-sSTACK_SIZE=1MB`** (debug'da `-sSTACK_OVERFLOW_CHECK=1` ile birlikte), bağlama Rust içerdiğinde: Rust kodu için yığın; bir C++ derlemesi Emscripten'in 64KB'ını korur. Yapılandırmadaki bir boyut önceliklidir (aşağıda `STACK_SIZE` bölümüne bakın).",
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        "✅ **`-pthread`** ve **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, yalnızca mt: en fazla 2 worker'lık bir iş parçacığı havuzu; `hardwareConcurrency` bulunmayan yerde 1. `PTHREAD_POOL_SIZE` ayarlanabilir (aşağıya bakın).",
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, yalnızca mt: havuzun tuttuğundan fazla pthread istendiğinde durdurur; büyüme yok. Yalnızca kodunuz sınırsız iş parçacığı başlatıyorsa `1` (uyar ve büyü) ya da `0` (sessizce büyü) değerine düşürün.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, her zaman: embind binding kütüphanesi. Zorunlu.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, yalnızca Bridge arşivi: embind kayıtlarını (statik başlatıcılar) canlı tutar. Uygulamada `export.wholeArchive: true` eski, tüm arşivleri bütünüyle bağlayan düzeni geri getirir; bir kütüphane aynısını kendi yapılandırmasında bildirebilir.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, her zaman: Wasm EH üzerinden C++ istisnaları. `throw` çalışması için zorunlu.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.': '🔒 **`-sWASM=1`**, her zaman: asm.js değil, wasm çıktısı.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        "🔒 **`-sMODULARIZE=1`**, her zaman: crossbind'ın paketlemesinin dayandığı ES modülü sarmalayıcısı.",
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, her zaman: `eval` ya da `new Function` yok. Katı bir Content Security Policy altında zorunlu.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, her zaman: fonksiyon tablosu boyutu. "Cannot enlarge function table" hatasında artırın.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, her zaman: yığın (heap) çalışma zamanında büyür. Kapatmayın.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        "🔒 **`-sFORCE_FILESYSTEM=1`**, her zaman: crossbind'ın fs bağdaştırıcılarının dayandığı dosya sistemini her zaman dahil eder.",
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        "🔒 **`-sWASMFS`**, browser ve node: OPFS'in dayandığı yeni dosya sistemi arka ucu.",
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: ana makinedeki bir dosyada `fsync` ve `fdatasync`, WasmFS'in Node arka ucunda tuzağa düşmek (trap) yerine başarılı olur.",
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        "🔒 **`-sEXPORT_NAME=Module2`**, her zaman: crossbind'ın paketlemesinin dayandığı JavaScript ad alanı.",
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13, desteklenen her motor için WebAssembly BigInt entegrasyonunu etkinleştirir. Bu yüzden crossbind, kullanımdan kaldırılmış `WASM_BIGINT` ayarını geçirmek yerine araç zincirinin bu varsayılanına güvenir; `i64` değerleri JavaScript sınırını yine `bigint` olarak geçer.',
    'Per-runtimeEnv flags': 'runtimeEnv başına bayraklar',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'CMake bayrakları (getCmakeParameters.js tarafından ayarlanır)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; dahili.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: yönlendirme için platform, arch, runtime ve buildType.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        "🔒 **`-DBUILD_TYPE=STATIC`**, wasm ve ios: emcc'nin ve iOS framework'lerinin gerektirdiği statik kütüphaneler.",
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        "🔒 **`-DBUILD_TYPE=SHARED`**, android: Android'in dinamik yüklemesinin gerektirdiği paylaşımlı kütüphaneler.",
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm ve ios: yukarıdakinin tersi.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, platform başına: araç zinciri sabitlemesi.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: sabit NDK API düzeyi (aşağıda Android API düzeyine bakın).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: tek bir C++ çalışma zamanı. Android `type_info` değerlerini adrese göre karşılaştırdığı için bir uygulamanın her kütüphanesi, uygulamanın taşıdığı tek `libc++_shared.so` dosyasını bağlar.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: sabit iOS alt sınırı (aşağıda iOS dağıtım hedefine bakın).',
    'System defaults': 'Sistem varsayılanları',
    Variable: 'Değişken',
    Source: 'Kaynak',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Docker imajı sabitlemesi',
    'Android API': 'Android API',
    '33': '33',
    'CMake flag': 'CMake bayrağı',
    'iOS deployment': 'iOS dağıtım hedefi',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'gömülü (release) / işaretçi (debug)',
    'iOS only': 'Yalnızca iOS',
    'Emscripten cache': 'Emscripten önbelleği',
    '`/emsdk/upstream/emscripten/cache` in the web image': 'web imajında `/emsdk/upstream/emscripten/cache`',
    'WASI flags (`-p wasi`)': 'WASI bayrakları (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        "Derleme (C ve C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (C++ için + `-fwasm-exceptions`). Açık `--target` önemlidir: sdk'nın clang'ı hâlâ varsayılan olarak wasip1 kullanır. wasi-libc'nin `setjmp.h` dosyasının kilidini açan `-mexception-handling` hedef özelliğidir; motorlar yalnızca standart EH biçimini çalıştırır, eski (legacy) ayarın kapatılmasının nedeni budur.",
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Bağlama (sıra önemli olduğu için her arşivden sonra): `-lunwind -lsetjmp -lwasi-emulated-*`, ayrıca `assets/wasi-runtime/stubs.c` (temiz biçimde başarısız olan `dlopen` ailesi, hiçbir şey yapmayan `pthread_atfork`).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        "`-Wl,--wrap=lseek`, `SEEK_END` çağrısını `fstat` ve mutlak bir `SEEK_SET` üzerinden yönlendirir. Bu, wasi-sdk 34'ün p3 libc'siyle, sona göre negatif ofsetler dahil, sonraki yazmaları döndürülen konumda tutar.",
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Hedef başına ek bayraklar: `targetSpecs[].specs.binary.wasiFlags`.',
};
