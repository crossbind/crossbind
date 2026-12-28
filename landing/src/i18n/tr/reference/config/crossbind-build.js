// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Turkish, keyed by its English.
export default {
    'Library recipes': 'Kütüphane tarifleri',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Bir kütüphanenin nasıl derleneceğini uzantı tanımlayıcısındaki library.recipe altında tarif edin.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Bir kütüphanenin nasıl derleneceğini uzantı tanımlayıcısındaki `library.recipe` altında tarif edin. Yolları paketin kökünden başlar.',
    'A local CMake library': 'Yerel bir CMake kütüphanesi',
    'Source trees': 'Kaynak ağaçları',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        "Yerel bir dizin ya da bir indirme URL'si. Bir fonksiyon, bir sürüm ya da platform için kaynağı seçebilir.",
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'İndirme için zorunludur. Kaynak sürümünü sabitleyin ve sürümü güncellerken özeti doğrulayın.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        "Yerel bir kopya `.git`, `node_modules`, `.crossbind`, bir package.json'ın yanındaki `dist`, derleme, önbellek ve çıktı klasörlerini, kütüphanenin kendi `outDir` klasörünü ve paketin içindeki ayrı projeleri atlar. İç içe bir projenin kendi package.json'ı ve crossbind yapılandırması vardır. Bu, paket kaynağın bir alt klasörü olduğunda da geçerlidir.",
    'Prepare a copy': 'Bir kopya hazırlayın',
    'Patch files applied to the prepared source.': 'Hazırlanan kaynağa uygulanan yama dosyaları.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Her biri `files`, `find` ve string bir `replace` içeren metin değişiklikleri.',
    'Map files from the package to paths inside the prepared source.':
        'Paketteki dosyaları hazırlanan kaynağın içindeki yollarla eşleyin.',
    'Map files to destinations in the package.': 'Dosyaları paketteki hedef konumlarıyla eşleyin.',
    'Build the archive': 'Arşivi derleyin',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Derleme sisteminin argümanları. Bir fonksiyon platformu ve `deps` içindeki yolları inceleyebilir.',
    'Environment for the build tools.': 'Derleme araçlarının ortam değişkenleri.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        '`crossbind/kit` içindeki `cmake`, `configure` ya da `make` fonksiyonunu kullanın veya kendi derleme fonksiyonunuzu verin.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Kit ayrıca `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` ve `iconPng` sağlar.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Sayfa çıktıları için `crossbind/kit` paketinden `localPage` fonksiyonunu içe aktarın. `name` ve `files` değerlerini belirtin. Bir `source` dizini verin veya sayfayı projenin derlemesine izin verin. Paketleme için hazırlanan kopyayı düzenlemek üzere `prepare(directory, context)` kullanın.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` bir dosya yolu ya da `Buffer` alır ve ELF64 çalıştırılabilir dosyasını denetler. `abi`, `libraries` ve `allowStatic` isteğe bağlıdır.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` yinelenen yolları ve sembolik bağlantıları reddeder. `copyPage(page, directory, files)` listedeki dosyaları denetler ve yeni ya da boş bir dizine kopyalar. `await embedWasm(file, bytes)` tek bir `/* crossbind.wasm */` işaretinin yerine doğrulanmış Wasm baytlarını ondalık sayı listesi olarak yazar.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Projeye özgü yapılandırma bayrakları için `args` kullanın. Bağımlılık yollarını, paket kaynaklarının sağladığı paketler de dahil, `deps` üzerinden çözümleyin.',
    Reuse: 'Yeniden kullanım',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Birkaç hedef hazırlanmış tek bir ağacı paylaşabilir. Kaynaktaki ya da düzenlemelerdeki değişiklikler yeni bir ağaç oluşturur. Eski ağacı hiçbir hedef kullanmadığında derleme onu atabilir.',
    'Consumer builds': 'Kullanan projelerin derlemeleri',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        'Yeni bir sürüm yayınlamadan önce bir yamayı denemek için [bir tarifi geçersiz kılın](/reference/config/overrides/#dependencies).',
    Source: 'Kaynak',
};
