// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Turkish, keyed by its English.
export default {
    'Targets and build state': 'Hedefler ve derleme durumu',
    'A platform defines the machines available to a build.':
        'Bir platform, bir derlemenin kullanabileceği makineleri tanımlar.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Bir platform, bir derlemenin kullanabileceği makineleri tanımlar. Bir çıktı, bu makinelerden hangilerini kullanabileceğini belirtir. Crossbind bir aracı çağırmadan önce bunların uyumlu birleşimlerini seçer.',
    'One target': 'Tek bir hedef',
    'The public platform name, such as `macos`.': 'Platformun kullanıcıya açık adı, örneğin `macos`.',
    'The architecture or device choice for the platform.': 'Platform için mimari ya da cihaz seçimi.',
    '`st` or `mt`.': '`st` ya da `mt`.',
    '`release` by default, or `debug`.': 'Varsayılan olarak `release` ya da `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'Seçilen çıktı. Derleyici bir arşivi birden çok çıktıda paylaşabildiği için `compileFlags` bir çıktı olmadan değerlendirilir.',
    'Machine information provided by the platform.': 'Platformun sağladığı makine bilgisi.',
    'Choosing targets': 'Hedefleri seçmek',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Bir proje birkaç çıktı ve platform seçebilir. Bu makinenin platformunu seçmek için `crossbind build -p host` kullanın. Tek bir mimariyi `-a` ile isteyin.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Tarayıcı, edge ve Node çıktıları `wasm` kullanır. Varsayılanı wasm32 ve tek iş parçacıklıdır. Çok iş parçacıklı bir tarayıcı derlemesi cross-origin isolation (kaynaklar arası yalıtım) gerektirir.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Çıktı ve çalışma ortamı destekliyorsa `-a wasm64` seçeneğini açıkça verin.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        '`wasi` üzerinde bir komut için `wasi-cli`, bir HTTP bileşeni için `wasi-http` seçin.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Makineler `arm64`, `x64` ve 32 bit `arm` makinesidir; bir TV yalnızca sonuncusunu çalıştırıyor olabilir. Bir kütüphanenin kendi paketi üçünü de derler. Bir uygulama `arm` için TV paketinde derleme yapar; siz adını vermedikçe başka hiçbir çıktı bunu yapmaz. React Native, native modülünü Gradle üzerinden ister.',
    'Extension context': 'Uzantı bağlamı',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        "Uzantınızın callback'ine gelen argümanları okuyun. crossbind'ın hangi callback'leri çağıracağını [tanımlayıcı](/reference/extension-api/descriptor/) belirler.",
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[Proje ayarları](/reference/config/crossbind-config/) seçilen hedefe uygulanır. Uzantılar kendi seçeneklerini alır.',
    Reuse: 'Yeniden kullanım',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        "Projenin `.crossbind` klasörü ara dosyaları tutar. JavaScript'e açılan başlık dosyalarının yeni listeleri ayrı köprü dizinleri oluşturabilir. Değişmeyen bir başlık dosyası listesi aynı dizini yeniden kullanır.",
    'Machine settings': 'Makine ayarları',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[Makine ayarları](/reference/cli/config/) onları bildiren uzantılara aittir.',
    'Target-specific settings': 'Hedefe özgü ayarlar',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Bayraklar, ortam değişkenleri ve veri için [hedefe göre değer döndüren fonksiyonlar](/reference/config/crossbind-config/#target-specs) kullanın.',
    'Build tools': 'Derleme araçları',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Tarif yardımcıları için [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) kullanın.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.':
        "SDK'ları ayırt etmek için `device` ya da `simulator` kullanın.",
};
