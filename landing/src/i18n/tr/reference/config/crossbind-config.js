// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Turkish, keyed by its English.
export default {
    Configuration: 'Yapılandırma',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Derleme varsayılanlarını proje kökündeki crossbind.config.js ya da crossbind.config.mjs dosyasında belirleyin.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Derleme varsayılanlarını proje kökündeki `crossbind.config.js` ya da `crossbind.config.mjs` dosyasında belirleyin. Dosya tek bir nesne dışa aktarır. Çalışma zamanı seçenekleri [initNative](/reference/js/init-native/) içinde yer alır.',
    'A browser project': 'Bir tarayıcı projesi',
    'Project and extensions': 'Proje ve uzantılar',
    'Base name for files. Defaults to the package name without its scope.':
        'Dosyaların temel adı. Varsayılanı, paketin kapsamı çıkarılmış adıdır.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Uzantı tanımlayıcılarından oluşan bir dizi ya da `{ platform }` alıp böyle bir dizi döndüren bir fonksiyon. Paketi içe aktarın ve varsayılan dışa aktarımını seçenekleriyle çağırın.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Dışarıda bırakılacak uzantıların adları, örneğin `['deb', 'zip']`. Gerekli bir paket bu seçimi geçersiz kılabilir.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '[Kütüphane ayarlarını](/reference/config/overrides/) uzantı adına göre değiştirin.',
    Directories: 'Dizinler',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Native kaynakları içeren bir klasör ya da klasörlerden oluşan bir liste. Yollar projeye görelidir.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Bitmiş dosyaların klasörü. Varsayılanı `dist`. Web aracı `dist` klasörüne yazan bir uygulama için `release` kullanın. İki dizin, sembolik bağlantılar üzerinden de birbirinden ayrı olmalıdır.',
    'C++ sources': 'C++ kaynakları',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Ek dizinleri [C++ uzantısına](/reference/extension-options/cpp/) verin, örneğin `cpp({ headerDir: ['include'] })`.",
    Targets: 'Hedefler',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Bir ad ya da liste. Yerleşik seçenekler arasında `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` ve `wasi-http` vardır. Uzantılar `app` ve `react-native` gibi çıktılar ekleyebilir.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Platformların listesi. Bu makine için `host` kullanın ya da `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` veya `wasi` seçin.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        "Bir mimari, bir dizi ya da mimarileri seçen bir fonksiyon. Bir macOS uygulaması varsayılan olarak arm64 ve x64'ü birleştirir.",
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Seçim yapılabilen çıktılar için `st`, `mt` ya da bir dizi verin.',
    'Settings that vary by target': 'Hedefe göre değişen ayarlar',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Aşağıdaki ayarlar, hedefe göre değer döndüren fonksiyonları da kabul eder. `null` ya da `undefined` döndürmek, ayarı o hedef için varsayılanında bırakır. Doğrudan değer olarak verilen bir ayar, bildirilen türde olmalıdır.',
    'List of compiler arguments for project sources.': 'Proje kaynakları için derleyici argümanlarının listesi.',
    'List of linker arguments.': 'Bağlayıcı argümanlarının listesi.',
    'Map environment names to string values.': 'Ortam değişkeni adlarını string değerlerle eşleyin.',
    'Map data files to their destinations in the build.': 'Veri dosyalarını derlemedeki hedef konumlarıyla eşleyin.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "WASI programlarına iletilecek adlar ya da `*` ile biten önekler. Yalnızca uygulama projesi `['*']` ile bütün değişkenleri seçebilir.",
    'Apps and stores': 'Uygulamalar ve mağazalar',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Birden çok aracın yapılandırma dosyası varsa bir aracı adıyla seçin. Özel bir derleme için `['node', 'build.mjs']` gibi bir komut dizisi verin.",
    'List of store names to use by default for upload, release and store commands.':
        'upload, release ve store komutlarının varsayılan olarak kullanacağı mağaza adlarının listesi.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Neyi ürettiğini çıktı uzantısı bildirir. Uygulama kimliğini ve görüntü seçeneklerini [app()](/reference/app/window/) üzerinde, kütüphane arşivi ve tarif ayrıntılarını da [library](/reference/extension-api/libraries/) üzerinde belirleyin.',
    'Type declarations': 'Tür bildirimleri',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Üretilen bildirimlerin biçimi için `sync` ya da `promise` kullanın. `linkFlags` içinde `-sJSPI` varsa kendiliğinden `promise` olur.',
    'License metadata': 'Lisans üst verisi',
    'Tag identifying the source revision in the license information.':
        'Lisans bilgisinde kaynak revizyonunu belirten etiket.',
    'Runtime settings': 'Çalışma zamanı ayarları',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        "Bir derleme aynı anda birkaç platformu hedefleyebilir. Daraltmak için [komut satırında bir çıktı seçin](/reference/cli/build/). Worker'ları ve dosyaları modülü başlatırken yapılandırın.",
    none: 'yok',
    App: 'Uygulama',
    Export: 'Dışa aktarım',
};
