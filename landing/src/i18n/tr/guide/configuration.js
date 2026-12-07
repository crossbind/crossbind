// The guide's "Configuration" page (src/guide/pages/configuration.js) in Turkish, keyed by its English.
export default {
    'Configuration':
        'Yapılandırma',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'crossbind.config.js dosyasının bildirebildiği her şey ve yollarının nasıl çözümlendiği.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` proje kökünüzde durur ve derlemeyi yapılandırır. Çalışma zamanı seçenekleri ise `initNative(opts)` çağrısına verilir. Çoğu projenin yalnızca aşağıdaki satırlara ihtiyacı vardır.',
    'The minimum':
        'En az gereken',
    'Always set paths.config':
        'paths.config değerini her zaman belirleyin',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Göreli yollar bu dosyadan çözümlenir. O olmadan, başka bir klasörden başlatılan bir derleme kaynaklarınızı yanlış yerde arar.',
    'Identity and extensions':
        'Kimlik ve uzantılar',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Çıktının (`lib<name>.a`) ve tarayıcı klasörünün (`/opfs/<name>/`) adını belirler.',
    'your package name':
        'paketinizin adı',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        "Kütüphaneler, paket kaynakları, diller ve bir uygulamanın uzantıları; her biri kendi paketinin seçenekleriyle çağrılan `crossbind.extension.js` dosyasıdır ve `crossbind add` onları kurar ve listeler. Bir kütüphanenin kendi kütüphaneleri de gelir; çok iş parçacıklı biri derlemenizi `mt` yapar ([İş parçacıkları ve worker'lar](/guide/threading/#mt)). `cpp({ … })` kendi C ve C++ başlık dosyalarınızı JavaScript'e açar ([aşağıda](#cpp)); `cargo({ … })`, `cargo:` içe aktarmalarının crate'lerini, `conan({ … })` da `conan:` içe aktarmalarının paketlerini tutar: bkz. [Rust](/guide/rust/) ve [Conan](/guide/conan/).",
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Başka bayraklarla kaynaktan yeniden derlenen bir kütüphane ile dışarıda bırakılan kütüphaneler ve uzantılar; yalnızca derlenen projede okunur: bkz. [Kaynaktan yeniden derleme](/guide/libraries/#rebuild).',
    'Paths':
        'Yollar',
    'Always `import.meta.url`.':
        'Her zaman `import.meta.url`.',
    'The project root.':
        'Proje kökü.',
    'the folder of `config`':
        '`config` dosyasının klasörü',
    'A root above the project, for a monorepo (see below).':
        'Bir monorepo için projenin üstünde bir kök (aşağıya bakın).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'C++ kaynak kökleri, **bir dizi**. Sıraları include önceliğini belirler.',
    'The build cache.':
        'Derleme önbelleği.',
    'The staging folder.':
        'Hazırlık klasörü.',
    'Where the built files go.':
        'Derlenen dosyaların gittiği yer.',
    'the same as `build`':
        '`build` ile aynı',
    'Set it only when your layout differs.':
        'Yalnızca düzeniniz farklıysa belirleyin.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        "Docker proje klasörünün üstündeki hiçbir şeyi görmez. Bir monorepo'da `base` değerini deponun köküne yönlendirin:",
    'C and C++ headers':
        'C ve C++ başlık dosyaları',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        "Kendi başlık dosyalarınız, `@crossbind/extension-cpp` paketinden gelen `cpp` ile JavaScript'e açılır; `crossbind add @crossbind/extension-cpp` onu kurar ve listeler. Başlık dosyası gönderen bir kütüphane onu kendisi getirir; bu yüzden yalnızca kütüphanelerinin başlık dosyalarını içe aktaran bir projenin listeleyeceği başka bir şey yoktur. Ayarları, çağrısına verilen seçeneklerdir:",
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Başlık dosyalarınızın ve SWIG modüllerinizin (`.i`) klasörleri; bu dosyaya göre.',
    'The endings of headers and of SWIG modules.':
        'Başlık dosyalarının ve SWIG modüllerinin uzantıları.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        "Bir paketin Node.js eklentilerinde bütünüyle JavaScript'e açtığı kütüphane başlık dosyaları; yoluyla ya da paket adıyla.",
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        "SWIG'in bir kütüphanenin başlık dosyalarını okumak için gerek duyduğu şeyler; kütüphane bunları kendi `crossbind.extension.js` dosyasında cpp'ye verir ve bunlar yalnızca onun başlık dosyalarına uygulanır: bkz. [Yayınlama](/guide/publishing/#family).",
    'Target':
        'Hedef',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` neyin derleneceğini daraltır. Çoğu proje yalnızca `runtime` değerini belirler: `'st'` (varsayılan) ya da `'mt'`. `mt` sunucudan daha fazlasını ister; bkz. [İş parçacıkları ve worker'lar](/guide/threading/).",
    'targetSpecs':
        'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Yalnızca bazı hedefler için ayarlar. Bir girdi, belirlediği her alan (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) hedefle eşleştiğinde uygulanır.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'En yaygın kullanımının, veri dosyası göndermenin, kendi sayfası var: [Veri dosyaları](/guide/assets/).',
    'App':
        'Uygulama',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` içindeki `app()` bir uygulamayı (`target: { runtimeEnv: 'app' }`) seçenekleriyle tanımlar: adını, kimliğini, simgesini ve penceresini, onu açan bağlantıları ve cihazlar için verdiği gerekçeleri. Her seçeneği [Uygulamalar](/guide/apps/#config) listeler. `extensions` uygulamanın diğer uzantılarını da, her birini `updater({ url, publicKey })` gibi kendi seçenekleriyle çağrılmış olarak listeler.",
    'Export':
        'Dışa aktarım',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` yalnızca bir paket yayınladığınızda önemlidir: paketin kullanıcılarının ne aldığını tanımlar.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "C ve C++ için `'cmake'`. Bir Rust crate'i bunun yerine `extensions` alanında `rust({ crate: '.' })` listeler ([Yayınlama](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Derlemenin ürettiği `.a` taban adları; her girdi için bir tane.',
    'The include and library folder names inside `dist`.':
        '`dist` içindeki include ve kütüphane klasörlerinin adları.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Kullanılmayan kodu atmak yerine her arşivi bütün olarak bağlar. Yalnızca üyeler kendilerini statik başlatıcılardan kaydediyorsa kullanın.',
    'TypeScript output':
        'TypeScript çıktısı',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'`, worker çalışma ortamları için üretilen her dönüş tipini `Promise<...>` içine sarar.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Paket yazarları için: dışa açık başlık dosyaları (header) için tek bir `.d.ts` yazar ve `package.json` dosyasını ayarlar; böylece `<pkg>/<any>.h` içe aktarmaları tip kazanır.',
    'The rest':
        'Diğerleri',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        "Hangi dosya uzantılarının C ve C++ kaynağı sayılacağı; başlık dosyalarınınki ve SWIG modüllerininki cpp'nindir ([yukarıda](#cpp)).",
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        "Burada belirlemeyin: derleme hook'ları, yapılandırmayla birleştirilen `crossbind.build.js` dosyasında durur.",
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Bir hedefin etkin olup olmadığını denetleyen, varsayılan olarak çıktısının var olup olmadığına bakan kontrolün yerine geçer.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Çalıştırıcı (runner), Xcode ekibi ve yerel wasi-sdk gibi makine ayarları proje yapılandırmasında değil, `~/.crossbind/config.json` içinde durur. Bir ayarı birden fazla katman değiştirebiliyorsa en üsttekini kullanın: bkz. [geçersiz kılma hiyerarşisi](/guide/architecture/#overrides).',
    'Not in this file: runtime options':
        'Bu dosyada değil: çalışma zamanı seçenekleri',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`crossbind.config.js` içindeki `useWorker: true` hiçbir şey yapmaz. Çalışma zamanı seçenekleri `initNative` çağrısına verilir:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        "Her seçenek [Runtime API](/guide/runtime-api/#options) sayfasındadır. Davranışı en çok değiştirenler: [İş parçacıkları ve worker'lar](/guide/threading/) ve [Dosyalar](/guide/filesystem/).",
};
