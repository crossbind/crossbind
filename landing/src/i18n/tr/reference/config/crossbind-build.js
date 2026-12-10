// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Turkish, keyed by its English.
export default {
    'crossbind.build.js': 'crossbind.build.js',
    "Every export of a package's build hooks file, and when the CLI calls each.":
        "Bir paketin derleme hook'ları dosyasının her dışa aktarımı ve CLI'ın her birini ne zaman çağırdığı.",
    "A package author's file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        'Bir paket yazarının dosyası: bir paketin sardığı upstream kütüphanenin nasıl getirilip derleneceği. Uygulamalar onu hiçbir zaman yazmaz. Derleme, dışa aktarımlarını yanındaki `crossbind.config.js` dosyasının `config.build` değerine birleştirir.',
    Shape: 'Biçim',
    Source: 'Kaynak',
    'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.':
        "CLI'ın indirip `state.config.paths.build` içine çıkardığı upstream tarball'ının URL'si. `version`, `package.json` dosyasının `nativeVersion` alanıdır.",
    'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.':
        "Aynı tarball'ı sunan başka https URL'leri. `getURL` üzerinden indirme başarısız olduğunda ya da baytları `sha256` ile tutmadığında CLI bunları sırayla dener. Lisans ve SBOM satırları yine `getURL` adresini adlandırır.",
    'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.':
        "`getURL` fonksiyonunun döndürdüğü tarball'ın, indirmede denetlenen sağlama toplamı. Lisans ve SBOM satırları ile bir `-bin` paketinin provenance bloğu onu buradan alır; ikili dosya yayınlayan bir paket buna ihtiyaç duyar.",
    'Build system': 'Derleme sistemi',
    "`'cmake'` runs CMake's configure and build steps. `'configure'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.":
        "`'cmake'` CMake'in yapılandırma ve derleme adımlarını çalıştırır. `'configure'` ise bir autotools projesi için, [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) gibi, `./configure && make` çalıştırır.",
    "With `buildType: 'configure'`: the configure script to run. OpenSSL's is `./Configure`, with a capital C.":
        "`buildType: 'configure'` ile: çalıştırılacak configure betiği. OpenSSL'inki büyük C ile `./Configure` şeklindedir.",
    "With `buildType: 'configure'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.":
        "`buildType: 'configure'` ile: tek bir `make` yetmediğinde aşamalara bölünen make adımı; örneğin OpenSSL önce `make all`, sonra `make install` gerektirir.",
    'Tools and vendored copies': 'Araçlar ve içe alınmış kopyalar',
    'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).':
        'Yalnızca bir `-bin` paketinde: araçlarının eşlemesi. Derleme ondan npm komut ara katmanlarını (shim), `.npmignore` dosyasını, `crossbind-bin.json` dosyasını ve çok çağrılı (multicall) aracı türetir; `crossbind.provenance` alanını ve bileşik lisansı da `package.json` dosyasına yazar. Şeması [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema) içinde.',
    "Third-party code the upstream compiles into the artifact, by platform, as GDAL's built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.":
        "Upstream projenin çıktıya derlediği üçüncü taraf kod, platforma göre; örneğin GDAL'ın yerleşik codec'leri. `crossbind licenses` bunlardan, kaynak ağacındaki lisans metinleriyle bildirim ve SBOM satırları oluşturur; derleme bu metinleri `dist/licenses/<name>/` içine kopyalar, böylece npm'den kurulan bir pakette de bulunurlar.",
    'Configure step': 'Yapılandırma adımı',
    "Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target's dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `'so'` on Android and `'a'` elsewhere; and `buildPath` the target's build folder. Branch on `target.platform`, as `'wasm'`, `'android'` or `'ios'`, and on `target.runtime`, `'st'` or `'mt'`.":
        "Ek CMake `-D` bayrakları ya da `configure` argümanları. `target` derleme hedefidir, `{ platform, arch, runtime, … }`; `depPaths` bu hedefin bağımlılıklarının yollarıdır, `depPaths.<libName>.header` ve `.lib`; `ext` Android'de `'so'`, diğer yerlerde `'a'`; `buildPath` de hedefin derleme klasörüdür. `target.platform` değerine, örneğin `'wasm'`, `'android'` ya da `'ios'`, ve `target.runtime` değerine, `'st'` ya da `'mt'`, göre dallanın.",
    'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.':
        "Derlemenin ortam değişkenleri, örneğin `CFLAGS`, `CXXFLAGS` ve `LDFLAGS`; her biri bir `NAME=value` string'i. Kodun çalıştığı ortamı ayarlayan, `crossbind.config.js` içindeki `targetSpecs[].specs.env` değil.",
    'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.':
        '`dependencies` ile bağlananların ötesinde bağlama satırına eklenen kütüphaneler. Nadiren gerekir: çoğu upstream kütüphane kendininkileri bildirir.',
    'Changing the source': 'Kaynağı değiştirmek',
    "Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL's wasm build gates a CPU intrinsic this way, curl's swaps in Emscripten's Fetch API, and SQLite's Android build fixes its Makefile.":
        "Çıkarılan kaynağı configure'dan önce değiştirir: `regex`, `paths` değerinin adlandırdığı, `state.config.paths.build` yoluna göreli glob'larla seçilen dosyalarda aranır ve `replacement` ile değiştirilir. GDAL'ın wasm derlemesi bir CPU intrinsic'ini bu şekilde koşula bağlar, curl'ünki Emscripten'in Fetch API'sini devreye alır, SQLite'ın Android derlemesi de Makefile'ını düzeltir.",
    "`replaceList` as a function, for a regex or a replacement made from the target and its dependencies' paths.":
        'Hedeften ve bağımlılıklarının yollarından oluşturulan bir regex ya da yerine koyma için fonksiyon olarak `replaceList`.',
    'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.':
        "Yayınlanmış kaynağa karşı, yolları onun köküne göreli birleşik diff'ler; `replaceList` öncesinde `git apply` ile bir kez uygulanır, bu yüzden git `PATH` üzerinde olmalıdır. Uygulanamayan bir yama derlemeyi durdurur; bir yamayı eklemek, değiştirmek ya da kaldırmak kaynağı yeniden çıkarır ve her hedefi yeniden derler. `advisories` bir yamanın neyi düzelttiğini adlandırır, böylece bağımlılık botu bu güvenlik bildirimlerini sabitlenmiş sürüme karşı raporlamayı bırakır. Bir sürüm yamayı içerdiğinde yama kaldırılır. zlib, jpegturbo ve expat upstream güvenlik düzeltmelerini bu şekilde taşır.",
    'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.':
        'Configure öncesinde derleme klasörüne kopyalanan dosyalar; her biri listelediği yollara. GDAL bu şekilde boş bir `.cpp` ekler; bu, bağlayıcının aksi hâlde atlayacağı nesne dosyalarını dahil etmesini sağlar.',
    'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.':
        'Derlenen çıktıların yanında gönderilen dosyalar; her biri çıktı klasörü altında listelediği yollara. OpenSSL, CA paketini bu şekilde gönderir.',
    Lifecycle: 'Yaşam döngüsü',
    'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.':
        '`state` nesnesini, yapılandırma yüklendikten sonra ve herhangi bir hedef derlenmeden önce bir kez değiştirir. Çoğu paket buna hiç ihtiyaç duymaz.',
    "Commands run before CMake's configure step, as an autotools project regenerates its configure script after `replaceList` changes it.":
        "CMake'in yapılandırma adımından önce çalışan komutlar; örneğin bir autotools projesi, `replaceList` değiştirdikten sonra configure betiğini yeniden üretir.",
    'How the CLI uses these hooks': "CLI bu hook'ları nasıl kullanır",
    'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:':
        'Her platform paketi için (`-wasm`, `-android`, `-ios` ve diğerleri) derleme:',
    "Reads the package's `nativeVersion` from `package.json`.":
        'Paketin `nativeVersion` değerini `package.json` dosyasından okur.',
    'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.':
        '`state.config.paths.build` klasörünü doldurmak için `getURL(version)` fonksiyonunu çağırır; bir indirme başarısız oldukça ya da `sha256` ile tutmadıkça da sırayla `getMirrors(version)` adreslerinin her birini dener.',
    "Builds it: with `buildType: 'cmake'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: 'configure'`, `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.":
        "Onu derler: `buildType: 'cmake'` ile `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; `buildType: 'configure'` ile `[configureProgram || './configure'] [getBuildParams flags] && make && make install`.",
    'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.':
        'Çıktıları (`.a`, `include/`, …) `state.config.paths.output` içinde toplar.',
};
