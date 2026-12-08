// The guide's "CLI" page (src/guide/pages/cli.js) in Turkish, keyed by its English.
export default {
    'CLI':
        'CLI',
    'Every crossbind command and its options.':
        'Her crossbind komutu ve seçenekleri.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        "`crossbind` komutu native kodu derler, uygulamaları derleyip açar; uzantıları, lisansları, derleme container'larını ve ayarları yönetir. Paketleyici eklentileri ve React Native `crossbind build` komutunu sizin için çalıştırır.",
    'Commands at a glance':
        'Komutlara bir bakış',
    'Command':
        'Komut',
    'Does':
        'Ne yapar',
    'compiles the project':
        'projeyi derler',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'bir uygulamayı derler, geliştirme sunucusunda açar ya da güncellemeleri için anahtar çiftini üretir',
    'installs an extension and adds it to `crossbind.config.js`':
        'bir uzantıyı kurar ve `crossbind.config.js` dosyasına ekler',
    'lists the licenses of the native dependencies':
        'native bağımlılıkların lisanslarını listeler',
    'deletes the dependencies built from source':
        'kaynaktan derlenen bağımlılıkları siler',
    'manages the toolchain containers':
        "araç zinciri container'larını yönetir",
    'starts, removes or scaffolds build runners':
        'derleme çalıştırıcılarını başlatır, kaldırır ya da iskeletini oluşturur',
    'checks this machine and the project for what a build needs':
        'bir derlemenin ihtiyaç duyduklarını bu makinede ve projede denetler',
    'your crossbind cloud account':
        'crossbind cloud hesabınız',
    'the machine settings in `~/.crossbind/config.json`':
        '`~/.crossbind/config.json` içindeki makine ayarları',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Onu bir paket betiğinden ya da `npx crossbind` ile çalıştırın. `doctor`, `login`, `logout`, `usage`, `account`, `config` ve `--version` (`-V`) her yerde çalışır; diğer komutlar geçerli klasörde bir proje ister. Bir komuttan sonra `--help` onun seçeneklerini listeler. Bir hatanın tamamını görmek için `DEBUG=1` belirleyin.',
    'build':
        'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` ya da bu makinenin masaüstü platformu için `host`.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` ve `ios`; masaüstü platformları yalnızca adları verildiğinde derlenir',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` ya da `x64`.',
    'every arch but `wasm64`':
        '`wasm64` dışındaki her mimari',
    '`st` (single-threaded) or `mt` (multithreaded).':
        '`st` (tek iş parçacıklı) ya da `mt` (çok iş parçacıklı).',
    'both':
        'ikisi de',
    '`release` or `debug`.':
        '`release` ya da `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Üretilecek ikililer: `browser`, `edge`, `node`, `native`, `wasi`, `http` ya da `app`. Aşağıya bakın.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` içindeki `target.runtimeEnv`; o yoksa yalnızca arşivler',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '`all` ile tüm bağımlılıkları ya da adı verilenleri (virgülle ayrılmış) kaynaktan `.crossbind/deps/` içine derler. `CROSSBIND_REBUILD_DEPS` de aynısını yapar.',
    'the prebuilt dependencies':
        'hazır bağımlılıklar',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        "Ayrıca uygulamanın JavaScript'inin içe aktardıklarını bir `browser` modülünde JavaScript'e açar ve deneme alanı gibi içe aktarmalarını kendisi çözümleyen bir sayfa için `browser/imports.json` yazar. Bir paketleyiciyle bunu eklenti yapar.",
    'a `browser` module binds only the headers in `paths.native`':
        "bir `browser` modülü yalnızca `paths.native` içindeki başlık dosyalarını (header) JavaScript'e açar",
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        "Liste alan bir seçenek virgül ya da tekrar kabul eder: `-p darwin,linux` ya da `-p darwin -p linux`. Her kombinasyon yoktur: `android`, `ios` ve masaüstü platformları yalnızca `mt` derlenir, `wasi` ve `edge` tek iş parçacıklıdır, `ios` ve `darwin` ise yalnızca bir Mac'te derlenir (başka yerde atlanır).",
    'What `-e` makes on each platform:':
        '`-e` her platformda ne üretir:',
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
    '**What it touches:**':
        '**Neye dokunur:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        "Her adım sabitlenmiş araç zinciri imajının bir container'ında ya da [Uzak derlemeler](/guide/remote-builds/) onu nereye gönderiyorsa orada çalışır. `ios` ve `darwin`, Mac'te Xcode ile derlenir.",
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        "`.crossbind/` içindeki önbelleği, çıktı klasörünü (`paths.output`, varsayılan olarak `.crossbind/build`) ve `~/.crossbind/cache/` içindeki ortak önbellekleri yazar; ortak önbellekler hiçbir derleme çalışmıyorken silinebilir, sonrasında bir `DOCKER_EXEC` container'ı yeniden oluşturulur.",
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        "Conan paketleri ya da crate'leri olan bir proje, yapılandırmasının yanına `conan.lock` ve `crossbind.cargo.lock` dosyalarını alır.",
    'It downloads the crates, Conan packages and sources a build needs.':
        "Bir derlemenin ihtiyaç duyduğu crate'leri, Conan paketlerini ve kaynakları indirir.",
    'app':
        'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        "Uygulamayı geliştirme sunucusunda açar. Sayfayı düzenlemek onu yeniden yükler; native kodu düzenlemek host'u yeniden derler ve uygulamayı tekrar açar.",
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        "Bir iOS uygulamasını Simülatör yerine bağlı iPhone'da ya da iPad'de veya adı verilen cihazda açar.",
    'Builds the page and the host and writes the app to `dist/`.':
        "Sayfayı ve host'u derler ve uygulamayı `dist/` içine yazar.",
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Uygulamayı hangi anahtarların imzaladığını ve her birinin nerede tutulduğunu söyler. `app key upload` bu makinenin Google Play yükleme anahtarını üretir; `app key updater` bir masaüstü uygulamasının güncellemeleri için yeni bir anahtar çifti yazdırır: açık anahtar `updater({ publicKey })` için, özel anahtar da uygulamanın derlendiği yerdeki `CROSSBIND_UPDATER_PRIVATE_KEY` için.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        "`app`, yapılandırmasında `crossbind()` bulunan proje aracını çalıştırır: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup ya da Rolldown; veya esbuild ya da Bun betiği gibi, `crossbind.config.js` içinde `app({ build })`'in verdiği komutu. `-p` değeri `macos`, `linux`, `windows`, `ios` ya da `android` olur; o yoksa crossbind `CROSSBIND_APP_PLATFORM` değerini, o da yoksa bu makinenin masaüstü platformunu alır. Aracın `--port` ya da `--mode` gibi kendi seçenekleri ona geçer.",
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        "Her platformun derlemesinin neler yazdığını [Uygulamalar](/guide/apps/#develop) listeler. `app build -p android` bu makinenin debug anahtarıyla ya da `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` ve `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` değişkenlerinin belirttiği yükleme anahtarıyla imzalar; bu durumda Google Play'in kabul ettiği bundle olan `dist/<name>-android.aab` dosyasını da yazar.",
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        "**Neye dokunur:** Linux, Windows ve Android uygulamaları sabitlenmiş Docker imajlarında derlenir; bu yüzden `RUNNER=DOCKER_RUN` ya da `DOCKER_EXEC` gerektirir. Android'in Gradle önbellekleri `~/.crossbind/cache/android/` içinde, debug anahtarı da `~/.crossbind/android/` içinde kalır. Bir Android uygulaması bu makinenin `adb` aracıyla açılır; crossbind onu kurmaz. `--device` ile Xcode uygulamayı, Xcode'da oturum açılmış bir hesapla ekibi adına imzalar ve cihazı o ekibe kaydeder.",
    'add':
        'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        "Bir uzantı paketini (bir ad, `name@version` ya da bir yol) projenizin paket yöneticisiyle kurar ve `crossbind.config.js` içindeki `extensions` alanına ekler. Bir kütüphane, projenin derlediği platformların ya da `-p` ile belirtilenlerin paketleriyle birlikte gelir. Aynı paket için yeniden çalıştırmak hiçbir şeyi değiştirmez. Windows'ta ad ya da yol boşluk, tırnak ya da kabuğun yorumladığı başka karakterler içeremez.",
    'licenses':
        'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        "Paketlenen her native bağımlılığı SPDX lisansı, native sürümü ve kaynak URL'siyle yazdırır; copyleft olanları `!` ile işaretler. Yalnızca bir seçenek istediğinde dosya yazar.",
    'Writes a third-party notices file in Markdown.':
        'Markdown biçiminde bir üçüncü taraf bildirimleri dosyası yazar.',
    'Writes a CycloneDX SBOM.':
        "Bir CycloneDX SBOM'u yazar.",
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` ya da paketin `crossbind.provenance.sbom` alanındaki yol',
    'Writes the list with each license text.':
        'Listeyi her lisans metniyle birlikte yazar.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Bir lisans alanı eksikse ya da geçerli bir SPDX değilse sıfırdan farklı bir kodla çıkar. `-e` ile ayrıca ikili, paketlenmiş bir çalışma zamanının lisansının istediği bir bildirimi içermiyorsa da.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'O platformun ikilisinin paket grafiğinin ötesinde statik olarak bağladıklarını ekler: içeri alınmış (vendored) kopyalar ve araç zincirinin çalışma zamanı.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '`--platform` için bir eklentinin içine derlediği crossbind çalışma zamanını ekler; `--platform` olmadan, yükleyicisinin paketlediğini.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        "`--platform` ile adı verilen uygulama için, bir uygulamanın paketlerinin yanında taşıdıklarını ekler: crossbind'ın çalışma zamanı, Hermes, JSI'ın `jsi.cpp` dosyası ve webview/webview.",
    "Adds musl's libc, which a static musl executable links.":
        "Statik bir musl programının bağladığı musl libc'yi ekler.",
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '`-e node` ile: bir Node-API paketinin `LICENSE`, `sbom.cdx.json` dosyalarını ve `package.json` dosyasının lisans alanını yazar.',
    'clean-deps':
        'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]`, `--rebuild-deps` seçeneğinin kaynaktan derlediği bağımlılıkları (`.crossbind/deps/`) ya da yalnızca adı verilenleri siler. Sonraki derleme yine onların hazır arşivlerini kullanır.',
    'docker':
        'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Her araç zinciri imajı ve proje için bir container. `[image]` değeri `web` (varsayılan), `android`, `android-app`, `linux` ya da `windows` olur.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        "`RUNNER=DOCKER_EXEC` ayarının adımları içinde çalıştırdığı uzun ömürlü container'ı oluşturur",
    'starts it':
        'onu başlatır',
    'stops it':
        'onu durdurur',
    'removes it':
        'onu kaldırır',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'web imajında bir programı, bir derleme adımının yapacağı gibi `.crossbind/build` içinde çalıştırır',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Varsayılan olan `RUNNER=DOCKER_RUN` bunların hiçbirine ihtiyaç duymaz: her adım için sabitlenmiş imajdan yeni bir container başlatır.',
    'runner':
        'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        "Yerel Docker'da `crossbind-local-runner-<role>` başlatır ve derlemeleri ona yönlendiren komutları yazdırır.",
    'Stops and removes that container.':
        "O container'ı durdurur ve kaldırır.",
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '`fly`, `cloudflare`, `cloudrun` ya da `azure` için bir dağıtım klasörü yazar ve adımlarını yeni bir belirteçle birlikte yazdırır. Hiçbir şey başlatmaz.',
    'Their options:':
        'Seçenekleri:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Çalıştırıcının (runner) sahip olduğu araç zinciri: `web`, `android`, `linux` ya da `windows`. Her runner komutu bunu alır.',
    '`start`: the port it listens on.':
        '`start`: dinlediği port.',
    '8787 to 8790, by role':
        'role göre 8787 ile 8790 arası',
    '`start`: the address it listens on.':
        '`start`: dinlediği adres.',
    '`start`: the token builds send to it.':
        '`start`: derlemelerin ona gönderdiği belirteç.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one':
        '`$CROSSBIND_RUNNER_TOKEN`, o yoksa yeni bir belirteç',
    '`init`: the folder to write.':
        '`init`: yazılacak klasör.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.':
        'Yalnızca `cloudflare` için `init`: 1 ile 4 arasında vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Derlemelerin bir çalıştırıcıyı nasıl kullandığı: [Uzak derlemeler](/guide/remote-builds/#own-runner).',
    'doctor':
        'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        "Bu makinede ve geçerli klasördeki projede crossbind derlemelerinin ihtiyaç duyduğu her şeyin olup olmadığını denetler. Şunlara bakar: Node; Docker ya da `RUNNER=REMOTE` çalıştırıcıları; Mac'te Xcode, CMake ve `@crossbind/bridge-tools`; projenin yapılandırmasının ve uzantılarının yüklenip yüklenmediği; bir uygulamada da aracı, `adb` ve her yükleyicinin ihtiyaçları. Bir uzantı kendi denetimlerini ekleyebilir; örneğin `@crossbind/extension-conan`, `PATH` üzerindeki `conan` komutunu denetler.",
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        "Her denetim bir satır yazdırır: başarılıysa `✓`, bazı derlemeleri durduran bir uyarıysa `!`, bir derlemeyi durduran bir sorunsa `✗`; uyarılar ve sorunlar ne yapılacağını da söyler. Bir sorun bulursa 1 çıkış koduyla sonlanır. Hiçbir şey sormaz ve hiçbir şeyi değiştirmez, bu yüzden CI'da da çalıştırılabilir; bir projenin dışında yalnızca makineyi denetler. Mağazalar ve uygulamayı imzalayan anahtarlar için `crossbind app store` ve `crossbind app key` komutlarını çalıştırın.",
    'login, logout, usage, account':
        'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        "crossbind cloud'da oturum açar: yazdırılan kodu, orada Apple, Google ya da GitHub ile oturum açmış olarak crossbind.dev/device adresine girin, sonra sayfanın gösterdiği sayıyı yazın; bu yüzden bir terminal gerektirir. Belirteç `~/.crossbind/credentials.json` içinde tutulur.",
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Bu makinenin belirtecini unutur ve iptal eder. `--all`, hesapta oturum açmış her makinenin belirteçlerini iptal eder.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Bu ayın imaja göre cloud derleme süresi ve kalanı ile bugünkü kalan deneme alanı derlemeleri.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Hesabı siler ve her makinede oturumu kapatır. `--yes` olmadan hiçbir şey silmez.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        "Bunlar `CLOUD_URL` ile konuşur: `~/.crossbind/config.json` ya da `CROSSBIND_CLOUD_URL` başka bir adres belirtmedikçe `https://api.crossbind.dev`. Sınırlar ve cloud'un neler tuttuğu: [Uzak derlemeler](/guide/remote-builds/#cloud).",
    'config':
        'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '`<key>` anahtarının ve adında onu içeren her anahtarın değerini ve varsayılanını yazdırır.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '`~/.crossbind/config.json` içinde bir anahtarı belirler. Bilinmeyen bir anahtar reddedilir.',
    'Removes a key, so its default applies again.':
        'Bir anahtarı kaldırır; böylece varsayılanı yeniden geçerli olur.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Makine ayarlarını yazdırır (`system`, varsayılan). `all` projenin çözümlenmiş yapılandırmasını ekler, `project` yalnızca onu yazdırır; bu yüzden ikisi de bir proje gerektirir.',
    'Lists every key with its description and default.':
        'Her anahtarı açıklaması ve varsayılanıyla listeler.',
    'The keys:':
        'Anahtarlar:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Araç zinciri adımlarının nerede çalıştığı: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` ya da `REMOTE`. Ortam: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` için çalıştırıcı adresleri. Ortam: `CROSSBIND_` önekli aynı adlar.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Hesap komutlarının ve cloud derlemelerinin kullandığı crossbind cloud. Ortam: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'iOS derlemelerinin imzalandığı Xcode geliştirme ekibi.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '`RUNNER=LOCAL` altındaki WASI derlemeleri için 34 ya da sonraki sürümde yerel bir wasi-sdk. Ortam: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        "Sabitlenmiş imajların çekileceği bir kayıt deposu öneki; sürümün digest'i aynı kalır. Ortam: `CROSSBIND_REGISTRY_MIRROR`.",
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        "Sabitlenmiş olanın yerine kullanılacak bir imaj. Sürümün digest'i olmadan derlemeler artık yeniden üretilebilir değildir. Ortam: `CROSSBIND_IMAGE_WEB` ve benzerleri.",
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Çalıştırıcı belirteçleri bir yapılandırma anahtarı değildir: `CROSSBIND_TOKEN` ve `CROSSBIND_TOKEN_<IMAGE>` yalnızca ortamdan gelir.',
    'npm create crossbind':
        'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        "Ayrı bir paket olan `create-crossbind`, bir şablondan proje iskeleti oluşturur. Bir ad, bir klasör ve bir şablon sorar; argümanlar bunları sırayla yanıtlar: `<dir> <group> <framework|variant> [<variant>]`. Gruplar Web, Mobile, Desktop, Backend, Cloud, Native, Library ve Extension'dır; `-- --help` her şablonu listeler. Klasörü yazar ve sonraki adımları yazdırır; hiçbir şey kurmaz.",
};
