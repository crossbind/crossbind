// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Turkish, keyed by its English.
export default {
    'Customizing a build': 'Derlemeyi özelleştirmek',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        "crossbind'ın derlediğini değiştirin: hedef başına bir ayar, kendi yönteminizle derlenen bir bağımlılık ya da bir kütüphanenin kendi tarifi; en az müdahale edenden başlayarak.",
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind her derleme bayrağı, ortam değişkeni, yol ve araç zinciri için bir varsayılan seçer. Biri uymadığında olabildiğince az şeyi değiştirin: bir bağımlılık geçersiz kılmasından önce bir `targetSpecs` girdisi, kendi tarifinizden önce de bir geçersiz kılma.',
    'Start with the least invasive': 'En az müdahale edenle başlayın',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        "Her geçersiz kılma, derlemeyi varsayılandan gözden kaçması kolay bir şekilde ayırır: `targetSpecs[].specs.binary.emccFlags` ile yapılabilecek olanı yapan bir `crossbind.build.js` hook'u, projenin bakımını ve anlaşılmasını zorlaştırır. Tercih sırasıyla:",
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Geçersiz kılma yok: kısıtı bir [hedef filtresi](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix) olarak yeniden ifade edin.',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        'Hedef başına bildirimsel bir değişiklik için, çalışan modülün ortam değişkenleri de dahil, `targetSpecs[].specs` ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        "Bir kütüphanenin yazarının, kaynağını getirmek ve derlemesini çalıştırmak için yazdığı `crossbind.build.js` hook'ları ([aşağıda](#recipes)).",
    "`~/.crossbind/config.json`, for this machine's defaults.":
        'Bu makinenin varsayılanları için `~/.crossbind/config.json`.',
    'You want to': 'Ne istiyorsunuz',
    Use: 'Kullanım',
    'Change something for every build': 'Her derleme için bir şeyi değiştirmek',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Muhtemelen hiçbir şey: kesin bir filtreyle bir `targetSpecs` girdisi',
    'Change something for one platform, runtime or build type':
        'Tek bir platform, çalışma zamanı ya da derleme türü için bir şeyi değiştirmek',
    'A `targetSpecs` entry with that filter': 'O filtreyle bir `targetSpecs` girdisi',
    'Pass an environment variable to the running module': 'Çalışan modüle bir ortam değişkeni geçirmek',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`; duruma bağlı olduğunda bir fonksiyon',
    'Build a dependency another way, or leave it out': 'Bir bağımlılığı başka şekilde derlemek ya da dışarıda bırakmak',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`crossbind.config.js` içinde `overrides` ya da `without` ([aşağıda](#dependencies))',
    'Patch the source of a library you wrap': 'Sardığınız bir kütüphanenin kaynağını yamalamak',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        'Kütüphanenin `crossbind.build.js` dosyasında `replaceList` ya da `sourceReplaceList`',
    'Set the Xcode team, or pick a runner other than Docker':
        'Xcode ekibini ayarlamak ya da Docker dışında bir çalıştırıcı seçmek',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Her geçersiz kılma noktası, neyi değiştirdiği ve bir örnekle: [Geçersiz kılma noktaları](/reference/config/overrides/).',
    'Build a dependency your way': 'Bir bağımlılığı kendi yönteminizle derlemek',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        "`@crossbind/extension-zlib` gibi bir kütüphanenin yayınlanmış hazır derlemesinden başka türlü derlenmesine (başka bir sürüm, daha fazla derleme bayrağı, yamalı kaynaklar, hazır derlemesinde olmayan bir feature), dışarıda bırakılmasına ya da başkasıyla değiştirilmesine ihtiyaç duyan bir uygulama, bunu `crossbind.config.js` dosyasında `overrides` ve `without` ile belirtir. crossbind bu durumda adı verilen kütüphaneleri her platformda kaynaktan yeniden derler (wasm'ı paketleyici eklentileri, Android'i React Native Gradle eklentisi, iOS'u ise `pod install` üzerinden) ve hazır olanların yerine onları bağlar. İkisi de yalnızca derlenen projede okunur: bir kütüphanenin kendi yapılandırması, onu bağlayan uygulama için hiçbir şeyi değiştirmez.",
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        "Bir kütüphanenin kendi feature'ları, örneğin `gdal({ features: { jpeg2000: true, curl: false } })`, geçersiz kılma gerektirmez: çağrısı onları ister ve başka türlü derlenmiş bir hazır derleme, tarif geçersiz kılması olan bir kütüphane gibi kaynaktan yeniden derlenir ([Kütüphaneler](/reference/extension-api/libraries/#libraries)).",
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Geçersiz kılınabilen tarif anahtarları: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (varsayılan olarak sona ekler; değiştirmek için `{ set: [...] }`), `getBuildParams` (zincirlenir: önce temel tarif fonksiyonunu, ardından tarifin kendi argümanlarını alır ve bunları `base` fonksiyonuna aktarmalıdır), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Dosya olmadan tek seferlik yeniden derlemeler: bir ortam değişkeni olarak `CROSSBIND_REBUILD_DEPS=all` (ya da virgülle ayrılmış bir ad listesi) veya `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        "Bir kütüphanenin kendi derlemesinde, bir bağımlılığı değiştiren bir geçersiz kılma ya da bir `without` her derlemede bildirilir ve npm'in yayınlamadan önce çalıştırdığı derlemeyi (`prepublishOnly`, `prepack`) durdurur: kütüphanenin kullanıcıları bağımlılığı tarifinin söylediği gibi bağlardı. Eski `crossbind.overrides.js` derlemeyi durdurur ve girdilerinin artık nereye yazıldığını adlandırır.",
    'How a rebuild works': 'Yeniden derleme nasıl çalışır',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        "Derleme, bağımlılığı kaynaktan `<app>/.crossbind/deps/<name>/` içine derler ve adının, `nativeVersion` değerinin, paket sürümünün ve geçersiz kılmanın hash'iyle anahtarlanan bir `.crossbind-rebuild.json` işaretçisi yazar. Bağımlılığın paketinin yeni bir sürümü onu yeniden derler, çünkü tarifi aynı upstream sürümünü başka türlü derleyebilir; örneğin bir yama ekleyen bir tarif.",
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        "Her yapılandırma yüklemesi, anahtarı hâlâ eşleşen bir işaretçiyi alır ve bağımlılığın yolları yeniden derlenmiş `dist` klasörüne geçer. Bu, süreçler arasında da geçerlidir: Android, Gradle yapılandırırken yeniden derler ve CMake'in yapılandırma adımı yeni yolları alır.",
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        "Android eklentisi, yeniden derlenen kümenin bir damgasını CMake'e geçirir (`-DCROSSBIND_DEPS_STAMP`); böylece geçersiz kılmaları değiştirmek CMake'in yapılandırma adımını yeniden çalıştırır ve elle temizlenecek bir `.cxx` klasörü kalmaz.",
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Yeniden derlemeler hedef hedef ilerler: daha sonra bir platform ya da ABI eklemek yalnızca eksik hedefleri derler. Aynı bağımlılığın aynı anda yapılan derlemeleri bir kilit dosyasında (`<name>.lock`) birbirini bekler.',
    'Removing an override': 'Bir geçersiz kılmayı kaldırmak',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Tarifi değiştiren, yani `rebuild: true` ötesinde bir şey içeren bir geçersiz kılma, işaretçinin anahtarını değiştirir; bu yüzden onu silmek, bir sonraki derlemede hazır derleme çıktılarına geri döner.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Yalın bir `{ rebuild: true }`, çıktısı aynı olduğu için hiç geçersiz kılma olmamasıyla aynı anahtara sahiptir; bu yüzden çıktıları onu sildikten sonra da kullanımda kalır. Hazır olanları geri getirmek için önbelleği silin:',
    'Sharp edges': 'Dikkat edilecek noktalar',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Geçersiz kılma fonksiyonları kaynak metinleriyle anahtarlanır.** Dışarıdan yakaladıkları bir değer anahtarı değiştirmez, bu yüzden onu düzenlemek eski önbelleği korur: her değeri fonksiyonun içine yazın.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Yarım kalmış bir yeniden derleme, örneğin öldürülen bir derlemenin bıraktığı ya da `dist/prebuilt/CMakeLists.txt` dosyası olmayan bir derleme, eksik sayılır ve yeniden derlenir; onu yalnızca okuyan bir süreç günlüğe bir satır yazar ve hazır derleme çıktılarına geri döner.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Kaynaktan derleme yayınlamayan, yani `crossbind.build` tarifi olmayan bir bağımlılık `using prebuilt` yazar ve yeniden derlenmez.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        "**iOS geçersiz kılmaları pod'lar kurulurken alır:** podspec'in hazırlık komutu yeniden derlemeyi çalıştırır ve xcframework'ü pod'a ekler. `overrides` ya da `without` değiştikten sonra `pod install` komutunu yeniden çalıştırın; tek başına bir Xcode derlemesi önceki çıktıları korur.",
    "A library's recipe": 'Bir kütüphanenin tarifi',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        "Bir kütüphanenin `crossbind.build.js` dosyası, sardığı upstream kodun nasıl getirilip derleneceğini söyler; bir uygulama hiçbir zaman böyle bir dosya yazmaz. crossbind'ın kendi kütüphanelerinde her platform varyantının `extensions/<name>/<platform>/crossbind.build.js` konumunda bir tane vardır; bu dosya `extensions/<name>/base/build.mjs` içindeki ortak tarifi içe aktarır ya da genişletir. Derleme, dışa aktarımlarını yanındaki `crossbind.config.js` dosyasının `config.build` değerine birleştirir.",
    'You need to': 'Gereken',
    'Download an upstream tarball': "Bir upstream tarball'ı indirmek",
    'Pass CMake or configure flags': 'CMake ya da configure bayrakları geçirmek',
    'Patch source files between the download and the build': 'İndirme ile derleme arasında kaynak dosyaları yamalamak',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList` ya da bir `configure` derlemesinde hedef başına `sourceReplaceList`',
    'Backport an upstream fix the pinned release lacks':
        'Sabitlenmiş sürümde olmayan bir upstream düzeltmesini geri taşımak (backport)',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        "İşe yarayan en basit hook'la başlayın: çoğu kütüphane yalnızca `getURL`, `buildType` ve `getBuildParams` gerektirir. En küçüğü olan zlib:",
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        "OpenSSL'inki gibi bir autotools derlemesi configure programını adlandırır ve bayrakları platform başına geçirir:",
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList`, çıkarılan kaynağı her hedef için bir kez yamalar. Bir `configure` derlemesi her hedefin kopyasını da yamalayabilir: `sourceReplaceList(target, depPaths)` kaynak hedefin derleme dizinine kopyalandıktan sonra çalışır ve `paths` değerleri o dizine göredir.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Her hook, argümanlarıyla: [crossbind.build.js](/reference/config/crossbind-build/); aldıkları `state` ve `target`: [Derleme durumu ve hedefler](/reference/config/build-state/). Kendi kütüphane paketinizi yapmak: [Kütüphane yayınlamak](/guide/publishing-a-library/).',
    'Anti-patterns': 'Kaçınılacak kalıplar',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        "`getBuildParams` yeterliyken derleme çalıştırıcısını `build: async (state)` ile değiştirmek: crossbind'ın zaten yaptığını yeniden yazarsınız. Önce bayrakları geçersiz kılın.",
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        "Bir projenin ayarlarını `~/.crossbind/config.json` içine yazmak: bu dosya bu makineye aittir ve CI'da yoktur. Ayarlar `crossbind.config.js` içine yazılır.",
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Emscripten bayraklarını hem `targetSpecs` hem `getBuildParams` içine yazmak: bir yer seçin.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Çıkarılan upstream kaynağı `replaceList` yerine elle düzenlemek: bir `replaceList` yaması sürüm yükseltmelerinde geçerli kalır, elle yapılan bir düzenleme kalmaz.',
};
