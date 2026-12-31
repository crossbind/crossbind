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
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        'Açıkça belirtilen `page` tüm sayfa çıktılarına uygulanır. Her statik çıktının paketleyiciyle birlikte kendi `source` dizinini kullanması için bu ayarı atlayın. `files` içinde boşluk içermeyen sabit ASCII dosya adlarıyla tam göreli yolları listeleyin.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Neyi ürettiğini çıktı uzantısı bildirir. Uygulama kimliğini ve görüntü seçeneklerini [app()](/reference/app/window/) üzerinde, kütüphane arşivi ve tarif ayrıntılarını da [library](/reference/extension-api/libraries/) üzerinde belirleyin.',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        "macOS üzerinde ya da ARM64 mimarili Linux için release modunda bir program derlemek üzere [QuickJS uzantısını](/extensions/quickjs/) kullanın. Bir Rust dosyası, `quickjs_api` ad alanında bildirimler içeren bir C++ başlık dosyası ya da her ikisini birden belirtin. Bu örnekte Apple çipli bir Mac'te Rust kullanılıyor.",
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'Betik `42` yazdırır. Her betik kendi bağlamında çalışır. C++ için `quickjs()` çağrısına `header` seçeneğini ekleyin ve kaynak klasörlerini `nativeDir` içinde listeleyin.',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS, kuyruktaki Promise görevlerini yürütür. En üst düzeydeki `await` dış olaylar olmadan tamamlanmalıdır.',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'QuickJS kaynak arşivini saklamak için `CROSSBIND_QUICKJS_CACHE` ile `node_modules` dışında bir dizinin mutlak yolunu belirtin. Varsayılan olarak `~/.crossbind/cache/quickjs` kullanılır.',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Lambda uzantısı](/extensions/lambda/) `index.mjs` dosyasını `index.handler` olarak paketler. Başka bir kaynak dosyası seçmek için `handler` ayarını kullanın. [Kaynaktan derlemek](/guide/node/#functions) için `prebuilt` ayarını kaldırın.',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Lambda ve Vercel için `prebuilt` dizinini proje köküne göre belirtin. Her `{arch}` için `<name>.linux-<arch>.node` ve `<name>.native.cjs` dosyalarını, varsa `data/` içindeki dosyaları ekleyin. `<name>` yerine proje adını yazın.',
    'Lambda and Vercel dependencies': 'Lambda ve Vercel bağımlılıkları',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'Derleme, kurulu bağımlılıklarda `import` veya `require` ile sabit bir yol üzerinden yüklenen JavaScript ve JSON dosyalarını paketler. `#imports` aynı paketin içindeki dosyalara yönlenmelidir. Proje kodu göreli yollarla `.json` dosyası içe aktaramaz.',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        'Çalışma zamanında dosya okuyan, `require` yollarını dinamik olarak oluşturan veya `__dirname` ya da `__filename` kullanan paketler için `runtimePackages` seçeneğini kullanın. Her doğrudan bağımlılığı paket dizinine göre belirtilen dosya yollarıyla eşleyin. Derleme `package.json` dosyasını otomatik ekler ve `{arch}` yerine hedef işlemci mimarisini yazar.',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        '`runtimePackages` içindeki bir JSON dosyasını ESM ile içe aktarırken `with { type: \'json\' }` kullanın. JSON yalnızca `default` değerini dışa aktarır.',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Vercel uzantısı](/extensions/vercel/) `serve.mjs` dosyasının varsayılan dışa aktarımını Node.js için paketler. Kaynak dosyasını `handler` ile değiştirin. Her mimari için ayrı bir Build Output API v3 dizini oluşturulur.',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Raspberry Pi uzantısı](/extensions/raspberry-pi/) Linux ARM64 için tam ekran kiosk uygulamasını Debian paketi olarak derler. `labwc: true` ayrı bir `.labwc` dosyası oluşturur ve otomatik başlatma ayarını değiştirmez. Mevcut uygulama bir paketleyici kullanıyorsa `piDeb()` çağırın ve `without` değerini `["deb", "tar-gz"]` olarak ayarlayın.',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        '`piKiosk()` içinde eşzamanlı çalışan `prepare(directory)` ile yalnızca listedeki dosyaların kopyalarını düzenleyin.',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[FreeBSD uzantısı](/extensions/freebsd/) FreeBSD amd64 üzerinde Clang kullanır. Çapraz derleme için `clang`, `clang++` ve `ld.lld` araçlarını `PATH` değişkenine ekleyin. Çıkardığınız FreeBSD 14.4 amd64 temel sisteminin mutlak yolunu `CROSSBIND_FREEBSD_SYSROOT` veya `sysroot` ile belirtin.',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        'Yalnızca `prebuilt` ile derlenen işleyiciler `crossbind/native` sanal modülünden bağlamaları içe aktarabilir. Node.js bu modülü doğrudan yükleyemez. Bu örneklerde `rustDouble` işlevini dışa aktaran bir eklenti kullanılıyor.',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Fastly uzantısı](/extensions/fastly/) bir HTTP işleyicisini yerel olarak paketler. `fastly.toml` dosyasında aynı proje adını kullanın. Önceden derlenmiş bir Wasm modülü `_start` fonksiyonunu dışa aktarmalı ve `fastly_http_resp.send_downstream` fonksiyonunu içe aktarmalıdır.',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'Derleme, eksik arşivleri indirip özetlerini doğruladıktan sonra `Fastly CLI 18.0.0` aracını ve C++ için ayrıca `WASI SDK 35` araçlarını çalıştırır. Rust derlemeleri `wasm32-wasip1` standart kitaplığını da indirir.',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        '`handler.tar.gz` arşivini oluşturmak için `npx crossbind build` komutunu çalıştırın. Kaynaktan derlemek için `main.cpp` dosyasıyla `fastly-cpp` seçeneğini, `main.rs`, `Cargo.toml` ve `Cargo.lock` dosyalarıyla `fastly-rust` seçeneğini kullanın. Bu yolları `cpp` ya da `rust` ile değiştirebilirsiniz. Ek kaynak dosyalarını `inputs` içinde listeleyin.',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` için Rust 1.99.1 gerekir. Önbelleği `~/.crossbind/cache/fastly` dışında bir dizinde tutmak için `CROSSBIND_FASTLY_CACHE` ile mutlak bir yol belirtin. `CROSSBIND_FASTLY_OFFLINE=1` ayarlandığında eksik arşivler derlemeyi durdurur ve Cargo `--frozen` seçeneğini kullanır.',
    'Browser extensions': 'Tarayıcı uzantıları',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        "[Tarayıcı uzantısı paketi](/extensions/web-extension/) listelediğiniz dosyaları `source` klasöründen kopyalar. Manifest V3 için bir açılır pencere ve bir service worker ekleyin. Firefox bu worker'ı arka plan betiği olarak kullanır. Uzantınızın gerçekte hangi verileri topladığını belirtin.",
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Chrome ve Firefox için `zip` aracını `PATH` değişkenine ekleyin. Üç tarayıcı da çevrimdışı profili kullanır. `connect-src \'self\'` ve `script-src \'self\' \'wasm-unsafe-eval\'` yönergelerini örnekteki gibi yazın.',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        "İki ZIP dosyasını ve Firefox için kaynak kod arşivini oluşturmak üzere `npx crossbind build` komutunu çalıştırın. Xcode yüklü bir Mac'te ayrıca `safari` fonksiyonunu içe aktarın, `output` listesine `safari` değerini ve `extensions` listesine aşağıdaki çağrıyı ekleyin. Proje köküne 1024 × 1024 piksellik bir PNG dosyası koyun. Hem macOS hem de iOS uygulaması imzasızdır.",
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        'Her üç uzantıda da `prepare(directory, context, manifest)` ile hazırlanan dosyaları ve manifesti düzenleyebilirsiniz. Yeni dosyaları `{ files: [...] }` içinde listeleyip döndürün.',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Figma uzantısı](/extensions/figma/) listedeki dosyaları `figma/` klasörüne kopyalar. `src/manifest.json` dosyasında `main` için `code.js`, `ui` için `ui.html` belirtin. Arayüz betiğine `new Uint8Array([/* crossbind.wasm */])` ifadesini bir kez ekleyin.',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Obsidian uzantısı](/extensions/obsidian/) eklenti klasörüne `manifest.json` dosyasındaki `id` değerini ad olarak verir. `main.js` dosyasına `new Uint8Array([/* crossbind.wasm */])` ifadesini bir kez ekleyin. `styles.css` kullanmıyorsanız bu dosyayı `files` listesinden çıkarın.',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Figma ve Obsidian için `wasm` değerini `root` dizinine göre bir yol ya da derleme bağlamını alıp doğrudan veya bir Promise ile `Uint8Array` döndüren bir fonksiyon olarak belirtebilirsiniz. Betik baytları zaten içeriyorsa `wasm` seçeneğini atlayın.',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[VS Code uzantısı](/extensions/vscode/) iki VSIX paketi oluşturmak için `PATH` üzerindeki `vsce` aracını kullanır. Önce `package.json` dosyasında `main` ve `browser` alanlarında belirtilen betikleri paketleyin. Her paket kendi betiğini ve `files` listesindeki ortak dosyaları içerir. Ek dosyaları `host` veya `web` altında listeleyin.',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'macOS veya Linux üzerinde `@vscode/vsce` 4.1.1 ile derleyin.',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'macOS’ta [Adobe UXP uzantısı](/extensions/uxp/) Photoshop için v6 biçiminde bir manifest okur. `host.app` alanına `PS`, `host.minVersion` alanına `24.2.0` veya daha yeni bir sürüm, `requiredPermissions.enableAddon` alanına `true` ve `addon.name` alanına `counter.uxpaddon` yazın.',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        '`files` içindeki her eklenti yolunu `root` altındaki bir kaynakla eşleştirin. `main` değerini `main.js` olarak ayarlayın. Node-API kayıt kodunu `CROSSBIND_NODE_CHECK` koşuluna bağlayın. Yerel testlerde kullanacağınız `dist/counter.node` dosyasını oluşturmak için `npx crossbind build` çalıştırın. Node başlıkları farklı bir dizindeyse `NODE_INCLUDE_DIR` değişkenini ayarlayın.',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Photoshop için `uxp` çıktısını seçin ve `UXP_HYBRID_SDK` değişkenini arşivden çıkardığınız SDK dizinine ayarlayın. Hazır bir dosya kullanacaksanız `cpp`, `headers` ve `rust` yerine `prebuilt: "counter.uxpaddon"` yazın. `dist/<id>/` altındaki yerel eklenti `mac/<arch>/counter.uxpaddon` dosyasını içerir. `.ccx` paketini ayrıca oluşturmanız gerekir.',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` yerel kodu Node.js üzerinde sınar. Eklentiyi ayrıca Photoshop içinde doğrulayın.',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[TV uzantısı](/extensions/tv/) aynı sayfayı Samsung ve LG için paketler. `config.xml` ile `appinfo.json` dosyalarını ve kare bir PNG görselini proje köküne yerleştirin. Her iki manifest dosyasında da `index.html` ve `icon.png` dosyalarına başvurun.',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'Her iki çıktıda da `manifest` ile özel bir yol belirtebilirsiniz. Üretilen dosyaları `prepare(directory, context)` içinden `{ files: [...] }` ile döndürün. Tizen’de `archive`, widget dosyasının adını belirler.',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        '`source: null` ayarıyla webOS, `page` ile seçilen sayfayı kullanır. Dosyaları `files` altında listeleyin ve `appinfo.json` dosyasına `exclude` eklemeyin.',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        "İmzasız Tizen widget'ı için `zip` ve `unzip` gerekir. webOS IPK paketi için `ares-package` ile `ares-config` aracının `tv` profili gerekir. İki arşivi de oluşturmak için `npx crossbind build` komutunu çalıştırın.",
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Android TV ve Wear OS için `ANDROID_HOME` değerini platform 36, Build Tools 37.0.0 ve NDK 30.0.16248370 içeren SDK dizinine ayarlayın. JDK 17 veya üstü ile Gradle 9.8.1 kurun. Gradle çevrimdışı çalıştığı için bağımlılıkları önbellekte bulunmalıdır. Araçları `npx crossbind doctor` ile denetleyin.',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'macOS veya Linux üzerinde hedefinize uygun komutu bir kez çevrimiçi çalıştırın. `prepare()`, Gradle bağımlılıklarını `GRADLE_USER_HOME` dizinine indirir (varsayılan olarak `~/.gradle`).',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        '`main` altında `AndroidManifest.xml` dosyasını, `java/` ile `res/` dizinlerini ve varsa `assets/` dizinini sağlayın. `id` için Java ad alanını kullanın. JNI kaynaklarını `cpp`, ek başlık dosyalarını `headers` altında listeleyin. `library` için varsayılan ad `screen` olur.',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        'Her iki ABI için tek seferde derleme yapmak üzere `arm64` seçin. Her çıktı `dist/` dizininde test için hata ayıklama anahtarıyla imzalanmış `<name>-<output>.apk` ve `<name>-<output>.aab` dosyalarını üretir.',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        "`androidTV({ banner })`, [`app()`](/guide/apps/#config) yanında kullanıldığında uygulamaya TV'ler için ayrı bir paket verir. Afiş, TV'nin uygulamayı gösterdiği 320 × 180 boyutunda bir PNG'dir.",
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        "`crossbind build -p android -o android-tv` yalnızca bu paketi derler: `<name>-android-tv.apk` ve bir yükleme anahtarıyla bir `.aab`. Paket Android 12 ve sonrasında çalışır ve birçok TV'nin çalıştırdığı tek tür olan 32 bit kodu da içerir. Google Play onu telefonun paketinden ayrı olarak, bir TV kanalında ve kendi derleme numarasıyla alır.",
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        "32 bit kodda `std::fstream` bir dosyada 2 GiB'ın ötesine konumlanamaz, `std::filesystem::resize_file` da dosyayı bundan büyük yapamaz. Bu, NDK'nın C++ kütüphanesinin bir sınırıdır. Böyle dosyalar için `fopen` ve `fseeko` kullanın.",
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'Sayfada, `@crossbind/extension-android-tv/page` modülündeki `takeArrows()` kumandanın oklarıyla odağı bir denetimden diğerine taşır. Başka bir cihazda hiçbir şey yapmaz.',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        'Uzantı, `app()` olmadan kendi Android kaynaklarınızdan bir TV uygulaması derler. Onu bir kez hazırlayın:',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'Bu uygulama API 31 ve üstünde ARMv7 ve ARM64 için derlenir. Manifest dosyasında `android.software.leanback` özelliğini zorunlu kılın, `LEANBACK_LAUNCHER` kategorisine sahip bir etkinlik ve bir afiş tanımlayın. `android.hardware.touchscreen` özelliğini isteğe bağlı olarak ayarlayın.',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Wear OS uzantısı](/extensions/wear-os/) API 33 ve üstünde ARM64 ve x64 için derleme yapar. Manifest dosyasında `android.hardware.type.watch` özelliğini zorunlu kılın, `LAUNCHER` kategorisine sahip bir etkinlik tanımlayın ve `com.google.android.wearable.standalone` değerini `true` olarak ayarlayın.',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        "Mac'e Xcode, seçilen SDK'lar ve XcodeGen kurun. Üç platform için `swiftui()` fonksiyonunu bir kez çağırın. `swift` dosyalarını, `cpp` kaynağını ve köprü başlık dosyasını (`header`) `root` dizinine göre belirtin. Ek başlık dosyaları için `headers`, uygulama paketinin köküne kopyalanacak dosyalar için `resources` kullanın.",
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'En düşük işletim sistemi sürümü varsayılan olarak her SDK’nın kendi sürümüdür. `deployment` tüm platformlar için bu değeri değiştirir. `resources` içinde adları benzersiz dosyaları tek tek listeleyin.',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        'İsterseniz `rust` değerini `Cargo.lock` dosyası içeren bir `no_std` crate dizinine ayarlayın. Nesne dosyasında çözümlenmemiş simge kalmamalıdır. Rust nightly sürümünü `rust-src` ile kurun ve araç zincirini `CROSSBIND_APPLE_RUST_TOOLCHAIN` ile seçin.',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` komutu `Counter.app` ve `lib<sdk>-arm64.a` dosyalarını `dist/<platform>/<arch>/` altına yazar. Cihaz uygulamaları imzasızdır. Simülatör uygulamaları geçici bir imza alır.',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[visionOS uzantısı](/extensions/visionos/) cihaz için `xros`, simülatör için `xrsimulator` kullanır.',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[tvOS uzantısı](/extensions/tvos/) Apple TV için `appletvos`, simülatör için `appletvsimulator` kullanır.',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[watchOS uzantısı](/extensions/watchos/) Apple Watch için `watchos`, simülatör için `watchsimulator` kullanır. ARM64 cihaz derlemeleri watchOS 26.0 veya üstünü gerektirir.',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[HarmonyOS uzantısı](/extensions/harmonyos/) SDK gerektirmeden `dist/entry/` altında bir ARM64 modülü hazırlar. Her modül anahtarı yerel bir kitaplığa ad verir. ArkTS kodunda `libcounter.so` ve `librustcounter.so` kitaplıklarını içe aktarın. Köprü, modül adını `CROSSBIND_HARMONY_NAME` makrosundan alır.',
    'Merge `dist/entry/` into an existing application module.':
        '`dist/entry/` dizinini mevcut bir uygulama modülüne ekleyin.',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        '`dist/arm64-v8a/*.so` dosyalarını derlemek için `harmonyos-native` çıktısını seçin ve `OHOS_NDK_HOME` değişkenini SDK’nın `openharmony/native` dizinine ayarlayın. Rust için `aarch64-unknown-linux-ohos` hedefi gerekir. Özel bir sysroot kullanıyorsanız `OHOS_RUST_SYSROOT` değişkenini ayarlayın. HAP paketini DevEco Studio’da ayrıca derleyin. Uygulamada SDK ile uyumlu `libc++_shared.so` dosyası bulunmalıdır.',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Node-API 7 ile test etmek için `harmonyos-node` çıktısını, `macos` veya `linux` platformunu ve `arch: process.arch` ayarını seçin. Köprüde Node kodunu seçmek için `CROSSBIND_HARMONY_NODE` makrosunu kullanın. CMake 3.18 veya üzeri yerel testler için `dist/host/*.node` dosyalarını derler.',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        "[Godot uzantısını](/extensions/godot/) ve Godot sürümünüze uygun dışa aktarma şablonlarını kurun. Godot'ta crossbind eklentisini etkinleştirin. Gradle ve [OpenXR](/reference/js/xr/#godot) için varsayılan `godot()` ayarıyla ARM64 APK veya Google Play için uygulama paketi oluşturun.",
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        "Bu yapılandırma Android telefonlar için `arm64-v8a` ve `x86_64` mimarilerini içerir. Standart APK şablonunu kullanın, Gradle'ı devre dışı bırakın ve `package/unique_name` için `com.example.game` gibi açık bir kimlik belirtin.",
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        "JDK 17 ve `python3` kurun. `ANDROID_HOME` değişkenine Build Tools 35 ya da sonrasını içeren SDK'nın yolunu verin.",
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'Debug derlemeleri ve yükleme anahtarı olmayan release derlemeleri test için imzalanmış bir APK üretir. Release APK ve AAB almak için [yükleme anahtarını](/guide/google-play/#upload-key) yapılandırın ve `BUNDLETOOL_CLASSPATH` değişkeninde bundletool JAR dosyasıyla bağımlılıklarının yollarını belirtin.',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'AAB için Godot 4.6.3 ile eşleşen şablonları kullanın. Derleme için `targetSdkVersion` en az 36, `compileSdkVersion` ise en az bu hedef sürüm kadar olmalıdır.',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "Bir TV için `godot()` çağrısını koruyun ve `arch: ['arm64', 'arm']` verin; birçok TV yalnızca 32 bit kod çalıştırır. Ön ayarda `arm64-v8a` ve `armeabi-v7a` seçin, Gradle derlemesini kullanın, `gradle_build/min_sdk` değerini `31` yapın ve `package/show_in_android_tv` seçeneğini açın. Google Play için projenin Android derleme şablonundaki manifest dosyasına bir afiş ve isteğe bağlı `android.hardware.touchscreen` ekleyin.",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        "Diğer hedefler için `platforms` değerini değiştirin. macOS derlemeleri varsayılan olarak evrenseldir. Windows ve Linux'ta her ön ayar `binary_format/architecture` ile tek bir işlemci mimarisi seçer (`x86_64` ya da `arm64`).",
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux ve Windows’ta varsayılan mimari x64’tür. ARM64 için `-a arm64` seçeneğini ekleyin ve ön ayarda `binary_format/architecture` değerini `arm64` yapın. Her işlemci için ayrı ön ayarı olan bir projede ön ayarı `-a` seçer.',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        "Xcode kurulu bir Mac'te iOS ön ayarında `application/export_project_only=true` değerini ve `application/bundle_identifier` alanını ayarlayın. Cihaz derlemesi imzasız bir `.xcarchive`, simülatör derlemesi imzasız bir `.app` üretir.",
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        "Godot 4.6.1'in iOS simülatör şablonu yalnızca `x86_64` içerir. `arm64` simülatörü için uyumlu bir şablon ve GDExtension gerekir.",
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Rust bağımlılıkları için `arm64` simülatör şablonu gerekir. Yalnızca cihaz arşivini oluşturmak için `-a device` kullanın.',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        "macOS'ta [Unity uzantısı](/extensions/unity/), Unity 6000.3 için C# betiklerini ve yerel kütüphaneleri paketler. `libraries` içindeki her anahtar bir kütüphanenin adıdır. Bir C++ kaynak dosyası, bağımsız bir Rust dosyası veya bilgisayarınızın mimarisine uygun bir `.dylib` belirtin.",
    'The package `displayName` defaults to `assembly`.':
        'Paketin `displayName` değeri varsayılan olarak `assembly` değeridir.',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        'Ek C++ başlık dosyalarını `headers`, C# testlerini `tests` altında listeleyin. `npx crossbind build` komutu, geçici imzalı `libcounter.dylib` dosyasını içeren `dist/org.example.counter-1.0.0.tgz` arşivini oluşturur. Paketleme için Unity Editor gerekmez.',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Unreal Engine uzantısı](/extensions/unreal/) `zip` ile eklentinin kaynaklarını ve önceden derlenmiş Win64 DLL dosyalarını `Counter-Win64.zip` arşivine ekler. DLL dosyalarını derleme kurallarındaki `RuntimeDependencies` alanında bildirin. Paketleme sırasında UnrealBuildTool çalışmaz.',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        '`Counter.uplugin` dosyasında `FileVersion` değerini `3`, `SupportedTargetPlatforms` değerini `["Win64"]` olarak ayarlayın. `Counter` adlı tek bir `Runtime` modülü tanımlayın ve `PlatformAllowList` için `["Win64"]` belirtin.',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        "Apple çipli Mac'te [Defold uzantısı](/extensions/defold/), Extender'ı çağırmadan `arm64-osx` için `libcounter.a` derler. `ext.manifest` dosyasındaki ad, C++ köprüsünde `DM_DECLARE_EXTENSION` ile bildirdiğiniz adla eşleşmelidir.",
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        '`cpp` ile C++ kaynağını, `rust` ile bağımsız bir Rust kaynağını veya ikisini birden belirtin. `library` seçeneği varsayılan olarak `name` değerini alır. Oyuna `dist/cpp/counter/` ve `dist/rust/counter/` klasörlerinden yalnızca birini kopyalayın.',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        "macOS'ta [Cocos Creator uzantısı](/extensions/cocos/) `files` içindeki her hedefi `root` altındaki bir kaynakla eşleştirir. TypeScript, CMake ve yerel kodun kaynak dosyalarını derlemeden `Counter-Creator-3.8.7.zip` arşivine ekler.",
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        "Boş kaynak dosyalarına izin verilmez. Boyut sınırı dosya başına 1 MiB, toplamda 32 MiB'dir. `native/engine/mac/CMakeLists.txt` dosyasını oluşturmak için önce macOS projesini dışa aktarın.",
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        '`zip` ve `unzip` araçlarını kurun. Dışa aktarılmış bir Creator 3.8.7 projesine güvendiğiniz bir arşivi eklemek için adıyla dışa aktarılan `install(project, archive, { name: "Counter", files: Object.keys(files) })` fonksiyonunu çağırın. Yerel değişiklikleriniz korunur.',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        "[Steam Deck uzantısı](/extensions/steam-deck/) macOS veya Linux'ta `tar` ile `export/` dizininin tamamını paketler. Statik olarak ya da glibc ile bağlanmış bir Linux x64 çalıştırılabilir dosyası sağlayın. Sembolik bağlantıları dışarıda bırakın ve `launch.sh` adını başlatıcıya ayırın.",
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        'Örnekteki kimlikleri değiştirin. `.steam.tar.gz` arşivinde yerel bir SteamPipe önizlemesi bulunur. Derleme sırasında oturum açılmaz veya dosya yüklenmez. Linux x64 uygulamanız çalıştırılabilir dosyasını zaten bildiriyorsa mevcut `output` değerini ve `steamDeck({ appId, depotId })` çağrısını koruyup `deckGame()` çağrısını kaldırın.',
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
