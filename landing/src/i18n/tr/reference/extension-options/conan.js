// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Turkish, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'conan() seçenekleri, bir tarifin ulaşabildikleri, conan.lock, türler, lisanslar ve sınırlar.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        "`conan()` bir projeye ConanCenter'ın C ve C++ paketlerini verir. Bu sayfa neye ihtiyaç duyduğunu, bir tarifin nelere ulaşabildiğini, kilit dosyasını, JavaScript'e açtığı türleri, bildirdiği lisansları ve sınırlarını listeler.",
    Options: 'Seçenekler',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })`, `conan:` içe aktarmalarının paketlerini, her birini Conan paket adıyla alır:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Bir değer bir sürüm, bir Conan sürüm aralığı ya da `{ version, options, cmake }` olur. `options`, tarifin tanımladığı seçenekleri taşır. `cmake` ise tarifte seçeneği olmayan şeyler için CMake değişkenlerini taşır; örneğin `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        "Proje crossbind'ın zlib kütüphanesini bağlıyorsa, `gdal()` ve `tiff()` ile olduğu gibi, zlib isteyen paketler onunla ve onun sürümüyle derlenir.",
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        "Projenin kullandığı bir kütüphane ya da uzantı kendi paketlerini aynı şekilde bildirebilir; örneğin gdal'ın `jpeg2000` özelliği openjpeg'i bildirir. Her paket bir kez kurulur: projenin kendi bildirimi önceliklidir, yoksa seçeneklerinin uyuştuğu en yüksek sürüm seçilir ve bir satır bunu söyler; farklı seçenekler, proje paketi bildirene kadar derlemeyi durdurur.",
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        "Tarifte bulunmayan bir seçenek, `conan install` sonrasında derlemeyi durdurur. Tarifin bir hedef için çıkardığı varsayılan bir seçenek, örneğin zlib'in Windows'ta çıkardığı `fPIC`, orada atlanır.",
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>`, alt dizinler dahil, paketin include dizini altındaki bir başlık dosyasını adlandırır: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        '`conan({ … })` çağrısının bildirmediği bir paketi içe aktarmak derlemeyi başarısız kılar. Başka bir paketin gerektirdiği bir paket, örneğin libpng altındaki zlib, her durumda derlenir ve bağlanır; bildirildiğinde de içe aktarılabilir.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        "conan'ı listelemeyen bir projedeki bir `conan:` içe aktarması, `crossbind add @crossbind/extension-conan` komutunu adlandırarak derlemeyi durdurur.",
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` ayarlayabileceğiniz bir seçenek değildir: her paket modüle statik olarak bağlanır.',
    Requirement: 'Gereksinim',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        "Varsayılan Docker çalıştırıcısıyla web, Android, Linux eklentisi ve Windows eklentisi derlemeleri hiçbir kurulum gerektirmez: araç zinciri imajları Conan'ı taşır (1.0.11 imaj ailesinden itibaren 2.33). iOS ve macOS paketleri her çalıştırıcıda Mac'inizde Xcode ile derlenir, bu yüzden `PATH` üzerinde Conan 2.19 ya da sonrası ve CMake gerektirir (`brew install conan` ya da `pipx install conan`); Xcode'unuzdan eski bir Conan sürümü de onun clang'ını kullanır. `crossbind doctor`, `PATH` üzerindeki `conan` için bunun geçerli olup olmadığını söyler. Bir paketin ilk derlemesi, ConanCenter ve tarifinin indirdiği kaynaklar için ağ gerektirir.",
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        "`RUNNER=local` altında web derlemeleri `PATH` üzerinde Conan 2.19 ya da sonrası, Emscripten ve CMake gerektirir. Android, Linux ve Windows paketleri orada reddedilir: imajların NDK'sını, sysroot'larını ve llvm-mingw'yi gerektirirler.",
    'What a recipe can reach': 'Bir tarif nelere ulaşabilir',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        "Bir tarif Python'dur ve paketin kendi derleme sistemini çalıştırır. crossbind bunu diğer her şeyden uzak tutar:",
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        "Her `conan install` kendine ait bir çalışma dizini ve bir Conan home'u alır; ikisi de bittiğinde silinir. Bir tarifin oraya yazdığı eklentiler, hook'lar, remote'lar ya da ayarlar bir sonraki kuruluma hiçbir zaman ulaşmaz ve hiçbir remote oturumu aktarılmaz: paketler Conan'ın varsayılan remote'u olan ConanCenter'dan gelir.",
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Varsayılan `RUNNER=docker` ile container projenizi değil, paket deposunu ve o çalışma dizinini görür. Geri bildirdikleri, herhangi bir şey kopyalanmadan önce denetlenir: adlar ve kütüphane adları düz adlar olmalıdır; bağlantılar izlendiğinde her yol depoda paketin kendi klasörünün içinde kalmalıdır.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Bir tarifin onu kullanan kod için bildirdiği bir define, derlemenize tek bir argüman olarak ve yalnızca düz bir değerle düz bir ad olarak (harfler, rakamlar ve `_`; değerde ayrıca `. + - / , :`) ulaşır; diğerleri bir bildirimle dışarıda bırakılır.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        "Deponun kendisi paylaşılır ve yazılabilir: bir proje için derlenen bir tarif, başka bir projenin daha sonra oradan aldığını değiştirebilir; tıpkı bir crate'in derleme betiğinin cargo'nun registry önbelleğini değiştirebilmesi gibi. Her paketi yeniden derlemek için `~/.crossbind/cache/conan/store` klasörünü silin.",
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        "`CROSSBIND_RUNNER=docker-exec` ile conan, çalıştırıcının workspace için başlattığı uzun ömürlü container'da çalışır.",
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        '`RUNNER=remote` ile conan, paketin imajının çalıştırıcısında çalışır: çalışma dizini taşınır, kaynaklar ve derleme klasörleri çalıştırıcıda kalır, derlenen paketler de yerel depoya geri gelir ([Uzak derlemeler](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        '`RUNNER=local` ile ve çalıştırıcı ne olursa olsun iOS ve macOS için tarifler, diğer her ana makine derlemesi gibi makinenizde sizin izinlerinizle çalışır.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'İlk kurulum `crossbind.config.js` dosyasının yanına `conan.lock` yazar. Bu dosya her paketin sürümünü ve tarif revizyonunu sabitler: onu commit edin. Sonraki kurulumlar onu izler ve henüz listelemediği gereksinimleri ekler; her sürümü yeniden çözmek için onu silin.',
    Types: 'Türler',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Her `conan:` içe aktarmasının türleri, `@crossbind/typescript-config` yapılandırmasının dahil ettiği `.crossbind/conan/types/` altındaki bir ortam modülüyle (`declare module 'conan:zlib/zlib.h'`) verilir (bkz. [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        "Bildirimler, uygulama içe aktarmadan önce bile, başlık dosyasının JavaScript'e açılabilen her fonksiyonunu listeler; yalnızca içe aktarılanlar içe derlenir. Bir paketin `ignoredDeclarations` değeri yine uygulanır.",
    Licenses: 'Lisanslar',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        "`crossbind licenses` derlemenin her Conan paketini tarifinin bildirdiği lisansla (bir tarifin listesi `AND` ile birleştirilmiş olarak hepsi), tarifin indirdiği kaynak URL'si ve SHA-256 değeriyle ve paketin birlikte getirdiği lisans metinleriyle listeler. SBOM onu `pkg:conan/<package>@<version>` olarak adlandırır. Son derlemenin kurduklarını okur, bu yüzden yeni bir checkout'ta önce derleyin; o zamana kadar paketleri dışarıda bırakmak yerine bir hatayla durur.",
    Limits: 'Sınırlar',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        "WASI derlemesi yok: Conan'ın hiç WASI hedefi yoktur, bu yüzden conan listelendiği sürece `-p wasi` durur.",
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        "Emscripten, NDK, iOS, macOS, bir Linux sysroot'u ya da llvm-mingw için derlenmeyen bir tarif, derlemeyi Conan'ın kendi hatasıyla başarısız kılar. Tarifin seçenekleri çoğu zaman başarısız olan kısmı kapatabilir.",
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        "Web ve React Native derlemeleri yalnızca bir paketin kendi arşivlerini bağlar: tarifinin istediği sistem kütüphaneleri ve Apple framework'leri eklenmez, bu yüzden orada birine ihtiyaç duyan bir paket derlemeyi sembollerinde durdurur.",
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        "Bir başlık dosyası, hazır bir kütüphanenin başlık dosyaları ne kadar açılıyorsa o kadar JavaScript'e açılır ([C++ türleri](/reference/bindings/cpp/)): C API'leri açılır, `gzprintf` gibi değişken sayıda argüman alan fonksiyonlar da adlarıyla içe aktarıldıklarında; şablonlar açılmaz.",
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        "Paketler yalnızca ConanCenter'dan gelir; başka bir remote ya da birine oturum açmak desteklenmez.",
};
