// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Turkish, keyed by its English.
export default {
    'Publishing packages':
        'Paket yayınlamak',
    "Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way crossbind's libraries are built.":
        "Kendi C, C++ ya da Rust kodunuzu, crossbind'ın kütüphanelerinin derlendiği şekilde, her platform için hazır paketler olarak npm'e gönderin.",
    'A crossbind package is an npm package that apps list in their `extensions`, by the function its `crossbind.extension.js` exports. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/extension-<name>` package is made this way.':
        'crossbind paketi, uygulamaların `crossbind.extension.js` dosyasının dışa aktardığı fonksiyonla `extensions` içinde listelediği bir npm paketidir. Onu her platform için bir kez derler ve kütüphaneleri yayınlarsınız; uygulamalar kodunuzu derlemeden onları bağlar. Her `@crossbind/extension-<name>` paketi bu şekilde yapılır.',
    'Package types':
        'Paket türleri',
    "The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. crossbind's libraries are prebuilt, and so is what the rest of this page builds.":
        'Varsayılan. `dist/prebuilt/` altında her platform için derlenmiş kütüphaneler; böylece uygulama sizin hiçbir kodunuzu derlemez. crossbind\'ın kütüphaneleri hazırdır (prebuilt); bu sayfanın geri kalanında derlenen de öyle.',
    "Your headers and sources, compiled in the app's own build.":
        'Başlık dosyalarınız (header) ve kaynaklarınız; uygulamanın kendi derlemesinde derlenir.',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "`paths.output: '.'` ile kendi `CMakeLists.txt` dosyanız: uygulama onu `add_subdirectory` ile ekler ve derler. Kütüphane hedefini, uygulamanın derlemesinin verdiği `CROSSBIND_LIB_NAME` ile adlandırın, çünkü uygulamaya yalnızca o hedefin `PUBLIC` include dizinleri ulaşır.",
    'A Rust crate built per platform; see [Rust crates](#rust).':
        "Her platform için derlenen bir Rust crate'i; bkz. [Rust crate'leri](#rust).",
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        'Her C++ türünün bir şablonu var: `{create} -- my-lib Library Prebuilt`; `Prebuilt` yerine `Source` ya da `CMake` ile.',
    'The package config':
        'Paket yapılandırması',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `cpp()` installs the package's headers beside them, and `cpp({ types: true })` writes one declaration file for them and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "`export.libName`, paketin gönderdiği arşivleri her kütüphane için bir tane olacak şekilde listeler (OpenSSL için `['ssl', 'crypto']`); varsayılanı `general.name` değeridir. `paths.output` yayınladığınız klasördür. `cpp()` paketin başlık dosyalarını onların yanına kurar; `cpp({ types: true })` ise onlar için tek bir tip bildirimi dosyası yazar ve `package.json` dosyasındaki `types` alanını ona yönlendirir; böylece `mylib/<header>.h` içe aktarmaları tip kazanır. Diğer `export` alanları [Yapılandırma](/guide/configuration/#export) sayfasındadır.",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        'Bir paketin `targetSpecs` alanı, ona bağımlı her uygulamaya ulaşır: bildirdiği `data` ve `env` ([Veri dosyaları](/guide/assets/#packages)) ile bir Node.js eklentisinin bağlaması gereken bir sistem kütüphanesi için `binary.addonFlags` ya da başlık dosyalarınızın beklediği bir define için `cmake.compileOptions` gibi bayraklar.',
    'Beside it, `crossbind.extension.js` makes the package a library apps list: its name, the contract it is written for, the package each platform links, here the package itself, and cpp, which its headers need in the apps that list it.':
        "Onun yanında `crossbind.extension.js`, paketi uygulamaların listelediği bir kütüphane yapar: adını, yazıldığı sözleşmeyi (contract), her platformun bağladığı paketi (burada paketin kendisini) ve onu listeleyen uygulamalarda başlık dosyalarının gerek duyduğu cpp'yi verir.",
    'Point `package.json`\'s `crossbind.extension` at it, as `"crossbind": { "extension": "./crossbind.extension.js" }`, so `crossbind add mylib` finds it, and give the package the npm keyword `crossbind-extension`.':
        '`package.json` dosyasındaki `crossbind.extension` alanını, `"crossbind": { "extension": "./crossbind.extension.js" }` biçiminde ona yönlendirin ki `crossbind add mylib` onu bulsun, ve pakete `crossbind-extension` npm anahtar kelimesini verin.',
    'Build once per platform':
        'Her platform için bir kez derleyin',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        "`-e` olmadan `crossbind build` yalnızca kütüphaneleri üretir; bir paketin yayınladığı da budur: statik arşivler ve Android'de paylaşılan kütüphaneler. Desteklediğiniz her platform için çalıştırın; iOS ve macOS bir Mac'te, geri kalanlar araç zinciri imajlarında derlenir:",
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        'Her hedef `<platform>-<arch>-<runtime>-<buildType>` adlı bir klasör alır:',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        'Bir uygulamanın derlemesi kütüphanelerinizi `dist/prebuilt/CMakeLists.txt` ile bulur; paket adınızdan sonra gelen bir içe aktarma yolu da hedefin `include/` klasöründe çözümlenir. Bir iOS derlemesi ayrıca paket kökünde `<libName>.xcframework` yazar ve paketin bir `.podspec` dosyası yoksa yanına onu da yazar.',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the `.npmignore` of crossbind's libraries does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        "`dist/` klasörünü, xcframework'ü ve podspec'i yayınlayın; crossbind'ın kütüphanelerinin `.npmignore` dosyasının yaptığı gibi `.crossbind/` klasörünü dışarıda tutun. Derlemeyi çalıştıran bir `prepublishOnly` betiği, `npm publish` komutunun eski kütüphaneleri göndermesini önler.",
    'One package, or a family':
        'Tek paket ya da bir aile',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. crossbind splits each of its libraries into a family instead: a meta package, `@crossbind/extension-zlib`, with the shared recipe and config and the `crossbind.extension.js` apps list, whose `library.platforms` names one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        '[lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) örneğinde olduğu gibi tek bir paket her platformu taşıyabilir, ama o zaman her uygulama hepsini indirir. crossbind bunun yerine her kütüphanesini bir aileye böler: ortak tarifi ve yapılandırmayı ve uygulamaların listelediği `crossbind.extension.js` dosyasını taşıyan bir meta paket, `@crossbind/extension-zlib`; bu dosyanın `library.platforms` alanı her platform için bir paket belirtir (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`); her biri meta pakete bağımlıdır ve kendi `crossbind build -p <platform>` komutuyla derlenir.',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/extension-zlib/zlib.h` resolves to the variant the target links. The config of zlib's wasm variant comes down to:":
        "`general.alias`, varyantları bir uygulama için tek bir kütüphane yapar: her varyant orada meta paketi belirtir; böylece `@crossbind/extension-zlib/zlib.h`, hedefin bağladığı varyanta çözümlenir. zlib'in wasm varyantının yapılandırması özünde şudur:",
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/extension-zlib/build.mjs';`, re-exporting the recipe.":
        "zlib ortak kısmı meta paketin `mergeConfig.mjs` dosyasında bir kez yazar ve her varyantın yapılandırması onu çağırır; her varyantın `crossbind.build.js` dosyası da tarifi yeniden dışa aktaran tek bir satırdır: `export { default } from '@crossbind/extension-zlib/build.mjs';`.",
    "The meta package's `crossbind.extension.js` brings cpp with what SWIG needs to read zlib's headers: the public ones an app binds whole, and for a library whose headers are not self-contained the headers each needs first. They reach zlib's own headers alone ([C and C++ headers](/guide/configuration/#cpp)).":
        "Meta paketin `crossbind.extension.js` dosyası, SWIG'in zlib'in başlık dosyalarını okumak için gerek duyduğu şeylerle birlikte cpp'yi getirir: bir uygulamanın bütünüyle JavaScript'e açtığı dışa açık başlık dosyalarını ve başlık dosyaları kendi başına yeterli olmayan bir kütüphane için her birinin önce gerek duyduğu başlık dosyalarını. Bunlar yalnızca zlib'in kendi başlık dosyalarına uygulanır ([C ve C++ başlık dosyaları](/guide/configuration/#cpp)).",
    'Wrapping an upstream project':
        'Bir upstream projeyi sarmalamak',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        "Bakımını yapmadığınız bir kütüphaneyi paketlemek için yapılandırmanın yanına bir `crossbind.build.js` koyun. Ardından `crossbind build`, `package.json` içindeki `nativeVersion` sürümünün tarball'ını indirir, SHA-256'sını denetler, yamalarınızı uygular ve onu her hedef için upstream'in kendi derleme sistemiyle derler. zlib'in tarifi, kısaltılmış olarak:",
    'Name the upstream tarball and pin it; a different download refuses to build.':
        "Upstream tarball'ını belirtin ve sabitleyin; farklı bir indirme derlenmez.",
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'` (varsayılan) ya da autotools için `'configure'`; `configureProgram` ve `makePhases` bu iki adımı ayarlar.",
    '`-D` flags or configure arguments, per target.':
        'Her hedef için `-D` bayrakları ya da configure argümanları.',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        'Upstream derlemesi için bir liste ya da hedefin bir fonksiyonu olarak `CFLAGS`, `LDFLAGS` ve benzerleri.',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        "Sabitlenen sürümde olmayan upstream düzeltmeleri, upstream'in yayınladığı diff'ler olarak; artık uygulanamayan bir tanesi derlemeyi durdurur.",
    "Patch the extracted source once, or each target's copy.":
        'Açılan kaynağı bir kez ya da her hedefin kopyasını yamalayın.',
    "Add a file to the source before the build, or ship one in each target's folder.":
        'Derlemeden önce kaynağa bir dosya ekleyin ya da her hedefin klasöründe bir dosya gönderin.',
    'Commands to run first, such as `autoreconf -fi`.':
        'Önce çalışacak komutlar; örneğin `autoreconf -fi`.',
    'Link libraries the dependencies do not bring.':
        'Bağımlılıkların getirmediği kütüphaneleri bağlayın.',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        "Upstream'in içine derlediği üçüncü taraf kodu, her platform için; böylece lisansı listelenir ve gönderilir.",
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "Derleme, native bağımlılıklarınızın include ve kütüphane klasörlerini zaten `CFLAGS` ve `LDFLAGS` içine koyar; GDAL'ın `-DZLIB_INCLUDE_DIR` bayrağı gibi bayraklar için `depPaths.<libName>.header` ve `.lib` onları her hedef için verir. Bir tarif Android'de statik bir kütüphane derliyorsa, zlib'in yaptığı gibi bunu yapılandırmada `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]` ile belirtin; böylece uygulamalar bir `.so` aramak yerine arşivi bağlar. Tüm argümanlar: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).",
    'Native dependencies':
        'Native bağımlılıklar',
    'A package that links another names it once, in the `dependencies` of its `package.json`, with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). That installs it with your package, builds it before yours in a workspace, and is what crossbind links and puts on the include path: a dependency with a `crossbind.config.js` is a library it links. Its config names none.':
        "Başka bir paketi bağlayan bir paket onu bir kez, `package.json` dosyasının `dependencies` alanında, kendine uyan varyantla belirtir (bir `-wasm` paketi `-wasm` paketlerine bağımlıdır). Bu, onu paketinizle birlikte kurar, bir workspace'te sizinkinden önce derler ve crossbind'ın bağladığı ve include yoluna koyduğu şey de odur: `crossbind.config.js` dosyası olan bir bağımlılık, bağlanan bir kütüphanedir. Yapılandırmanız hiçbirini belirtmez.",
    'Rust crates':
        "Rust crate'leri",
    "A Rust crate ships as one package for every platform. List `rust({ crate: '.' })` in its config's `extensions`, with the folder holding `Cargo.toml`, and `rust()` in its `crossbind.extension.js`'s `extensions`, so the apps that link it bind Rust. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "Bir Rust crate'i her platform için tek bir paket olarak gönderilir. Yapılandırmasının `extensions` alanında `Cargo.toml` dosyasını tutan klasörle birlikte `rust({ crate: '.' })`, `crossbind.extension.js` dosyasının `extensions` alanında da `rust()` listeleyin; böylece onu bağlayan uygulamalar Rust'ı JavaScript'e açar. Crate sade Rust olarak kalır: crossbind binding'leri onun `src/lib.rs` dosyasındaki public öğelerden üretir.",
    "`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; `-p wasi` stops, as Rust has no WASI target yet. `crossbind add @crossbind/extension-rust` installs Rust's extension. `vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.":
        "`crossbind build -p <platform>`, crate'i her hedef için derler ve statik kütüphaneyi, her hazır paketteki gibi `dist/prebuilt/<target>/lib/` içine koyar; Rust'ın henüz bir WASI hedefi olmadığı için `-p wasi` durur. `crossbind add @crossbind/extension-rust` Rust uzantısını kurar. `vectors`, `i32`, `f64` ya da `bool` türünden bağımsız `Vec<T>` sınıfları bildirir.",
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "Uygulamalar paketi `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'` örneğindeki gibi adıyla içe aktarır; tipler [Rust](/guide/rust/#mapping) sayfasındaki gibi eşlenir. Hedefi için hazır derleme bulamayan ya da başka bir embind-rs ile derlenmiş birini bulan bir uygulama, onu her Rust derlemesinin ihtiyaç duyduğu araç zinciriyle önce kendisi derler ([Rust](/guide/rust/#setup)).",
    'Licenses':
        'Lisanslar',
    "An app that ships your package takes on its license and those of everything linked in, so make that checkable, as crossbind's libraries do:":
        'Paketinizi gönderen bir uygulama onun lisansını ve içine bağlanan her şeyin lisansını üstlenir; bu yüzden crossbind\'ın kütüphanelerinin yaptığı gibi bunu denetlenebilir kılın:',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        'Upstream kaynağını tarifte `sha256` ile sabitleyin. Bir uyuşmazlık derlemeyi reddeder; sabitleme olmadan indirme denetlenmez.',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        'Upstream lisans metnini, ikili dosya taşıyan her pakette `LICENSE` olarak gönderin ve npm `license` alanını, sarmaladığınız kütüphanenin lisansına bir SPDX ifadesi olarak ayarlayın.',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        'Bir ailede upstream lisansını meta paketin `package.json` dosyasında `crossbind.upstream.license` altında bir kez kaydedin: `declared`, bir `OR` ifadesinden seçiminiz için `selected`, `files` ve `copyright`. `crossbind licenses` onu oradan okur; bir aile dışındaki paketi ise `license` alanından ve `LICENSE` dosyasından listeler.',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        "Upstream'in içine derlediği üçüncü taraf kodunu tarifte `bundled` altında bildirin. Derleme onun lisans metinlerini `dist/licenses/<name>/` içine kopyalar; `crossbind licenses --platform <platform>` de onu listeler.",
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        'Yayınlamadan önce her platform paketinde `crossbind licenses --check` çalıştırın. Uygulamalar da sonra `--notices` ve `--sbom` ile bağladıkları her şey için bildirimler ve bir SBOM yazar ([CLI](/guide/cli/#licenses)).',
};
