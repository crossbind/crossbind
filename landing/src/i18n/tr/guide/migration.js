// The guide's "Migrating from cpp.js 1.x" page (src/guide/pages/migration.js) in Turkish, keyed by its English.
export default {
    'Migrating from cpp.js 1.x': "cpp.js 1.x'ten geçiş",
    'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.':
        "cpp.js 1.0.4 ile crossbind 2.0 arasında neler değişti: adlar, paketler, yapılandırma, CLI ve çalışma zamanı API'si; bir projeyi taşımanın adımlarıyla.",
    'crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](https://v1.crossbind.dev) stays online.':
        "crossbind, aynı başlık dosyası (header) içe aktarma modeliyle yeni bir ada sahip cpp.js'tir. Adımları sırayla izleyin; çoğu projenin ilk beşine ihtiyacı vardır. [cpp.js 1.x belgeleri](https://v1.crossbind.dev) yayında kalır.",
    'What was renamed': 'Adı değişenler',
    'cpp.js 1.x': 'cpp.js 1.x',
    'crossbind 2.x': 'crossbind 2.x',
    '`cpp.js`, the CLI and core': '`cpp.js`, CLI ve çekirdek',
    '`@cpp.js/plugin-*`, the seven plugins': '`@cpp.js/plugin-*`, yedi eklenti',
    '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))':
        '`crossbind` paketinden `crossbind()`, her paketleyici için tek eklenti ([4. adım](#bundler))',
    '`@cpp.js/package-<name>`, every platform in one package': '`@cpp.js/package-<name>`, her platform tek pakette',
    '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`':
        '`@crossbind/extension-<name>`, platforma göre bölünmüş: `-wasm`, `-android`, `-ios`, `-wasi`',
    '`cppjs.build.js`, package authors only': '`cppjs.build.js`, yalnızca paket yazarları',
    '`.cppjs/` cache directory': '`.cppjs/` önbellek klasörü',
    '`~/.cppjs.json` system config': '`~/.cppjs.json` sistem yapılandırması',
    '`_CPPJS_DATA_PATH_` placeholder in `env`': '`env` içindeki `_CPPJS_DATA_PATH_` yer tutucusu',
    '`org.js.cpp.<name>` iOS bundle and framework identifiers':
        '`org.js.cpp.<name>` iOS bundle ve framework tanımlayıcıları',
    '`bugra9/cpp.js` Docker image': '`bugra9/cpp.js` Docker imajı',
    '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI':
        "`ghcr.io/crossbind/web` ve `ghcr.io/crossbind/android`; CLI'ın içinde digest ile sabitlenmiş",
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.':
        "Ocak 2025'te çıkan cpp.js 1.0.4, son 1.x sürümüydü. Güncel sürüm crossbind {release}; npm'deki `{tag}` etiketinde yer alır. [Sürüm notları](/changelog/) iki sürüm hattını da kapsar.",
    'Coming from a cpp.js 2.0 beta?': 'Bir cpp.js 2.0 beta sürümünden mi geliyorsunuz?',
    'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).':
        "cpp.js adıyla yayınlanan 2.0 beta sürümlerinde burada anlatılan yapılandırma, CLI ve çalışma zamanı API'si zaten vardı; sizi yalnızca tablodaki ad değişiklikleri ilgilendirir: paket adları, yapılandırma dosyasının adı, CLI'ın adı ve native tanımlayıcılar. Son cpp.js belgeleri [cpp.js.org](https://cpp.js.org/) adresinde yayında kalır.",
    '1. Requirements': '1. Gereksinimler',
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.':
        "crossbind **Node.js 24.20 ya da daha yenisini** gerektirir; cpp.js 18 gerektiriyordu. Docker, mobil için CMake 3.28+ ve iOS için CocoaPods'lu Xcode değişmedi. İlk kararlı sürüme kadar crossbind paketleri npm'deki `{tag}` etiketindedir; bu yüzden kurulum komutları `{suffix}` taşır.",
    '2. Replace the packages': '2. Paketleri değiştirin',
    'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.':
        'Bir 1.x paketi Web, Android ve iOS ikililerini birlikte taşıyordu. Bir 2.x kütüphanesi platforma göre bölünür: tarayıcı, Node.js ve edge için `-wasm`, uygulamalar ve React Native için `-android` ve `-ios`, WASI için `-wasi`. `crossbind add`, meta paket `@crossbind/extension-gdal` paketini derlediğiniz her platformun varyantıyla birlikte kurar.',
    'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.':
        'On bir 1.x kütüphanesinin hepsi (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP ve zlib) yanlarında yenileriyle birlikte yayınlandı; [Kütüphaneler](/extensions/#libraries) onları listeler.',
    '3. Rename and update the config': '3. Yapılandırmayı yeniden adlandırın ve güncelleyin',
    'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.':
        '`cppjs.config.js` dosyasını `crossbind.config.js` olarak yeniden adlandırın. Proje ayarlarını en üst düzeye taşıyın ve projenin kullandığı uzantıları listeleyin.',
    '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.':
        '**Kütüphaneler uzantı olur.** `dependencies: [proj]`, `@crossbind/extension-proj` dosyasından içe aktarılarak `extensions: [proj()]` olur; `crossbind add @crossbind/extension-proj` onu derlediğiniz platformların paketleriyle birlikte kurar.',
    '**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.':
        '**Platforma özgü ayarların yeri değişti.** Platformları ve çıktıları projede seçin. Veri, ortam değişkenleri ve bayraklar hedefe göre değişiyorsa onları fonksiyon olarak yazın.',
    'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).':
        'Yeni biçimdeki ayarlar için [Yapılandırma](/reference/config/crossbind-config/) sayfasına bakın.',
    '4. Swap the bundler plugin': '4. Paketleyici eklentisini değiştirin',
    "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).":
        "Rollup, Webpack ve Rspack, cpp.js eklentisinin bulunduğu yere aynı `crossbind()` çağrısını alır; Webpack ve Rspack ayrıca eklentinin `getRule()` ve `getDevServerConfig()` satırlarını kaldırır, çünkü ikisini de `crossbind()` ekler. Metro'nun yapılandırması `crossbind(...)` içine girer; bir React Native uygulaması da `@cpp.js/plugin-react-native` yerine `@crossbind/extension-react-native` ve `@crossbind/extension-react-native-ios` paketlerini kurar. Bkz. [Paketleyici eklentileri](/reference/extension-options/tools/) ve [React Native](/guide/react-native/#metro).",
    '5. Update the JavaScript': "5. JavaScript'i güncelleyin",
    'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).':
        'Başlık dosyası içe aktarmaları yollarını korur; kütüphaneler için `@crossbind/extension-gdal/gdal.h` gibi yeni paket adlarıyla. `initNative()`, `initCppJs()` fonksiyonunun almadığı seçenekler alır: worker modu, kalıcı depolama, ortam değişkenleri ([Runtime API](/reference/js/init-native/#options)).',
    'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:':
        'Döndürülen modüldeki yardımcılar adlarını korur: `toArray`, `toVector`, `getFileBytes`, `getFileList` ve `autoMountFiles`. İki şey değişti:',
    '`generateVirtualPath()` is now `getRandomPath()`.': '`generateVirtualPath()` artık `getRandomPath()` oldu.',
    'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.':
        'Tarayıcı dosyaları artık `/virtual/` altında durmaz. `/memfs/<app>/` altına ya da kalıcı depolamayla `/opfs/<app>/` altına bağlanır ([Dosyalar](/guide/files/)). `autoMountFiles` yeni yolları döndürür; bu yüzden yalnızca onun döndürdüğünü kullanan kod çalışmaya devam eder, koda gömülü `/virtual/...` yolları ise çalışmaz.',
    '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.':
        'Önceki 2.0 betalarındaki `process.env.CROSSBIND_APP_PLATFORM` artık `process.env.CROSSBIND_PLATFORM` oldu ([Sayfa ve cihaz](/reference/app/page/#the-device)): derleme yalnızca yeni adı değiştirir.',
    '6. CLI and output names': '6. CLI ve çıktı adları',
    'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.':
        '`crossbind build` çalıştırın. Platformlar için `-p`, mimariler için `-a`, iş parçacığı modeli için `-t` (`st` ya da `mt`), çıktılar için `-o`, derleme türü için `-b` kullanın. Örneğin `crossbind build -p wasm -o node -t st` tek iş parçacıklı Node modülünü derler.',
    'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.':
        'Ayarları görmek için `crossbind config`, birini değiştirmek için `crossbind config set NAME value`, silmek için `crossbind config delete NAME` çalıştırın.',
    'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.':
        "`CROSSBIND_RUNNER=docker-exec crossbind build` ile container kendiliğinden başlar. `crossbind docker-exec delete` workspace'in container'larını kaldırır ve onları hâlâ kullanan derlemeleri yarıda keser.",
    'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.':
        'Önceki sürümler, başka bir ayarı değiştirdiğinizde varsayılan bir çalıştırıcıyı da kaydedebiliyordu. Crossbind, `~/.crossbind/config.json` içindeki `DOCKER_RUN`, `DOCKER_EXEC` ve `LOCAL` değerlerini dosyayı yeniden yazmadan `docker`, `docker-exec` ve `local` olarak okur. Yeni adı kaydetmek için örneğin `crossbind config set RUNNER docker` çalıştırın. `REMOTE` için kendi sunucunuzsa `remote`, crossbind cloud içinse `cloud` seçin. `CROSSBIND_RUNNER` dosyadakinin önüne geçer ve yeni adları gerektirir.',
    'New in 2.x.': "2.x'te yeni.",
    '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.':
        '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: hedef dosya adının bir parçasıdır.',
    '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.':
        '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`; örneğin `wasm-wasm32-mt-release` ya da `android-arm64-v8a-mt-release`. Onu yalnızca bir kütüphane yazar: bir uygulama kendi arşivini `.crossbind/prebuilt/` içinde tutar ve önceki bir sürümün bir uygulamada bıraktığı `dist/prebuilt/` artık kullanılmaz, bu yüzden onu silin.',
    'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.':
        'Derlenmiş modülü dosya adıyla içe aktaran bir betik ya da Cloudflare Worker yeni yola ihtiyaç duyar; güncel adları [Node.js](/guide/node/) ve [Edge](/guide/edge/) gösterir.',
    '7. Rebuild native apps': '7. Native uygulamaları yeniden derleyin',
    'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.':
        "iOS framework'leri `org.js.cpp.<name>` yerine `dev.crossbind.<name>` olarak tanımlanır. Bir React Native projesinde `pod install` komutunu yeniden çalıştırın ve iki platformu da yeniden derleyin; JavaScript tarafının 5. adımdan ötesine ihtiyacı yoktur.",
    'What you gain, optional': 'Kazandıklarınız, isteğe bağlı',
    '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.':
        '[Rust](/guide/rust/): `.rs` içe aktarmaları, `cargo({ … })` ve `rust({ crate })` paketleri.',
    "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.":
        "[Programlar](/guide/executables/): `platform: 'wasi'` derlemeleri ve `-standalone-wasi` komut araçları.",
    "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.":
        "[İş parçacıkları ve worker'lar](/guide/threads/): `threading: 'mt'` ve worker modu.",
    '[Files](/guide/files/): persistent OPFS storage in the browser.':
        '[Dosyalar](/guide/files/): tarayıcıda kalıcı OPFS depolaması.',
    'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).':
        '`dts` ile üretilen TypeScript tipleri; bkz. [Yapılandırma](/reference/config/crossbind-config/).',
    Checklist: 'Kontrol listesi',
    'Node.js 24.20 or newer.': 'Node.js 24.20 ya da daha yenisi.',
    'Packages swapped; one library variant per platform.':
        'Paketler değiştirildi; her platform için bir kütüphane varyantı.',
    '`crossbind.config.js` renamed, dependency imports and target settings updated.':
        '`crossbind.config.js` yeniden adlandırıldı; bağımlılık içe aktarmaları ve hedef ayarları güncellendi.',
    'Bundler plugin import renamed.': 'Paketleyici eklentisinin içe aktarması yeniden adlandırıldı.',
    '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.':
        '`initCppJs` artık `initNative`; koda gömülü `/virtual/` yolu yok.',
    'Build scripts use the new CLI flags and output names.':
        'Derleme betikleri yeni CLI bayraklarını ve çıktı adlarını kullanıyor.',
    'Mobile: pods reinstalled, both apps rebuilt.': "Mobil: pod'lar yeniden kuruldu, iki uygulama da yeniden derlendi.",
    Versions: 'Sürümler',
    'cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.':
        "Ocak 2025'te çıkan cpp.js 1.0.4, son 1.x sürümüydü. Güncel sürüm crossbind {release}. [Sürüm notları](/changelog/) iki sürüm hattını da kapsar.",
    'crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.':
        "crossbind **Node.js 24.20 ya da daha yenisini** gerektirir; cpp.js 18 gerektiriyordu. Docker, mobil için CMake 3.28+ ve iOS için CocoaPods'lu Xcode değişmedi.",
};
