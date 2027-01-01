// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Turkish, keyed by its English.
export default {
    'Libraries and package sources': 'Kütüphaneler ve paket kaynakları',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Bir kütüphane uzantısı native arşivi, onunla birlikte kullanılan dosyaları ve arşivin nasıl derleneceğini tanımlar.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Bir kütüphane uzantısı native arşivi, onunla birlikte kullanılan dosyaları ve arşivin nasıl derleneceğini tanımlar. Bir proje kütüphaneyi `extensions` içinde bir kez listeler.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Platform adlarını, arşivlerini sağlayan paketlerle eşleyin. Tek bir paket kendi platformlarının tümüne hizmet edebilir.',
    'Use `false` to compile from source in the consuming project.':
        'Kütüphaneyi kullanan projede kaynaktan derlemek için `false` kullanın.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Bir kaynak dizini ya da dizinlerden oluşan bir liste. `recipe` ile birlikte kullanılamaz.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Bir kaynak ağacını hazırlamak ve derlemek](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.': 'Kütüphanenin, paketine göreli çıktı klasörü.',
    'Library name or names in link order. A function can choose them per target.':
        'Bağlama sırasına göre kütüphane adı ya da adları. Bir fonksiyon onları hedefe göre seçebilir.',
    'Choose `static` or `shared` where supported.': 'Destekleniyorsa `static` ya da `shared` seçin.',
    'Require a threading mode, for example `mt`.': 'Bir iş parçacığı modunu şart koşun, örneğin `mt`.',
    'Compiler arguments required by consumers.': 'Kullanan projelerin ihtiyaç duyduğu derleyici argümanları.',
    'Linker arguments required by consumers.': 'Kullanan projelerin ihtiyaç duyduğu bağlayıcı argümanları.',
    'Default environment for consumers.': 'Kullanan projeler için varsayılan ortam değişkenleri.',
    'Data files from the library’s built files.': 'Kütüphanenin derlenmiş dosyalarından gelen veri dosyaları.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Kütüphanenin kendi ortam değişkeni adları ya da önekleri. Bir kütüphane `*` ile bütün değişkenleri isteyemez.',
    'Commands the recipe can build from the library’s source.':
        'Tarifin kütüphanenin kaynağından derleyebileceği komutlar.',
    'License information for code bundled with the library.': 'Kütüphaneyle birlikte gelen kodun lisans bilgisi.',
    'Dependency graph': 'Bağımlılık grafiği',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        "Diğer kütüphaneleri `extensions` içinde listeleyin ve paketlerini package.json'da bildirin. İsteğe bağlı bileşenler için `features` kullanın. Tarifin `deps` değeri, kullandığı bağımlılıkları içerir. Bir proje, kurulu bir kütüphaneyi düzenlemeden [alanlarını geçersiz kılabilir](/reference/config/overrides/).",
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Bir Rust kütüphanesi, tanımlayıcısının `extensions` alanında `rust({ crate: '.' })` bildirir. Böylece onu kullanan bir proje, kendi dilini ve derleme seçeneklerini korurken crate'in binding'lerini görür.",
    'Package sources': 'Paket kaynakları',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        "Bir bağlamadaki her kütüphane için tek bir kaynak seçin. Kural dolaylı bağımlılıkları da kapsar. Örneğin `gdal()`, crossbind'ın expat kütüphanesini getirir. Conan'ın `libkml` paketi de, `conan({ … })` içine `expat` yazmasanız bile expat getirir. zlib bunun istisnasıdır: Conan'ın paketleri [crossbind'ın zlib'ini kullanır](/reference/extension-options/conan/#options).",
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        "Crossbind önce bildirilen adları denetler. Paketleri çözümledikten sonra, kodunuzu derlemeden önce her hedef için paket ve kütüphane adlarını denetler. Örneğin `tiff()` ve Conan'ın `libtiff` paketi `tiff` sağlar. Hata iki kaynağı da adlandırır. crossbind'ın kütüphanesini koruyun ya da bir bağımlılığı paylaşması gereken kütüphaneleri aynı paket yöneticisinden alın. Sıralarını değiştirmek bir sürüm seçmez.",
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Bir paket kaynağı, adı verilen paketleri başka bir paket yöneticisinden çözümler. Örneğin [Conan](/reference/extension-options/conan/) C ve C++ kütüphaneleri sağlar. Kaynağı, ihtiyaç duyulan yerde `extensions` içinde listeleyin. Paket adları tarifin `deps` değerinde de görünür.',
};
