// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Turkish, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        "ConanCenter'daki bir C ya da C++ kütüphanesini conan: şemasıyla içe aktarın; crossbind onu kaynaktan derler.",
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        "Bir ConanCenter paketini `crossbind.config.js` içinde `conan({ … })` çağrısında bildirin ve başlık dosyalarını (header) `conan:` önekiyle içe aktarın. crossbind paketi kaynaktan derler, statik olarak bağlar ve başlık dosyasını hazır bir kütüphaneninki gibi JavaScript'e açar.",
    'What you need': 'Gerekenler',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        "Varsayılan Docker çalıştırıcısıyla (runner) web, Android, Linux ve Windows derlemeleri için hiçbir şey kurmanız gerekmez: imajlar Conan'ı taşır. iOS ve macOS paketleri, çalıştırıcı hangisi olursa olsun Mac'inizde Xcode ile derlenir; bu yüzden `PATH` üzerinde Conan 2.19 ya da sonrası ve CMake gerekir. Bir paketin ilk derlemesi ağ bağlantısı ister.",
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        '`RUNNER=local` altında web derlemeleri `PATH` üzerinde Conan 2.19 ya da sonrası, Emscripten ve CMake gerektirir; Android, Linux ve Windows paketleri orada derlenemez.',
    'Declare the package': 'Paketi bildirin',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        "`crossbind add @crossbind/extension-conan` conan'ı kurar ve listeler; onun çağrısı `conan:` ile içe aktarılanları tutar. Anahtar Conan paketinin adıdır; değer bir sürüm, bir Conan sürüm aralığı ya da tarifin seçeneklerini string, sayı veya boolean olarak veren `{ version, options }` nesnesidir.",
    '`shared` cannot be set: every package links statically.':
        '`shared` belirlenemez: her paket statik olarak bağlanır.',
    'Import a header': 'Bir başlık dosyasını içe aktarın',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        "`conan:<package>/<header>`, paketin include klasöründeki bir başlık dosyasını alt klasörleri dahil adlandırır: `conan:libxml2/libxml/parser.h`. `conan({ … })` içinde bildirilmemiş bir paketi içe aktarmak derlemeyi başarısız kılar. Başka bir paketin gerektirdiği bir paket (libpng'nin altındaki zlib) her durumda derlenir ve bağlanır; onu da içe aktarmak için bildirin. Projenizin listelediği bir kütüphane de conan'a paket bildirebilir: her paket bir kez derlenir; projeniz bildiriyorsa onun bildirdiği gibi, bildirmiyorsa seçeneklerin uyuştuğu en yüksek sürümde.",
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        "Başlık dosyası, herhangi bir [kütüphanenin başlık dosyası](/guide/cpp/#imports) gibi JavaScript'e açılır. Paketleyici olmadan Node.js, `conan:` içe aktarmalarını `crossbind build -o node` komutunun yazdığı hook'lar üzerinden çözer ([Node.js](/guide/node/)).",
    'Through your own header': 'Kendi başlık dosyanız üzerinden',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        "Her paketin başlık dosyaları native include yolunuzdadır; böylece kendi başlık dosyanız onları kullanabilir. Şablonlar (template) ve yalnızca başlık dosyalarından oluşan kütüphaneler gibi doğrudan JavaScript'e açılamayan şeylere ulaşmanın yolu da budur:",
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        "Bir paketin içinde fırlatılan bir istisna, örneğin libfmt'nin `fmt::format_error` istisnası, sizin `catch` bloğunuza ulaşır. Kaynaklarınız, bir tarifin kullanıcıları için bildirdiği define'larla derlenir; örneğin Windows'ta libcurl'ün `CURL_STATICLIB` define'ı.",
    'React Native and Node.js': 'React Native ve Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 31: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        "Aynı içe aktarmalar Android ve iOS'ta bir React Native uygulamasında da çalışır. Android paketleri API düzeyi 31 için derlenir: `minSdkVersion` değeri daha düşük bir uygulamada, daha yeni bir libc fonksiyonunu çağıran bir paket bağlanamaz. iOS paketleri iOS 15.1 için, cihaz ve simülatör olarak derlenir ve `react-native-crossbind` pod'u bu paketlerin arşivlerini bağlar. Metro, Android'in başlık dosyalarını arm64-v8a için okur, bu yüzden bu paketler yalnızca x86_64 derleyen bir uygulama için bile derlenir. Native derleme, Metro köprüleri paketlemeden önce paketleri kurar; o ilk derlemeden önce başlatılmış bir Metro sunucusu, paketler hazırlandığında onları alır.",
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        "macOS, Linux ya da Windows için bir [Node.js eklentisi](/guide/node/#addon), kendi hedefinin paketlerini tariflerinin istediği sistem kütüphaneleriyle birlikte bağlar. Bunların sembolleri eklentinin içinde kalır; böylece Node.js'in dışa aktardığı zlib ve OpenSSL ile asla çakışmazlar.",
    'What a build does': 'Bir derleme ne yapar',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        "Paketler bir derleme başlarken kurulur: Vite'ın ve Rollup'ın `buildStart` adımı, Webpack'in ve Rspack'in `beforeRun` ve `watchRun` adımları, `crossbind build` ve bir React Native uygulamasının Gradle ya da Xcode derlemesi, ihtiyaç duydukları her release hedefi için `conan install` komutunu, crossbind'ın kendi araç zincirinden yazdığı bir profille çalıştırır:",
    Target: 'Hedef',
    Built: 'Derlendiği yer',
    With: 'Neyle derlenir',
    wasm: 'wasm',
    'in the web image': 'web imajında',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        'imajın `emcc` derleyicisi, `-fwasm-exceptions -msimd128`, `mt` için `-pthread`, wasm64 için `-sMEMORY64=1`',
    Android: 'Android',
    'in the android image': 'android imajında',
    "its NDK through the NDK's own CMake toolchain, API level 31 and `c++_static`":
        "NDK'nın kendi CMake araç zinciri üzerinden imajın NDK'sı, API düzeyi 31 ve `c++_static`",
    iOS: 'iOS',
    'on your Mac': "Mac'inizde",
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        '`/Applications/Xcode.app` içindeki clang ve arşiv araçları, arm64, iOS 15.1 ve `libc++`',
    'Linux addons': 'Linux eklentileri',
    'in the linux image': 'linux imajında',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        "glibc 2.28 ya da musl sysroot'una karşı clang; `libc++`, `-fPIC` ve `-pthread` ile",
    'macOS addons': 'macOS eklentileri',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        '`xcode-select` ile seçili clang; macOS 11.0 için, `libc++` ve `-pthread` ile',
    'Windows addons': 'Windows eklentileri',
    'in the windows image': 'windows imajında',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'llvm-mingw clang; `libc++` ve `-pthread` ile',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        "Her biri crossbind'ın kendi kütüphanelerinin arşivleriyle uyumludur ve her paket statik olarak bağlanır. Mac'te Conan, Xcode'un `ar`, `nm`, `ranlib` ve `strip` araçlarını `PATH` içindekilerden, örneğin arşivlerini Apple'ın bağlayıcısının okuyamadığı Homebrew binutils araçlarından önce bulur; CMake ve pkg-config de Homebrew ile MacPorts'un kurduklarını dışarıda bırakır.",
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        "ConanCenter bu araç zincirleri için ikili dosya yayınlamaz; bu yüzden bir paketin ilk derlemesi onu kaynaktan derler ve Apple silicon'da emülasyonla çalışan android imajında bu daha yavaştır. crossbind her paketi, hazır bir kütüphanenin düzeni olan `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/` klasörüne kopyalar ve onu da öyle bağlar. Derlenen paketler, her projenin paylaştığı `~/.crossbind/cache/conan/store` içinde kalır (iOS, macOS ve `RUNNER=local` için `~/.crossbind/cache/conan-local/store`). Bir hedef yalnızca conan'a bildirilen paketler, araç zinciri ya da `conan.lock` değiştiğinde yeniden kurulur. Bir debug derlemesi release arşivlerini bağlar. Bir paketin başlıkları joltphysics'inkiler gibi `NDEBUG`'a göre değişiyorsa bu derleme sizin kodunuzu da `NDEBUG` ile derler ve bunu bildirir. O zaman `assert()` kapalıdır: ona ihtiyaç duyan dosyada, paketin başlıklarından sonra `#undef NDEBUG` ve `#include <cassert>` yazın.",
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        "Her kurulum Conan'ın bütün günlüğünü `.crossbind/conan/logs/<target>.log` dosyasına yazar; başarısız olan bir kurulum ayrıca günlüğün sonunu ekrana basar.",
    'What a recipe can reach': 'Bir tarif nelere ulaşabilir',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Bir tarif, paketin kendi derleme sistemini çalıştıran Python kodudur; bu yüzden crossbind onu çalıştırıcının izin verdiği ölçüde sınırlar:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        "Her `conan install`, bitince silinen kendine ait bir çalışma klasörü ve Conan ana dizini alır: bir tarifin yazdığı eklentiler, hook'lar, uzak depolar ya da ayarlar asla bir sonraki kuruluma ulaşmaz.",
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'Varsayılan Docker çalıştırıcısında container projenizi değil, paket deposunu ve o çalışma klasörünü görür; geri bildirdiği her yol, bir şey kopyalanmadan önce denetlenir. Bir [uzak çalıştırıcı](/guide/remote-builds/) yalnızca derlenmiş paketleri geri gönderir.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Depo paylaşılır ve yazılabilir; bu yüzden bir proje için derlenen bir tarif, başka bir projenin daha sonra oradan aldığını değiştirebilir. Her paketi yeniden derlemek için `~/.crossbind/cache/conan/store` klasörünü silin.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        '`RUNNER=local` altında ve hangi çalıştırıcıda olursa olsun iOS ile macOS için tarifler makinenizde sizin izinlerinizle çalışır.',
    'The lockfile': 'Kilit dosyası',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        "İlk kurulum `crossbind.config.js` dosyasının yanına `conan.lock` yazar. Bu dosya her paketin sürümünü ve tarif revizyonunu sabitler: onu commit'leyin. Sonraki kurulumlar ona uyar; her sürümü yeniden çözmek için silin.",
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        "Her `conan:` içe aktarması `.crossbind/conan/types/` içindeki bir bildirimle tiplenir; bu klasörü `@crossbind/typescript-config` dahil eder. Kendi `include` listesi olan bir tsconfig'in listesinde `.crossbind/conan/types/**/*.d.ts` bulunmalıdır. Tipler başlık dosyasının her fonksiyonunu listeler, ama yalnızca içe aktardıklarınız derlemeye girer.",
    Licenses: 'Lisanslar',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        "`crossbind licenses`, derlemedeki her Conan paketini lisansı, kaynağı ve lisans metinleriyle listeler. Son derlemenin kurduğunu okur; bu yüzden yeni bir checkout'ta önce derleyin ([CLI](/reference/cli/licenses/)).",
    Limits: 'Sınırlar',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        "WASI yok: Conan'ın WASI hedefi yok; bu yüzden conan listelendiği sürece `crossbind build -p wasi` durur.",
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        "Emscripten, NDK, iOS, macOS, bir Linux sysroot'u ya da llvm-mingw için derlenmeyen bir tarif Conan'ın kendi hatasıyla başarısız olur; çoğu zaman tarifin seçenekleriyle sorunlu kısım kapatılabilir.",
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        "Web ve React Native derlemeleri yalnızca paketin kendi arşivlerini bağlar: tarifinin istediği sistem kütüphaneleri ve Apple framework'leri eklenmez.",
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        "Bir başlık dosyası, hazır bir kütüphaneninki kadar JavaScript'e açılır: C API'leri açılır, değişken sayıda argüman alan fonksiyonlar adıyla içe aktarıldığında açılır, şablonlar açılmaz.",
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        "Paketler yalnızca ConanCenter'dan gelir; başka bir uzak depo ya da bir depoya oturum açma desteklenmez.",
};
