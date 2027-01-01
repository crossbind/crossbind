// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Turkish, keyed by its English.
export default {
    'Extension descriptors': 'Uzantı tanımlayıcıları',
    'Import the package root in the build config and call its default export.':
        'Paketin kökünü derleme yapılandırmasında içe aktarın ve varsayılan dışa aktarımını çağırın.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Paketin kökünü derleme yapılandırmasında içe aktarın ve varsayılan dışa aktarımını çağırın. Dönen tanımlayıcı, bu uzantının neler sağladığını ve hangi uzantılara ihtiyaç duyduğunu belirtir.',
    'A native app part': 'Native bir uygulama parçası',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Tanılamada, `without` içinde ve uzantı komutlarında kullanılan, değişmeyen uzantı adı.',
    'Absolute package folder for the extension’s files.': 'Uzantının dosyalarını içeren paketin mutlak klasörü.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Bu uzantının getirdiği diğer uzantılar. İçe aktardığı paketleri bağımlılık olarak bildirin.',
    'Platforms where the extension works.': 'Uzantının çalıştığı platformlar.',
    'Options received from the project.': 'Projeden alınan seçenekler.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Başka bir uzantının açtığı bir kanala katkılar. Bir uygulama `app:part` kanalını açar.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        "`contract`, uzantının bu API'nin hangi sürümü için yazıldığını belirtir. Bu crossbind `13` ile `15` arasındaki sürümleri kabul eder. Uzantının kullandığı her şeyi içeren en eski sürümü yazın; böylece uzantı olabildiğince çok crossbind sürümüyle derlenir.",
    'The oldest version this crossbind takes.':
        "Bu crossbind'ın kabul ettiği en eski sürüm.",
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        '[Native koda](/reference/extension-api/native/) `usePage()` ve `nativePart()` fonksiyonlarını, [Android parçasına](/reference/extension-api/mobile/) `assets`, `hybridManifests` ve `window.hybrid` alanlarını, [bir parçaya](/reference/extension-api/descriptor/#parts) `inStore` alanını ve [bir komuta](/reference/extension-api/publishers/#commands) `output()` fonksiyonunu ekler.',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        '[Android parçasına](/reference/extension-api/mobile/) `tv` alanını ve `BackHolder` Java sınıfını, [bir çıktıya](/reference/extension-api/api/#the-api) `optIn: false` seçeneğini ekler. [Paket kaynağının](/reference/extension-api/libraries/#package-sources) `install` adımı, projenin bağladığı kütüphaneleri `libraries` olarak alır.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        "Başka bir sürümde derleme durur ve neyi güncellemeniz gerektiğini söyler: uzantıyı ya da crossbind'ı. Geriye uyumsuz bir değişiklikten önceki sürümlerle de çalışan bir uzantı, sürümleri `contract: [12, 13]` gibi listeler. Daha yeni bir fonksiyonu yalnızca host'ta varsa kullanmak için C++'ta `#if CROSSBIND_EXTENSION_CONTRACT >= 15`, Java'da `Extension.CONTRACT` ile kontrol edin. Hangi değişikliklerin sürümü yükselttiğini [Sözleşme](/guide/using-extensions/#contract) bölümü anlatır.",
    'Parts and roles': 'Parçalar ve roller',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        "`roles` değerini parçanın üstlendiği rollere ayarlayın. Bir parça `tray` rolünü yalnızca macOS'ta üstleniyorsa diğer platformlar host'un tepsi simgesini korur. `app:part.options` değerini bir JSON değerine ayarlayın ya da `{ platform, app, project }` alan bir fonksiyondan böyle bir değer döndürün. Native giriş noktası onu `registry.options()` üzerinden okur. Uygulamayı güncelleyen bir parça `update` sağlar. `crossbind licenses` onu da kapsayabilsin diye üçüncü taraf kodu `bundled` içinde listeleyin.",
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Uygulamalarını kendisi güncelleyen bir mağazaya giden derleme, parçasında `update` olan bir uzantıyı dışarıda bırakır. Onun yerine orada başka bir parça bulunsun diye o parçayı `update` alanının yanında `inStore` olarak verin.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Ortak dosyaları `sources` altına, platforma özgü dosyaları da `macos`, `linux`, `windows`, `ios` ya da `android` altına koyun. Bir platform gerektiğinde `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` ve `maven` ekleyebilir. Bkz. [mobil parçalar](/reference/extension-api/mobile/), [native kod](/reference/extension-api/native/) ve [sayfa istekleri](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "macOS ve iOS'ta `localizedPlist`, `plist` içindeki bir metnin uygulamanın öbür dillerindeki karşılıklarını verir: `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Derleme, bunlardan `app({ languages })` içinde listelenen dillerinkini yazar.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        '`app:part` içinde belirli bir sürüme sabitlenen Swift ürünleri için `ios.swiftPackages`, uygulama hedefinde derlenen Swift dosyaları için `ios.xcodeSources` ve Android kaynaklarındaki herkese açık tanımlayıcılar için `android.strings` kullanın.',
    'Other contributions': 'Diğer katkılar',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Arşivler, tarifler ve paket kaynakları](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        "[Kaynak dosyaları ve binding'ler](/reference/extension-api/languages/).",
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Bir sayfayı derlemek ve sunmak](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Bir platformun makinelerini ve araç zincirini tanımlamak.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Her adım için tek bir komutu string dizisi olarak döndürün. Adım `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (yalnızca adlar), `hasNetwork` ve `isHeavy` sağlar. Paket kaynakları için `step.sourceRoot`, depoyu ve çalışma dizinini kapsayan, değişmeyen bir `{ host, container }` bağlama noktası verir. Kalıcı bir çalıştırıcı, ayrı bağlama noktalarının yerine onu kullanabilir. Araçların nasıl bağlanacağına ve ağır işlerin sırayla çalışıp çalışmayacağına çalıştırıcı karar verir. Uygulama uzantısı, yerel Docker imajı derlemeleri için `runner.usesDocker = true` ister. Çalıştırıcı kendi `settings` değerini okuyabilir. Bunlar adım serileştirilirken dışarıda bırakılır. Dosya aktaran bir çalıştırıcı `runner.transfersFiles = true` belirler; böylece paket kaynakları geri gönderilecek depo klasörlerini bildirmek zorunda kalır. `step.cache` değerini (yerel dizin ve sccache değişken adları) işleyen bir çalıştırıcı `runner.supportsSccache = true` belirler. İsteğe bağlı bir `runner.describe(settings, { exec, hasImage })`, `crossbind doctor` için satırlar döndürür.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Seçilen hedefler için dosya derlemek](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Bir dağıtım dosyası üretmek](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Dosyaları ya da bir projeyi göndermek](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        'Uzantının adı altında [komutlar eklemek](/reference/extension-api/publishers/#commands).',
    'Declare settings the extension reads on this machine.': 'Uzantının bu makinede okuduğu ayarları bildirmek.',
    'Describe keys the project can manage with `crossbind key`.':
        'Projenin `crossbind key` ile yönetebileceği anahtarları tanımlamak.',
};
