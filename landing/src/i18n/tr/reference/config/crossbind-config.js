// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Turkish, keyed by its English.
export default {
    Configuration: 'Yapılandırma',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'crossbind.config.js dosyasının bildirebildiği her şey ve yollarının nasıl çözümlendiği.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` proje kökünüzde durur ve derlemeyi yapılandırır. Çalışma zamanı seçenekleri ise `initNative(opts)` çağrısına verilir. Çoğu projenin yalnızca aşağıdaki satırlara ihtiyacı vardır.',
    'The minimum': 'En az gereken',
    'Always set paths.config': 'paths.config değerini her zaman belirleyin',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Göreli yollar bu dosyadan çözümlenir. O olmadan, başka bir klasörden başlatılan bir derleme kaynaklarınızı yanlış yerde arar.',
    'Identity and extensions': 'Kimlik ve uzantılar',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Çıktıyı, yani `lib<name>.a` ve `<name>.xcframework` dosyalarını, tarayıcı klasörlerini de, yani `/opfs/<name>/` ve `/memfs/<name>/` klasörlerini adlandırır.',
    'your package name, else `crossbindsample`': 'paketinizin adı, yoksa `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        "Kütüphaneler, paket kaynakları, diller ve bir uygulamanın uzantıları; her biri, paketinin `crossbind.extension.js` dosyasının seçenekleriyle yapılan çağrısıdır ve `crossbind add` onları kurar ve listeler. Bir kütüphanenin kendi kütüphaneleri de onunla gelir; çok iş parçacıklı bir kütüphane derlemenizi `mt` yapar ([İş parçacıkları ve worker'lar](/guide/threads/#mt)). `cpp({ … })` kendi C ve C++ başlık dosyalarınızı JavaScript'e açar ([aşağıda](#cpp)), `cargo({ … })` `cargo:` içe aktarmalarının crate'lerini, `conan({ … })` de `conan:` içe aktarmalarının paketlerini tutar: bkz. [Rust](/guide/rust/) ve [Conan](/guide/conan/). Bir uzantı, bir paketin `crossbind.extension.js` dosyasının verdiği biçimde bir nesne olarak yapılandırmanın içinde de yazılabilir ([Tanımlayıcı ve roller](/reference/extension-api/descriptor/)).",
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        "Projenin dışarıda bıraktığı kütüphaneler ve uzantılar, adlarıyla: grafiğinin bağlayacağı bir kütüphane, grafiğin getirdiği bir uzantı ya da bir uygulamada bulunan crossbind'ın kendi uzantılarından biri, örneğin `menu`; sayfanın ondan çağırdıkları, komutları, mağazaları ve yükleyicileriyle birlikte. Bunlardan birinin okuduğu bir uygulama seçeneği derlemeyi durdurur. Yalnızca derlenen projede okunur.",
    none: 'yok',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Projenin, tariflerinin söylediğinden başka türlü kaynaktan derlediği kütüphaneler, adlarıyla ve tarifin anahtarlarıyla, örneğin `zlib: { rebuild: true }` ya da `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: bkz. [Kaynaktan yeniden derleme](/guide/prebuilt-libraries/#rebuild) ve [Derlemeyi özelleştirmek](/guide/customizing-a-build/). Bir kütüphanenin yazarının dışarıda bıraktığı bir feature da buraya yazılır, örneğin `gdal: { features: { gpsbabel: { getBuildParams } } }`; proje onu gdal'ın çağrısında açar. Yalnızca derlenen projede okunur: bir kütüphanenin kendi derlemesinde bir bağımlılığı değiştiren bir girdi bildirilir ve npm'in yayınlamadan önce çalıştırdığı derlemeyi durdurur.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` bir uzantıyı kurar ve onu `extensions` içinde listeler; bir kütüphane için ayrıca projenin hedeflerinin platform paketlerini de kurar. Bir uzantının getirdiği uzantılar da, bu listeden kurulan tek bir grafikte onunla birlikte gelir; grafiğin kuralları [Bağımlılık grafiği](/reference/extension-api/libraries/#the-graph) bölümünde.',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Bir kütüphanenin feature'ları onun isteğe bağlı parçalarıdır: bir liste onları açar, örneğin `gdal({ features: ['jpeg2000'] })`, `{ curl: false }` ise birini kapatır. Grafiğin istediğini içermeyen bir hazır derleme, onu bildiren herkesin istedikleriyle bir kez kaynaktan derlenir.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Bir paket kaynağı paketlerini çağrısının parametreleri olarak alır: `conan` bir sürüm, `'[>=1.3 <2]'` gibi bir Conan aralığı ya da `{ version, options }`; `cargo` ise bir sürüm ya da `{ version, features, defaultFeatures }` alır ve `rust` uzantısını da beraberinde getirir. Bir kütüphane ya da uzantı kendi paketlerini aynı şekilde bildirir, her kaynak kendisine verilenleri birleştirir ve ikisinin uyuşmadığı yerde proje karar verir. Bildirilmemiş bir `conan:` ya da `cargo:` içe aktarması derlemeyi durdurur. Seçenekleri: [conan()](/reference/extension-options/conan/) ve [rust() ve cargo()](/reference/extension-options/rust/).",
    Paths: 'Yollar',
    'Always `import.meta.url`.': 'Her zaman `import.meta.url`.',
    'The project root.': 'Proje kökü.',
    'the folder of `config`, else the current folder': '`config` dosyasının klasörü, yoksa geçerli klasör',
    'A root above the project, for a monorepo (see below).':
        'Bir monorepo için projenin üstünde bir kök (aşağıya bakın).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'C++ kaynak kökleri, **bir dizi**. Sıraları include önceliğini belirler. `cpp()`, kendi `paths` değeri aksini söylemedikçe başlık dosyalarını ve SWIG modüllerini burada bulur.',
    'The build cache.': 'Derleme önbelleği.',
    'The staging folder.': 'Hazırlık klasörü.',
    'Where the built files go.': 'Derlenen dosyaların gittiği yer.',
    'the same as `build`': '`build` ile aynı',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        '`CMakeLists.txt` dosyasının yolu. Yalnızca düzeniniz farklıysa ayarlayın.',
    'They resolve in this order:': 'Şu sırayla çözülürler:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        '`paths.config` verildiğinde `paths.project` varsayılan olarak onun klasörüdür.',
    'A `paths.project` given resolves to an absolute path.': 'Verilen bir `paths.project` mutlak bir yola çözülür.',
    'With neither, the project is the current folder.': 'İkisi de yoksa proje geçerli klasördür.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Diğer her yol, yani `base`, `cache`, `build`, `output`, `native` ve `cmake`, ardından `paths.project` yoluna göre çözülür.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        "Docker proje klasörünün üstündeki hiçbir şeyi görmez. Bir monorepo'da `base` değerini deponun köküne yönlendirin:",
    'C and C++ headers': 'C ve C++ başlık dosyaları',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        "Kendi başlık dosyalarınız, `@crossbind/extension-cpp` paketinden gelen `cpp` ile JavaScript'e açılır; `crossbind add @crossbind/extension-cpp` onu kurar ve listeler. Başlık dosyası gönderen bir kütüphane onu kendisi getirir; bu yüzden yalnızca kütüphanelerinin başlık dosyalarını içe aktaran bir projenin listeleyeceği başka bir şey yoktur. Ayarları, çağrısına verilen seçeneklerdir:",
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) her seçeneği varsayılanıyla birlikte listeler.',
    Target: 'Hedef',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` neyin derleneceğini daraltır. Çoğu proje yalnızca `runtime` değerini belirler: `'st'` (varsayılan) ya da `'mt'`. `mt` sunucudan daha fazlasını ister; bkz. [İş parçacıkları ve worker'lar](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "Tek iş parçacıklı `'st'` ya da çok iş parçacıklı wasm olan `'mt'`; ikincisi bir tarayıcının canlı ortamında `SharedArrayBuffer`, dolayısıyla COOP/COEP başlıkları gerektirir ([İş parçacıkları ve worker'lar](/guide/threads/)). `extensions` içindeki `'mt'` olan bir kütüphane onu `'mt'` yapar.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Bir derlemenin ürettiği ikili dosya: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` ya da `'app'`. Genellikle ayarlanmaz: paketleyici eklentileri kendilerininkini seçer, komut satırında da `-e` bir ya da daha fazlasını seçer ve bu ayarın önüne geçer. İkisi de yoksa `crossbind build` yalnızca `<paths.output>/prebuilt/<target>/` içindeki statik arşivleri üretir. `'node'`, `-p wasm` altında bir wasm modülü, `-p darwin`, `linux`, `linuxmusl` ya da `win32` altında bir Node-API eklentisidir; `'native'` ise bu dördünde çalıştırılabilir bir dosyadır. `-p wasi` altında `'wasi'` bir komut, `'http'` ise bir wasi:http servis bileşenidir ([Programlar ve WASI](/guide/executables/)). `'app'`, `-p darwin` ya da `linux` altında bir uygulamanın host'u, `-p ios` altında bir Xcode projesi ve `-p android` altında bir Gradle projesidir; burada ayarlandığında Vite eklentisinin derlemesini de uygulamanınki yapar ([Uygulamalar](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Yalnızca bazı hedefler için ayarlar. Bir girdi, belirlediği her alan (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) hedefle eşleştiğinde uygulanır.',
    'An entry applies where each of these it sets matches:':
        'Bir girdi, ayarladığı bu alanların her birinin eşleştiği yerde uygulanır:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` ya da `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` ya da `'x64'`",
    "`'st'` or `'mt'`": "`'st'` ya da `'mt'`",
    "`'release'` or `'debug'`": "`'release'` ya da `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` ya da `'edge'`",
    'And its `specs`:': 'Ve `specs` alanı:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        "crossbind'ın kendisinin derlediği kaynaklar için derleyici bayrakları ([Geçersiz kılma noktaları](/reference/config/overrides/)).",
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        "Yalnızca wasm'da, emcc için `-s` ve `-O` bayrakları. Varsayılan `-O3` bayrağından sonra gelirler, bu yüzden `-Oz` ya da `-Os` geçerli olur.",
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Yalnızca `'wasi'` platformunda, bir wasi komutunun bağlamasına eklenen bayraklar ([Programlar ve WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "`'wasm'` ve `'wasi'` dışındaki her platformda, bir eklentinin, programın ya da uygulamanın native bağlamasının ihtiyaç duyduğu sistem kütüphaneleri. Bağımlılıkların bayrakları toplanır.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Çalışan modülün ortam değişkenleri. Bir değer `(state, target)` alan bir fonksiyon olabilir; uygulamanın değeri bir bağımlılığınkinin önüne geçer.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "`.data` ön yüklemesine paketlenen veri dosyaları, örneğin `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Bağlama satırının dışında bırakılan `.a` adları.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "`'wasi'` platformunda `env` ve `data` aynı zamanda bir `-bin` komutunun çalıştırıcısının çalışma zamanı sözleşmesidir: veri klasörleri `--dir` ön açılışları (preopen) olur, `env` de konuğun ortamı olur; burada `_CROSSBIND_DATA_PATH_` bağlanan `/data` yolunun yerini tutar.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'En yaygın kullanımının, veri dosyası göndermenin, kendi sayfası var: [Veri dosyaları](/guide/data-files/).',
    App: 'Uygulama',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` içindeki `app()` bir uygulamayı (`target: { runtimeEnv: 'app' }`) seçenekleriyle tanımlar: adı, id'si, simgesi ve penceresi, onu açan bağlantılar ve cihazlar için verdiği gerekçeler. Her seçeneği [Uygulama ayarları](/reference/app/window/) listeler. `extensions`, uygulamanın diğer uzantılarını da her birini seçenekleriyle çağırarak listeler, örneğin `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        "`app()` çağrısına verilen ve ne crossbind'ın ne de yapılandırmanın listelediği bir uzantının okuduğu bir seçenek derlemeyi durdurur.",
    Export: 'Dışa aktarım',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` yalnızca bir paket yayınladığınızda önemlidir: paketin kullanıcılarının ne aldığını tanımlar.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "C ve C++ için `'cmake'`. Bir Rust crate'i bunun yerine `extensions` alanında `rust({ crate: '.' })` listeler ([Yayınlama](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Derlemenin ürettiği `.a` taban adları; her girdi için bir tane.',
    'The include and library folder names inside `dist`.': '`dist` içindeki include ve kütüphane klasörlerinin adları.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Varsayılan olarak yalnızca üretilen köprü arşivi bütünüyle bağlanır; diğer her arşiv köprünün ulaştığı kısma indirilir. `true` her arşivi bütünüyle bağlar: bir uygulamada eski düzen; bir paketin kendi yapılandırmasında ise kendilerini statik başlatıcılardan kaydeden ve asla atılmaması gereken üyeler için.',
    'A library of its own C++:': 'Kendi C++ kodunu içeren bir kütüphane:',
    'TypeScript output': 'TypeScript çıktısı',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` binding'lerin türlerini oldukları gibi yazar. `'promise'`, `initNative({ useWorker: true })` ile ya da her çağrının daha sonra çözüldüğü başka bir asenkron köprüyle çalışan bir uygulama için, üretilen her dönüş türünü `Promise<...>` içine sarar. Yapıcılar her iki durumda da senkron türlerle kalır: `await new X(...)` yazın; bu, senkron bir çalışma zamanında hiçbir şey yapmaz, bir worker altında ise gereklidir ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Paket yazarları için: dışa açık başlık dosyaları (header) için tek bir `.d.ts` yazar ve `package.json` dosyasını ayarlar; böylece `<pkg>/<any>.h` içe aktarmaları tip kazanır.',
    'The rest': 'Diğerleri',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        "C ve C++ kaynaklarının uzantıları; başlık dosyalarınınkiler ve SWIG modüllerininkiler cpp'ye aittir ([yukarıda](#cpp)).",
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        "Burada ayarlamayın: derleme hook'ları, buraya birleştirilen [crossbind.build.js](/reference/config/crossbind-build/) dosyasında yaşar.",
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Bir hedefin etkin olup olmadığını denetleyen, varsayılan olarak çıktısının var olup olmadığına bakan kontrolün yerine geçer.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Yayınlanmış bir paketin kaynağının bulunduğu git etiketi; bir LGPL kütüphanesinin yeniden bağlama adımları ona `{repository}/tree/{tag}` olarak bağlantı verir. `{name}` ve `{version}` paketin kendisininkilerdir; her sürümü bir kez etiketleyen bir proje `'v{version}'` yazar. Etiket, deponun herkese açık olduğu yerde bulunmalıdır.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Projenin kendi WASI komutu, bir npm komutu olarak: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }`, `crossbind build -p wasi -e wasi` komutunun derlediği `src/native` içindeki `main()` fonksiyonunu `wordfreq-wasi` npm komutu yapar. `paths: { output: \'dist\' }` ve `package.json` içinde `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` gerektirir ([Programlar ve WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Makine ayarları (çalıştırıcı, Xcode ekibi, yerel wasi-sdk) proje yapılandırmasında değil, `~/.crossbind/config.json` içinde yaşar. Bir ayarı birden fazla katman değiştirebildiğinde en üsttekini kullanın: bkz. [Geçersiz kılma noktaları](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Bu dosyada değil: çalışma zamanı seçenekleri',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`crossbind.config.js` içindeki `useWorker: true` hiçbir şey yapmaz. Çalışma zamanı seçenekleri `initNative` çağrısına verilir:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        "Her seçenek [Runtime API](/reference/js/init-native/#options) sayfasındadır. Davranışı en çok değiştirenler: [İş parçacıkları ve worker'lar](/guide/threads/) ve [Dosyalar](/guide/files/).",
};
