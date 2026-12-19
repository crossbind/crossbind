// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Turkish, keyed by its English.
export default {
    'Publishing packages': 'Paket yayınlamak',
    'A library package exports its descriptor from the package root.':
        'Bir kütüphane paketi, tanımlayıcısını paketin kökünden dışa aktarır.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Bir kütüphane paketi, tanımlayıcısını paketin kökünden dışa aktarır. Bir proje onu derleme için kurar ve uzantıyı yapılandırmasında listeler.',
    'Choose the package layout': 'Paket düzenini seçin',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Hazır bir kütüphane için `npm create crossbind@beta -- my-lib Library Prebuilt` ile başlayın. Kaynak ve desteklenen mimarilerin arşivleri tek pakete sığıyorsa tek bir paket kullanın. Büyük arşivler için tanımlayıcıyı bir temel pakete koyun ve [platform paketlerini](/reference/extension-api/libraries/#libraries) `library.packages` içinde listeleyin.',
    'Write the descriptor': 'Tanımlayıcıyı yazın',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Tanımlayıcının içe aktardığı paketleri bağımlılık olarak bildirin. `type` değerini `module` yapın, `./index.js` dosyasını dışa aktarın ve `crossbind-extension` anahtar kelimesini ekleyin. Başlık dosyalarını ve arşivleri yayınlanan dosyalara ekleyin. Derleme araçlarını geliştirme bağımlılığı olarak kurun.',
    'Build and try it': 'Derleyin ve deneyin',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Bir tarball oluşturmak için `npm pack` kullanın. Kütüphaneyi kullanan temiz bir projede `crossbind add ./paper-1.0.0.tgz` çalıştırın ve fonksiyonlarından birini çağırın. Yayınlamayı düşündüğünüz her mimariyi deneyin.',
    'Platform packages': 'Platform paketleri',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        "Temel paket, her platformun arşivlerinin nerede bulunduğunu crossbind'a söyler. Her platform paketini paketlemeden önce derleyin. iOS derlemesi, istenen SDK'nın arşivlerini React Native modülü üzerinden bağlar.",
    'Building upstream sources': 'Upstream kaynaklarını derlemek',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        'Bir [tarif](/reference/config/crossbind-build/) bir kaynak arşivini indirebilir, doğrulayabilir ve yamalayabilir. Upstream sürümünü `nativeVersion` ile, indirmeyi de `sha256` ile sabitleyin.',
    'Native dependencies': 'Native bağımlılıklar',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Uzantı bağımlılıklarını ve onların npm paketlerini birlikte bildirin. Çözümlenen bağımlılık grafiği, derleme sırasını ve kütüphaneyi kullanan bir projenin hangi arşivleri bağlayacağını belirler.',
    Licenses: 'Lisanslar',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Upstream lisansını gönderin, kaynak revizyonunu belirtin ve pakete eklenen kodun bildirimlerini ekleyin. Yayınlamadan önce, kütüphaneyi kullanan bir projenin derlemesinde [lisansları denetleyin](/reference/cli/licenses/).',
    'Rust crates': "Rust crate'leri",
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Bir Rust crate'i gönderen paket, tanımlayıcısında `rust({ crate: '.' })` listeler. Kullanan projeler binding'leri üretebilsin diye crate'in kaynaklarını ve Cargo.toml dosyasını pakete ekleyin.",
};
