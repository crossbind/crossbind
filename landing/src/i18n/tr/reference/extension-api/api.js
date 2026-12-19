// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Turkish, keyed by its English.
export default {
    'Outputs and build services': 'Çıktılar ve derleme servisleri',
    'An output declares how to make its files and what kind of file each one is.':
        'Bir çıktı, dosyalarının nasıl üretileceğini ve her birinin ne tür bir dosya olduğunu bildirir.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        "Bir çıktı, dosyalarının nasıl üretileceğini ve her birinin ne tür bir dosya olduğunu bildirir. Bir uzantı, callback'lerine verilen servisleri kullanır.",
    'Output callbacks': "Çıktı callback'leri",
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        '`outputs` nesnesinin anahtarları `-o` ile seçilen adlardır. Bir web sayfasına ihtiyaç duyan çıktı `page: true` belirler. Çekirdek, `assemble` çağrısından önce seçilen araçtan sayfayı ister. Bir geliştirme oturumu sayfayı ayrıca sunar.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        "`build` ve `assemble`, üretilen dosyaları yayın adlarıyla eşleyen bir nesne döndürür. Yalın bir ad, dosyaları tek tek çıktı dizinine kopyalar. Bunu, Xcode'un ya da Gradle'ın dosya eklediği düzenlenebilir bir proje için kullanın. Bu mod sembolik bağlantıları yayınlayamaz.",
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        '`{ name, form, arch }` gibi bir nesne öğeyi bir bütün olarak yayınlar ve sembolik bağlantıları korur. Var olan bir dizindeki ilgisiz bir dosya, dizinin değiştirilmesini engeller. Bunu bir macOS uygulaması gibi kendi kendine yeten bir bundle için seçin.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        'Çıktının `product` değeri, uygulama kimliği gibi özellikleri tanımlar. [Yayıncı](/reference/extension-api/publishers/) ortak özellikleri bir kez, platforma özgü değerleri de her dosyada alır.',
    Diagnostics: 'Tanılama',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Projeyi denetlemek için `crossbind doctor` kullanın. Özel bir komut, bildirdiği argümanları ve seçenekleri alır. Programlar için verilen `run` servisini, makine ayarları için `settings` kullanın. Ortak derleme yardımcıları [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) içinde bulunur.',
};
