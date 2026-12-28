# Platform işleri ve kabul testleri

[Yürütme planı ve ajan sırası](platform-expansion.md) · [33 teslim kaleminin doğrulama tablosu](platform-expansion.md#hedeflerin-doğrulama-durumu) · [8 ortak iş](#ortak-işler)

Sekiz geliştirme turunda on ikişer ajan paralel çalıştı. Dokuzuncu turda bağımsız inceleme ve regresyon testleri yapıldı. Onuncu turda çevrimdışı oyun ve paket kontrolleri genişletildi, watchOS arşivi düzeltildi. On birinci turda üç uzantı bağımsız paketler olarak sınandı. On ikinci turda dört yeni paketle beş çıktı aynı projede üretildi. On üçüncü turda Lambda, Vercel, Raspberry Pi ve FreeBSD paketleri bağımsız bir projeye kuruldu. On dördüncü turda iki Android ve üç Apple paketi aynı projede sınandı. On beşinci turda dört oyun motoru ile Steam Deck için paketler eklendi. On altıncı turda Adobe UXP ve HarmonyOS paketleri eklendi. On yedinci turda 33 kalem birleştirme öncesinde incelendi. Her iş için en üstteki kayıt güncel durumu gösterir. [Görev ve dosya dağılımı](platform-expansion.md#yürütme-düzeni) aynı worktree içinde uygulanır. Sekiz ortak işe ve 33 teslim kaleminin tümüne başlandı. Önkoşul sütunu önceki işin kullanılacak çıktısını belirtir. Bir örneğin veya ortak modülün hazır olması yeterlidir. Aynı işin donanım testi ya da mağaza hesabı beklenmez. Çizgi işin bağımsız başlayabildiğini gösterir. Hedefte gerçek çalıştırma bekleyen kayıtlar açık tutulur.

## On yedinci tur

[12 paralel inceleme](platform-expansion.md#on-yedinci-turda-görev-devri) 33 teslim kalemini kapsadı. [PR #882](https://github.com/crossbind/crossbind/pull/882) dalı ana dalın `d3cf500d0` sürümüyle birleştirildi. Godot’un üç dosyasında çakışma vardı. Ana dalın `buildProfile` seçeneği, PR’ın mimari ve dışa aktarma ayarlarıyla birlikte çalışıyor. Ana dala yazılmadı.

### Paketleri uygulamaya ekleme

Android TV ve Wear OS, CLI paketleri keşfederken proje ayarları henüz yoksa hata veriyordu. Doğrudan bağımlılık olan paketlerde `crossbind build --help` bile duruyor, geliştirme bağımlılıklarında `crossbind add` çalışmıyordu. [Android paketleri](../../extensions/app/src/devices/index.js) artık ayarlar verilmeden de tanınabiliyor. Eksik veya geçersiz uygulama ayarları derlemeden önce reddediliyor.

82 yerel paket arşiviyle 147 çalışma alanı bağımlılığı ve 34 dış bağımlılık sürümü kontrol edildi. Üçüncü taraf bağımlılıkları yerel depodan bağlandı. 23 yeni paket ayrı ayrı ve birlikte CLI’ye eklendi. Tekrarlanan ekleme ikinci bir kayıt oluşturmadı. Node 24.20.0 ve 26.15.1 birleşik yapılandırmayı yükledi.

### Doğrulanan düzeltmeler

| Kalem | Sorun ve doğrulama |
|---|---|
| R01, R02 | [Rust bildirimleri](../../extensions/rust/src/rustBridgeGen.js) ayrılmış ve yinelenen parametre adları için benzersiz adlar veriyor. JSON koleksiyonlarındaki geniş tamsayılar `number`, doğrudan `u64` dönüşü `bigint` oldu. TypeScript 6 ve 7, Deno tür denetimi ve macOS ARM64’te Node, Bun, Deno çağrıları geçti. |
| R03–R06 | [Vercel](../../extensions/node-addon/functions/files.js) özel yönlendirme içeren `config.json` dosyasını üzerine yazmadan reddetti. [QuickJS](../../extensions/quickjs/index.js) proje kökündeki başlığın tırnakla eklediği yerel başlık değişince 7 yerine 8 döndürdü. Fastly C++ ve Rust Wasm çıktıları çevrimdışı paketlendi. Lambda ve Vercel’in mevcut işlevleri iki Linux mimarisinde işlev başına 16 eşzamanlı isteği karşıladı. |
| P01–P03, D01, D02 | [Firefox dönüşümü](../../extensions/web-extension/src/extension.mjs) modül türünü korudu. Hazırlama kancasının liste dışı dosyası reddedildi. İki önceki ZIP korundu. Safari için dört imzasız uygulama derlendi. [webOS](../../extensions/tv/src/webos.js) paketleyicisinin sessizce atladığı `package-properties/app.js` yolu artık açık hata veriyor. |
| P04–P06 | [VS Code](../../extensions/vscode/index.js) platform adı içeren `.debug.node` dosyalarını da denetledi. Yanlış platform adı taşıyan kitaplık reddedildi. Figma ve Obsidian aynı projede boyutu ve tarihi değişmeyen Wasm güncellemesini aldı. |
| P07, D06 | [UXP](../../extensions/uxp/src/native.js) ve [HarmonyOS](../../extensions/harmonyos/src/build.js) derleyici ortamı değiştiğinde yeniden derlendi. İki Node modülünde sonuç 41, 42 ve 43 oldu. OpenHarmony’de beş ek başlık izleniyor. ARM64 kitaplıkları, ArkTS ve imzasız test HAP’ı yeniden doğrulandı. |
| D03–D05, D07, D08 | [SwiftUI projesi](../../core/mobile/swiftui/app.js) iç içe başlıklar için C++ ile aynı arama dizinlerini kullandı. tvOS’un cihaz ve simülatör uygulamaları ile arşivleri üretildi. [Android CLI örneği](../../e2e/platform-android/cli.mjs) iki paketi de doğrudan bağımlılık olarak ekleyerek APK ve AAB üretti. |
| D09–D11, G06 | [Steam Deck](../../extensions/steam-deck/index.js) kaynak dizinine dönen çıktı bağlantısını reddetti. [Steam önizlemesi](../../e2e/platform-steam/official.mjs) artık alt dizindeki aynı adlı dosyayı kökteki başlatıcı olarak kabul etmiyor. Taşınan oyun, mevcut Pi ve FreeBSD çıktıları incelendi. Steamworks oturumu kullanılmadı. |
| G01W, G01L, G01A, G01I | [Godot](../../extensions/godot/src/native.js) profil kaldırılınca CMake’in hatırladığı profili temizledi. Aynı dizinde profille 85, kaldırılınca 2.109 dosya seçildi. Elle verilen profil de çalıştı. macOS ARM64 eklentisi derlendi. Android ve iOS’ta zorunlu dışa aktarma ayarlarıyla çelişen katkılar reddedildi. Mevcut ARM64 ve x64 kitaplıklarıyla APK ve AAB oluşturuldu. |
| G02–G05 | [Defold](../../extensions/defold/index.js) C++ ve Rust dosya adlarındaki geçici derleme yollarını kaldırdı. İki dizinde üretilen arşivler eşleşti. Başsız Defold, Unity Mono, Cocos JSB ve Win64 ZIP denetimleri geçti. Windows’ta yeniden çalıştırma yapılmadı. |

### Ortak kontroller ve sınırlar

[Dört iş akışının filtrelerinde](../../scripts/ci/test/platform-tests.test.mjs) 26 dosya ve iki olay türü için 116 eşleşme denetlendi. İlk durumda eksik olan 62 eşleşme tamamlandı. Kontroller yerelde yapıldı. Uzak CI izlenmedi.

[71 dosyalık platform matrisinde](../../scripts/ci/platform-tests.mjs) macOS’ta 317 testin 316’sı geçti. Linux glibc gerektiren test dahil beş ZIP testi ağsız ARM64 ve x64 Linux konuklarında geçti. Linux örneklerinin derlemeleri ve seçili Node geliştirme ve üretim testleri geçti. Grafik arayüz testlerinin tamamı çalıştırılmadı.

Çekirdekte 4.278 test geçti, 2 test atlandı. Kapsam eşikleri, 58 iş akışı betiği testi, 265 sürüm testi, 22 site üretimi testi ve 4.703 site testi geçti. 16 dilde 1.056 kod bloğu eşleşti. 4.925 sayfada bağlantılar, yönlendirmeler ve dil eşleşmeleri doğrulandı. `pnpm run check` geçti. Ajan testlerinde 6 mevcut TODO var. Dağıtım çıktısı bulunmayan 12 pakette K4 içerik kuralı değerlendirilemedi.

[Hedef tablosundaki](platform-expansion.md#hedeflerin-doğrulama-durumu) cihaz, lisanslı editör, imzalama ve canlı hizmet kontrolleri açık. Bu turda cihaz veya mağaza hesabı kullanılmadı. npm’e, mağazalara ve Steam’e gönderim yapılmadı.

### On yedinci turu tekrarlama

- `pnpm install --frozen-lockfile --ignore-scripts` ile kur. `pnpm --filter crossbind test:coverage`, `pnpm run check:ci` ve `pnpm run check:release` çalıştır.
- `pnpm --filter crossbind exec vitest run test/godotOutput.test.js test/godotAndroidOutput.test.js test/godotIosOutput.test.js test/runtimeEntries.test.js` ile çekirdek regresyonlarını denetle.
- Apple Silicon’da `extensions/godot/test/desktop` dizininden `GODOT_ADDON_ONLY=1 CROSSBIND_RUNNER=local node ../../../../core/crossbind/src/cli.js build -o godot -p macos -a arm64 -b debug` çalıştır.
- [On dördüncü turdaki](#on-dördüncü-turu-tekrarlama) Android araçlarıyla `node e2e/platform-android/cli.mjs`, [on altıncı turdaki](#on-altıncı-turu-tekrarlama) OpenHarmony araçlarıyla `node e2e/platform-harmony/arkts.mjs` çalıştır.
- [Platform iş akışındaki](../../.github/workflows/test-platforms.yml) hazırlıkları ilgili işletim sisteminde tamamla. `node scripts/ci/platform-tests.mjs` komutuna ilgili grubun adını ver. Win64 dosya doğrulaması [Windows işinde](../../.github/workflows/test-platform-windows.yml) çalışır.

## On altıncı tur

[12 paralel görev](platform-expansion.md#on-altıncı-turda-görev-devri) P07 ve D06’yı kapsadı. İki paket de isteğe bağlı. [Yapılandırma örnekleri](../../landing/src/reference/pages/config/crossbind-config.js) ve katalog bağlantıları 16 dilde doğrulandı. Paketler yayımlanmadı.

32 yerel paket ve bağımlılıkların kilitli 71 sürümüyle üç çevrimdışı kurulum yapıldı. İki örnek ayrı ayrı, sonra aynı projede çalıştı. Aynı Mac’te bağımsız ve birleşik derlemelerin 15 dosyası bayt düzeyinde eşleşti. 1.409 dosya ve paket bilgisi kontrol edildi. UXP başlığı değişince yalnızca ilgili modülün sonucu 42’den 43’e, HarmonyOS C++ kaynağı değişince ilgili çağrının sonucu 42’den 63’e çıktı. ArkTS düzenlemesinde yalnızca ilgili kaynak dosyası yenilendi. Hatalı girdilerde son geçerli çıktılar korundu. Kaynaklar geri alındığında ilk sonuçlar yeniden elde edildi.

### P07 Adobe UXP

[UXP paketi](../../extensions/uxp/index.js) `uxp-node` ile C++ ve Rust kodunu tek Node modülüne derliyor. [Örnek](../../e2e/platform-uxp/run.mjs) macOS ARM64’te UTF-8, gömülü NUL, 4.096 bayt sınırı, 256 tekrar ve istisnadan sonra bellek iadesini doğruladı. Photoshop komutu taklit edildi.

`uxp` çıktısı için [Adobe Hybrid SDK](https://developer.adobe.com/uxp/guides/how-to/hybrid-plugins/) veya hazır `.uxpaddon` gerekiyor. Hazır kitaplık yolunda imzalı bir macOS ARM64 deneme kitaplığıyla manifest, dizin düzeni, mimari ve imzanın korunduğu sınandı. Yanlış mimari, Node’a bağlı kitaplık ve sembolik bağlantı reddedildi. Deneme kitaplığı Adobe kodu içermiyor. SDK ile derleme, Photoshop içinde çalıştırma, CCX ve dağıtım imzası bekliyor.

### D06 HarmonyOS NEXT

[HarmonyOS paketi](../../extensions/harmonyos/index.js) `harmonyos` ile SDK gerektirmeyen bir CMake projesi, ArkTS kaynakları ve iki modülün tür bildirimlerini üretti. [Örneğin](../../e2e/platform-harmony/run.mjs) `harmonyos-node` çıktısı macOS ve ağsız Linux ARM64’te Node-API 7 ile ayrı süreçlerde çalıştı.

`harmonyos-native` ile [OpenHarmony 5.0.0.71 API 12](https://github.com/openharmony/docs/blob/master/en/release-notes/OpenHarmony-v5.0.0-release.md) üzerinde Clang 15.0.4 ve Rust 1.99.1 kullanılarak ARM64 için `libcppprobe.so` ve `librustprobe.so` üretildi. Her iki kitaplıkta 12 Node-API çağrısının dış simgeleri ve diğer zorunlu simgeler SDK kitaplıklarında bulundu. Başka dizine taşınan projede CMake ile yeniden derlenen iki dosya CLI çıktılarıyla birebir eşleşti. Boyut ve zaman damgası aynı tutulan C++ değişikliği yalnızca C++ kitaplığını yeniledi. Geçersiz araç yolu ve derleme hatasında önceki kitaplıklar korundu.

[ArkTS ve paket testi](../../e2e/platform-harmony/arkts.mjs) SDK’nın tür denetiminden ve ArkTS kurallarından geçti. Yanlış türle yapılan çağrılar reddedildi. `es2abc` ile üretilen kodda iki yerel modül ve `runProbe` doğrulandı. SDK’nın [paketleme araçlarıyla](https://github.com/openharmony/docs/blob/master/en/application-dev/tools/packing-tool.md) imzasız HAP oluşturulup açıldı. İki kitaplık, `libc++_shared.so` ve `ets/modules.abc` bayt düzeyinde eşleşti. Modül bilgileri de doğrulandı. Bu test paketi başlatılabilir bir uygulama içermiyor. Huawei SDK ile derleme, imzalama ve HarmonyOS NEXT cihazında çalıştırma bekliyor.

### Ortak kontroller

26 hedef testi ve çekirdekte 4.241 test geçti. Çekirdekte 2 test atlandı. [71 dosyalık platform matrisinde](../../scripts/ci/platform-tests.mjs) macOS’ta 306 testin 305’i geçti. Linux glibc gerektiren tek test dahil beş ZIP testi ağsız ARM64 ve x64 Linux konuklarında geçti. Linux örnek derlemeleri ve seçili Node geliştirme ve üretim kontrolleri geçti. Grafik arayüz testlerinin tamamı çalıştırılmadı.

Yerelde 56 iş akışı, 265 sürüm, 22 site üretimi ve 4.703 site testi geçti. 4.925 sayfanın iç bağlantıları, dil eşleşmeleri ve yönlendirmeleri denetlendi. 104 JavaScript dosyasında ESLint ve depo genelinde `pnpm run check` geçti. Ajan testlerinde 82 test geçti, 6 mevcut TODO var. Dağıtım çıktısı bulunmayan 12 pakette K4 kuralı değerlendirilemedi. Uzak CI izlenmedi.

### On altıncı turu tekrarlama

- Apple Silicon üzerinde Node, Xcode komut satırı araçları ve Rust hazırken `pnpm install --frozen-lockfile` ve `node --test extensions/{uxp,harmonyos}/test/*.test.js e2e/platform-{uxp,harmony}/*.test.mjs` çalıştır.
- Node denemesi için `node e2e/platform-uxp/run.mjs` çalıştır. Adobe SDK hazırsa `UXP_HYBRID_SDK` ile açılmış SDK dizinini belirtip `--build` ekle.
- Yerel araçlar için `node e2e/platform-harmony/run.mjs --doctor`, ardından `node e2e/platform-harmony/run.mjs` çalıştır.
- ARM64 için `OHOS_NDK_HOME` ile SDK’nın `native` dizinini belirt. Derleyiciyle aynı sürümdeki `aarch64-unknown-linux-ohos` standart kitaplığı ayrıysa `OHOS_RUST_SYSROOT` ayarla. `node e2e/platform-harmony/run.mjs --doctor --ohos` ve `node e2e/platform-harmony/run.mjs --ohos` çalıştır.
- macOS’ta OpenHarmony 5.0.0.71 ve Java 17 için `OHOS_SDK_HOME` ile `ets` ve `toolchains` içeren dizinin mutlak yolunu belirt. `node e2e/platform-harmony/arkts.mjs` hedefi yeniden derleyip `e2e/platform-harmony/dist/probe-unsigned.hap` dosyasını üretir ve açarak denetler.

## On beşinci tur

[12 paralel görev](platform-expansion.md#on-beşinci-turda-görev-devri) G02–G05 ve D10’u kapsadı. Beş yeni paket isteğe bağlı. [Yapılandırma örnekleri](../../landing/src/reference/pages/config/crossbind-config.js) ile paket sayfaları 16 dilde birbirine bağlandı. npm’e veya mağazalara gönderim yapılmadı.

35 yerel paket ve kilit dosyasındaki 71 üçüncü taraf sürümüyle altı çevrimdışı kurulum denendi. Referanstaki beş yapılandırma ayrı projelerde değiştirilmeden çalıştı. Altıncı projede tek CLI komutu aynı 15 dosyayı üretti. Aynı Mac’teki ayrı ve birleşik derlemeler bayt düzeyinde eşleşti. Önceki denemelerde fark yaratan geçici derleme yolları, kullanıcı bilgileri ve zaman damgaları arşivlerden çıkarıldı. Farklı işletim sistemlerinin arşiv araçları arasında birebir eşleşme ölçülmedi.

Birleşik projede yalnızca TypeScript kaynağı değişince Cocos ZIP’i yenilendi. Kaynak geri alınınca 15 dosyanın özeti de ilk değerine döndü. Hatalı girdide önceki çıktılar korundu. Bağımsız kurulumlarda 2.802 dosya ve paket bilgisi denetlendi.

| İş | Denenen davranış | Kalan doğrulama |
|---|---|---|
| G02 | [Unity](../../extensions/unity/index.js) C# betiklerini C++, Rust veya hazır macOS kitaplığıyla UPM arşivine koyuyor. Taşınan pakette imza ve `@rpath` denetimleri, Unity 6000.3.11f1 Mono ve NUnit testleri geçti. Başlık değişince gerçek çağrının sonucu 42’den 56’ya çıktı. Derleyici hatasında son geçerli paket korundu. | Lisanslı Editor, bağımsız Player ve IL2CPP. |
| G03 | [Unreal Engine](../../extensions/unreal/index.js) proje kaynakları ve hazır Win64 DLL’lerinden ZIP üretiyor. Örnekte iki temiz derlemenin sekiz dosyalık ZIP’leri ve ayrı EXE’leri eşleşti. [Arşiv testi](../../e2e/platform-unreal/verify.mjs) her iki DLL’in adını ve üç C işlevini denetledi. Yanlış mimari ve yinelenen DLL reddedildi. | Bu turda Windows’ta çalıştırma yapılmadı. UnrealBuildTool ve AutomationTool bekliyor. |
| G04 | [Defold](../../extensions/defold/index.js) C++ ve Rust için iki ayrı `arm64-osx` arşivi oluşturdu. Defold 1.14.2 başsız motorunda Lua her iki üreticiyle de çalıştı. Yalnızca Rust seçildiğinde eski C++ dosyaları kaldırıldı. Bozuk Rust kaynağında önceki iki uzantı korundu. | Extender hizmeti. |
| G05 | [Cocos Creator](../../extensions/cocos/index.js) TypeScript, CMake ve yerel kaynakları ZIP’e koyuyor. [Kurucu](../../extensions/cocos/src/install.js) hedefleri ve SHA-256 özetlerini yazmadan önce denetliyor, yerel değişiklikleri koruyor. Taşınan 3.8.7 paketinde iki CMake geçişi, Node ve V8 ile JSB çağrıları ve bellek denetimleri geçti. | Creator içinde çalıştırma. CMake 4, SDK’nın `common.cmake` dosyasında CMP0111 için uyarı verdi. |
| D10 | [Steam Deck](../../extensions/steam-deck/index.js) hazır Linux x64 oyunundan veya doğrudan Godot çıktısından başlatıcı ve yerel SteamPipe önizlemesi üretti. [Salt okunur oyun](../../e2e/platform-steam/deck-session.sh) ağsız QEMU’da iki profille dört kez açıldı. Eksik PCK ile açılış başarısız oldu, dosya geri konunca kayıtlar korundu. İkinci bir Godot oyunu da çalıştı. | Fiziksel Steam Deck. G06 için gerçek SteamCMD oturumu, yükleme ve yayın denenmedi. |

Linux ARM64’te GNU tar ile Steam Deck, ZIP ile Unreal için 10 paket testi geçti. Steam Deck için aynı uzunluktaki dosya değişiklikleri, izinler ve DepotID arşivi yeniledi. Önizlemenin çalışması için Steamworks hesabı gerekmedi. İkinci oyunun bir QEMU denemesi açılışta başarısız oldu. Aynı arşiv ve aynı 45 saniyelik sınırla tekrarlandığında oyun 42 sonucunu verip kapandı. İlk hatanın nedeni kesinleşmedi.

Çekirdekte 4.241 test geçti, 2 test atlandı. [66 dosyalık platform matrisinde](../../scripts/ci/platform-tests.mjs) macOS’ta 286 testin 285’i geçti. Linux glibc gerektiren tek test dahil beş ZIP testi ağsız ARM64 ve x64 Linux konuklarında geçti. Linux örnek derlemeleri ve seçili Node geliştirme ve üretim kontrolleri geçti. Grafik arayüz testlerinin tamamı çalıştırılmadı.

Yerelde 56 iş akışı, 265 sürüm, 22 site üretimi ve 4.673 site testi geçti. 4.893 sayfanın iç bağlantıları, dil eşleşmeleri ve yönlendirmeleri doğrulandı. `pnpm run check` geçti. Ajan testlerinde 6 mevcut TODO var. Dağıtım çıktısı bulunmayan 12 pakette K4 kuralı değerlendirilemedi. Uzak CI izlenmedi.

### On beşinci turu tekrarlama

- Apple Silicon üzerinde bağımlılıkları `pnpm install --frozen-lockfile` ile kur. Xcode komut satırı araçları ve Rust hazırken `node --test extensions/{unity,unreal,defold,cocos,steam-deck}/test/package.test.js` çalıştır.
- Unity 6000.3 için `node e2e/platform-unity/player.mjs --mono` çalıştır. Gerekirse `CROSSBIND_UNITY_APP` ile kurulu uygulamanın yolunu ver.
- [Windows işindeki](../../.github/workflows/test-platform-windows.yml) sabit imajlarla `pnpm --dir e2e/platform-unreal exec crossbind build -p windows -o unreal` ve ardından `node scripts/ci/platform-tests.mjs win64` çalıştır.
- Defold için `pnpm --dir e2e/platform-defold/game exec crossbind build -o defold` ile uzantıları hazırla. `JAVA_HOME` JDK 25 veya üstünü gösterirken `node e2e/platform-defold/run.mjs` çalıştır.
- Cocos Creator 3.8.7 kaynakları ve uyumlu başlıklarla `node --expose-gc e2e/platform-cocos/run.mjs "$COCOS_ENGINE" "$V8_INCLUDE" "$BOOST_INCLUDE"` çalıştır.
- [Godot masaüstü örneğinin](../../extensions/godot/test/desktop) Linux x64 release çıktısından sonra `node e2e/platform-steam/run.mjs` çalıştır. Paketi Linux x64’te normal kullanıcıyla `sh e2e/platform-steam/deck-session.sh` üzerinden başlat.

## On dördüncü tur

[12 paralel görev](platform-expansion.md#on-dördüncü-turda-görev-devri) D03–D05, D07 ve D08’i kapsadı. Boş bir projeye 62 yerel paket arşivi ve kilit dosyasındaki 73 üçüncü taraf bağımlılığı çevrimdışı kuruldu. [Referanstaki beş yapılandırma ve ortak SwiftUI örneği](../../landing/src/reference/pages/config/crossbind-config.js) değiştirilmeden çalıştı. Birleşik projede tek CLI komutu iki APK, iki AAB, altı uygulama ve altı arşiv üretti. İkinci çalıştırmada 16 dosya ve dizinin içeriği aynı kaldı. Başlık dosyası eksikken önceki 16 çıktı da korundu. Derleme sonrasında yalnızca doğrulanan ürünlerin tutulmasıyla bu projedeki SwiftUI çalışma dizini 383 MiB’den 528 KiB’ye indi. Beş paket isteğe bağlı. npm’e veya mağazalara gönderim yapılmadı.

| İş | Denenen davranış | Kalan doğrulama |
|---|---|---|
| D03, D07 | [Ortak Android derlemesi](../../extensions/app/src/devices/build.js) uygulamanın kendi manifestini, Java sınıflarını, kaynaklarını ve JNI kodunu aldı. Her paketin iki ABI’si tek Gradle işiyle üretildi. Doğrudan Gradle ve CLI ile üretilen APK ve AAB’lerde 18 kitaplık ve varlık dosyası bayt düzeyinde eşleşti. Bozuk C++ başlığı önceki çıktıları değiştirmedi. Silinen kaynaklar yeniden derlemede çıktıdan kalktı. | Test anahtarı kullanıldı. Sürüm imzası ve mağaza doğrulaması bekliyor. Gradle 9.8.1, Gradle 10 ile uyumsuz özellikler için uyarı verdi. |
| D03 | [Android TV](../../extensions/android-tv/index.js) ARMv7 ve ARM64 çıktıları için Leanback, banner, JNI ve 16 KB hizalama denetlendi. API 36 ARM64 TV emülatöründe WebView 143 üzerinden C++ çağrısı 42 döndürdü. Yanlış tür ve uzunluk, yön tuşları, geri, duraklatma, devam ve yeniden açma iki ayrı süreçte sınandı. | Fiziksel TV ve kumanda bekliyor. |
| D07 | [Wear OS](../../extensions/wear-os/index.js) ARM64 ve x64 çıktıları için bağımsız çalışma bildirimi ve Hermes kitaplıkları kontrol edildi. Wear OS 4 API 33 ARM64 emülatöründe yuvarlak ekran, JNI, Hermes, sayaç, çalışan iş parçacığının yeniden başlatılması ve durumun korunması iki ayrı süreçte geçti. | Fiziksel saat ve x64 çalışma testi bekliyor. |
| D04, D05, D08 | [visionOS](../../extensions/visionos/index.js), [tvOS](../../extensions/tvos/index.js) ve [watchOS](../../extensions/watchos/index.js) aynı [SwiftUI çıktısını](../../core/mobile/swiftui/output.js) kullanıyor. Xcode 27.3 ile ARM64 cihaz ve simülatör dosyalarının platformları, minimum sürümleri ve C++ ile Rust çağrıları doğrulandı. Kaynak değişikliği yalnız seçilen simülatörü yeniledi. Başarısız derleme önceki çıktıları korudu. Örnek projede hedef başına 187–208 MiB ara dosya yerine yalnız 80–96 KiB uygulama ve arşiv kaldı. | Altı uygulama imzasız. Kurulu simülatör çalışma ortamları iOS ile sınırlı. Üç platformda çalıştırma, fiziksel cihaz ve imza bekliyor. |

Her iki Android APK’sı ayrıca API 35 ARM64 emülatöründe 16 KB bellek sayfalarıyla ikişer süreçte geçti. [Android testleri](../../e2e/platform-android/runtime/run.mjs) yalnız ayrılmış emülatörleri ve ilgili projenin test sertifikasını kabul ediyor. Apple örneklerinin ortak QuickJS ve WebKit kodu [iOS 18.5 simülatöründe](../../e2e/platform-apple/simulate.mjs) açılış, hatalı girdi ve yeniden başlatma kontrollerinden geçti.

Çekirdekte 4.241 test geçti ve 2 test atlandı. [61 dosyalık matriste](../../scripts/ci/platform-tests.mjs) 259 testin 258’i macOS’ta geçti. Linux glibc gerektiren test dahil beş ZIP testi ağsız ARM64 ve x64 Linux konuklarında geçti. Linux örnekleri, Node geliştirme ve üretim testleri ve seçili CLI örnekleri yerelde doğrulandı. Grafik arayüz testlerinin tamamı çalıştırılmadı.

Yerelde 55 iş akışı, 265 sürüm, 22 site üretimi ve 4.597 site testi geçti. İngilizce ve 15 çeviride 4.813 sayfanın bağlantıları doğrulandı. `pnpm run check` geçti. Ajan testlerinde 6 mevcut TODO var. Dağıtım çıktısı bulunmayan 12 pakette K4 kuralı değerlendirilemedi. Bu kayıt uzak CI sonucu içermez.

### On dördüncü turu tekrarlama

- `pnpm install --frozen-lockfile` sonrasında `node --test extensions/{android-tv,wear-os,watchos,tvos,visionos}/test/package.test.js extensions/app/test/devices.test.js core/mobile/test/*.test.js` çalıştır.
- Android SDK 36, Build Tools 37.0.0, NDK 30.0.16248370, JDK 17 ve Gradle 9.8.1 ile çevrimdışı Gradle bağımlılıklarını hazırla. `node e2e/platform-android/run.mjs tv --check` ve `node e2e/platform-android/run.mjs wear --check` sonrasında `node e2e/platform-android/cli.mjs` çalıştır.
- İlgili [test profili](../../e2e/platform-android/runtime/profile.mjs) açıkken `ANDROID_SERIAL` ile emülatörü seç. Önceki komutun yazdırdığı APK yolunu kullanarak `node e2e/platform-android/runtime/run.mjs tv "$TV_APK"` veya `node e2e/platform-android/runtime/run.mjs wear "$WEAR_APK"` çalıştır.
- macOS’ta Xcode, altı SDK, XcodeGen ve `rust-src` bileşeni olan Rust nightly hazırken `export CROSSBIND_APPLE_RUST_TOOLCHAIN=nightly` ayarla. [Kullanıcı projesi](../../e2e/platform-apple/counter/crossbind.config.mjs) için `node e2e/platform-apple/packages.mjs`, QuickJS ve WebKit örnekleri için `node e2e/platform-apple/cli.mjs`, ayrıca arm64_32 arşivi için `node e2e/platform-apple/probe.mjs` çalıştır. iOS 18.5 çalışma ortamıyla `node e2e/platform-apple/simulate.mjs iphonesimulator 18.5` ortak kodu sınar.

## On üçüncü tur

[12 paralel görev](platform-expansion.md#on-üçüncü-turda-görev-devri) R03, R04, D09 ve D11’i kapsadı. Boş bir projeye 62 yerel paket arşivi ve kilit dosyasındaki 73 üçüncü taraf bağımlılığı çevrimdışı kuruldu. [Referanstaki dört yapılandırma ve iki işleyici](../../landing/src/reference/pages/config/crossbind-config.js) değiştirilmeden çalıştı. İkinci bir projede [Node rehberindeki Rust örneği](../../landing/src/guide/pages/node.js) de değişiklik gerektirmedi. Derlenen Lambda ve Vercel işleyicileri iki mimaride de 16’şar eşzamanlı çağrıyı yanıtladı. Dört yeni paket isteğe bağlı. npm yayını veya canlı dağıtım yapılmadı.

| İş | Denenen davranış | Kalan doğrulama |
|---|---|---|
| R03, R04 | [Ortak paketleme kodu](../../extensions/node-addon/functions/index.js) C++ ve Rust kaynaklarından veya [hazır modülden](../../extensions/node-addon/functions/prebuilt.js) çalışıyor. `crossbind/native` kullanan hazır modül örneğinde yerel kaynak dosyası yoktu. Yanlış mimari, eksik yükleyici ve eksik bağımlılık reddedildi. Önceki geçerli çıktılar korundu. | Hazır modül Linux glibc için aynı proje adıyla üretilmiş yükleyici ve mimariye uygun ikili gerektiriyor. |
| R03 | [Lambda](../../extensions/lambda/index.js) her mimari için ayrı ZIP üretti. Node 24 emülatöründe ilk ve sonraki çağrı, geçersiz girdi ve toparlanma sınandı. Linux ARM64 ve x64’te her işleyici 16 eşzamanlı çağrıyı yanıtladı. | AWS’de gerçek işlev çağrısı bekliyor. |
| R04 | [Vercel](../../extensions/vercel/index.js) her mimari için ayrı Build Output v3 üretti. Yerel HTTP sunucusu aynı iki mimaride 16 eşzamanlı isteği yanıtladı. 400, 405 ve 500 yanıtlarından sonra geçerli çağrılar çalıştı. | Vercel üzerinde dağıtım ve çağrı bekliyor. |
| D09 | [Raspberry Pi](../../extensions/raspberry-pi/index.js) tam ekran uygulaması Debian 13 ARM64’te Weston ve labwc altında yedi kez açıldı. 1.0.0’dan 1.1.0’a geçerken eski dosyalar silindi. Kaldırma kullanıcının profilini korudu. İsteğe bağlı labwc dosyası DEB’in dışında kaldı. | Sanal ekranlarda GDK ve X11 uyarıları görüldü. Fiziksel Pi, ekran ve kullanıcı girdisi bekliyor. |
| D11 | [FreeBSD](../../extensions/freebsd/index.js) 14.4 amd64 için çapraz derlenen CLI ve Node-API modülü ağsız QEMU konuğunda çalıştı. Konukta yerel paket arşivi, `doctor`, sabit sürümlü SWIG ve Rust 1.99.1 ABI testi geçti. Clang 19.1.7 ile kaynak koddan derlenen CLI 42 döndürdü. `-O3` ile üretilen modül Node 26.15.1’de çalıştı. | FreeBSD amd64 ile sınırlı. Çapraz derleme için SDK ayrıca sağlanıyor. |

Çekirdekte 4.241 test geçti ve 2 test atlandı. [53 dosyalık matriste](../../scripts/ci/platform-tests.mjs) 234 testin 233’ü macOS’ta geçti. Linux glibc gerektiren test dahil beş ZIP testi ağsız Linux ARM64 ve x64 konuklarında geçti. Docker ile Linux örnekleri, Node geliştirme ve üretim testleri ve seçili CLI örnekleri doğrulandı. Grafik arayüz testlerinin tamamı çalıştırılmadı.

Yerelde 55 iş akışı, 265 sürüm, 22 site üretimi ve 4.521 site testi geçti. İngilizce ve 15 çeviride toplam 4.733 sayfanın bağlantıları doğrulandı. `pnpm run check` geçti. Ajan testlerinde 6 mevcut TODO var. Dağıtım çıktısı bulunmayan 12 pakette K4 kuralı değerlendirilemedi. Bu kayıt uzak CI sonucu içermez.

### On üçüncü turu tekrarlama

- `pnpm install --frozen-lockfile` sonrasında `node --test extensions/{lambda,vercel,raspberry-pi,freebsd}/test/*.test.js e2e/platform-lambda/prebuilt.test.mjs` çalıştır.
- Linux araç zinciri ve [iki Node 24 imajı](../../e2e/platform-lambda/images.mjs) yerel Docker önbelleğindeyken `export CROSSBIND_RUNNER=docker` ayarla. Sırayla `node e2e/platform-lambda/verify-project.mjs`, `node e2e/platform-lambda/verify-packages.mjs --prebuilt`, `node e2e/platform-lambda/verify-packages.mjs` ve `node e2e/platform-lambda/verify-edits.mjs` çalıştır. İlk komut ikinci komutun kullanacağı iki yerel modülü üretir.
- Linux ARM64 ve Debian 13 grafik imajları hazırken `node e2e/platform-pi/run.mjs`, `node e2e/platform-pi/wayland.mjs` ve `node e2e/platform-pi/update.mjs` çalıştır. [labwc arşivini](../../e2e/platform-pi/labwc-runtime.mjs) hazırladıktan sonra `node e2e/platform-pi/update.mjs --labwc` ile iki sanal ekranı dene.
- Clang, LLD ve CMake hazırken `CROSSBIND_RUNNER=local node e2e/platform-freebsd/build.mjs --cross` çalıştır. [Konuk başlatıcısı](../../e2e/platform-freebsd/vm/run.mjs) için QEMU, xorriso ve timeout araçlarını PATH’e ekle, `FREEBSD_VM_OVMF` ile OVMF dosyasını göster. Önce `node e2e/platform-freebsd/vm/run.mjs --direct`, ardından `node e2e/platform-freebsd/vm/run.mjs --direct --native --pinned-bridge` çalıştır.

## On ikinci tur

[12 paralel görev](platform-expansion.md#on-ikinci-turda-görev-devri) P04–P06 ile D01 ve D02’yi kapsadı. Dört yeni paketi sınamak için 34 yerel paket arşivi ve kilit dosyasındaki 72 üçüncü taraf paketi çevrimdışı kuruldu. [Referanstaki dört yapılandırma](../../landing/src/reference/pages/config/crossbind-config.js) değiştirilmeden çalıştı. Beş çıktı ayrı bir projede tek komutla da üretildi. npm yayını, imzalama ve mağaza işlemi yapılmadı.

| İş | Denenen davranış | Kalan doğrulama |
|---|---|---|
| K0 | [Ortak sayfa araçları](../../core/crossbind/src/kit/page.js) yalnız seçilen dosyaları kopyalıyor. [Sayfa seçimi](../../core/crossbind/src/page/build.js) her çıktının kendi aracını buluyor. Açık bir `page` seçimi öncelikli. `crossbind doctor` dört bağımsız aracı buldu. Yalnız Obsidian yeniden derlendiğinde Figma çıktısı değişmedi. | Aynı klasörü isteyen iki eklentiye ayrı çıktı adı verilmeli. |
| P04 | [VS Code](../../extensions/vscode/index.js) yerel modül ve web için ayrı VSIX üretti. Linux ARM64’te VS Code 1.151.1’in Node ve web worker uzantı süreçlerinde komut ikişer kez çalıştı. macOS ARM64’te 1.121.0 CLI ile yalıtılmış kurulum, Electron’un Node kipinde çalıştırma ve kaldırma geçti. Aynı WASI SDK 35 ve `vsce` 4.1.1 ile web VSIX’leri bayt düzeyinde eşleşti. | Betikler ve yerel modül önceden derleniyor. macOS editör süreci, vscode.dev ve Marketplace denenmedi. |
| P05 | [Figma](../../extensions/figma/index.js) arayüzdeki tek işarete Wasm baytlarını yerleştirdi. Özel bir alt dizindeki HTML ve değişen Wasm ile sonuç 42’den −8’e geçti. C++ derleyicisi bulunamadığında önceki çıktı korundu. | Ana betik ve arayüz mesajları Node VM’de sınandı. Figma’ya kurulum bekliyor. |
| P06 | [Obsidian](../../extensions/obsidian/index.js) manifest kimliğine göre bir eklenti klasörü üretti. Hazır modül ve asenkron üretici denendi. Bozuk modül geçerli çıktıyı değiştirmedi. | Komutlar ve olaylar örnek kasada sınandı. Gerçek uygulama bekliyor. Kimlik değiştirilirse önceki klasör korunur. |
| D01, D02 | [TV paketi](../../extensions/tv/index.js) imzasız Tizen WGT ve webOS IPK üretti. İki arşivdeki sayfalarda C++ ve Rust bağlamaları 42 döndürdü. Boş Tizen uygulama son eki ve seçilmiş Wasm dosyasını dışlayan webOS ayarı reddedildi. | Sayfa arşivden çıkarılıp Node VM’de çalıştırıldı. Tizen imzası ve iki fiziksel TV bekliyor. |

Çekirdekte 4.240 test geçti ve 2 test atlandı. [48 dosyadan oluşan platform matrisinde](../../scripts/ci/platform-tests.mjs) 219 testin 218’i macOS’ta geçti. Linux glibc isteyen tek test, dört ZIP testiyle birlikte ağsız Linux ARM64 ve emüle x64 konuklarında da geçti. macOS üzerinde Docker ile `pnpm run ci:linux:build`, Node içe aktarma kancalarının geliştirme ve üretim testleri ve seçili CLI örnekleri geçti. Depodaki tüm grafik arayüz testleri çalıştırılmadı.

Yerelde 55 iş akışı testi, 265 sürüm testi ve 4.461 site testi geçti. İngilizce ve 15 çeviride toplam 4.669 sayfanın bağlantıları doğrulandı. `pnpm run check` geçti. Ajan testlerinde 6 mevcut TODO kaldı. Dağıtım çıktısı bulunmayan 12 paketin K4 kuralı değerlendirilemedi. Bu kayıt uzak CI sonucu içermez.

### On ikinci turu tekrarlama

- `pnpm install --frozen-lockfile` sonrasında [platform iş akışındaki](../../.github/workflows/test-platforms.yml) araçları hazırla. `pnpm --filter crossbind exec vitest run test/kitPage.test.js test/pageContract.test.js` ile ortak işlevleri ve araç seçimini denetle.
- Wasm derleyicisi hazırken `node --test e2e/platform-web/figma/figma.test.mjs e2e/platform-web/obsidian/obsidian.test.mjs` çalıştır. `node e2e/platform-web/bindings/run.mjs` sonrasında webOS TV profiliyle `TV_BINDINGS=1 node --test --test-concurrency=1 e2e/platform-web/tv/*.test.mjs` çalıştır.
- Ana makine için `e2e/backend-nodejs-native` derlendikten sonra `vsce` ve Wasm derleyicisi PATH üzerindeyken `node e2e/platform-vscode/package.mjs` ve `node --test e2e/platform-vscode/extension.test.mjs` çalıştır. Gerçek ortamlar için [macOS CLI](../../e2e/platform-vscode/verify-macos.mjs) ve [yalıtılmış Linux süreçleri](../../e2e/platform-vscode/verify-linux.mjs) ayrı doğrulanır.

## On birinci tur

[12 paralel görev](platform-expansion.md#on-birinci-turda-görev-devri) üç isteğe bağlı uzantıya, Bun ve Deno’ya, Rust bildirimlerine ve paketlerin bağımsız kullanımına ayrıldı. Daha önce örneklerin içinde yaşayan sağlayıcılar artık kendi npm paketlerinden yükleniyor. CLI bu paketleri varsayılan olarak kurmuyor. Yerel arşivler test edildi. npm yayını, dağıtım, imzalama veya mağaza işlemi yapılmadı.

| İş | Çıktı ve kanıt | Sınır |
|---|---|---|
| R06 | [`@crossbind/extension-quickjs`](../../extensions/quickjs/index.js) yalnız C++, yalnız Rust ve ikisinin birlikte kullanıldığı projeleri derledi. macOS ARM64 ve Linux ARM64’te gerçek yürütülebilir dosya, önbellek yenileme ve birbirinden yalıtılmış bağlamlar sınandı. Sürüm, SHA-256 ve MIT lisansı denetlendi. | Release derlemesi. Rust için tek dosya, C++ için `quickjs_api` ad alanı. Cargo projesi ve asenkron modüller kapsam dışı. |
| R05 | [`@crossbind/extension-fastly`](../../extensions/fastly/index.js) C++, kilitli Rust projesi veya hazır HTTP Wasm’ından Compute arşivi üretti. Kaynak yolu, ek dosya değişikliği, manifest ve önbellek denetimleri geçti. macOS ARM64, Linux ARM64 ve emüle Linux x64’te iki Wasm ve iki arşiv bayt düzeyinde eşleşti. Üç ortamda da yerel Viceroy iki işleyicide 200, 405 ve 413 döndürdü. | Genel bir Wasm bileşeni bu çıktıya uygun değil. Fastly’ye gönderim yapılmadı. |
| P01, P02, P03 | [`@crossbind/extension-web-extension`](../../extensions/web-extension/index.js) tek yapılandırmadan Chrome ZIP’i, Firefox eklenti ve kaynak ZIP’leri ile Safari’nin macOS ve iOS uygulamalarını üretti. Demo ve özel projedeki 4 uygulama ve 4 uzantıda imza bulunmadığı doğrulandı. Bozuk Wasm ve CSP reddedildi. `ZIPOPT` seçilen dosyaları artık arşivden çıkaramıyor. | Özel hazır Wasm, Firefox kaynak arşivine aynı haliyle girer. Safari mesaj kanalı JavaScriptCore’da benzetildi. Cihaza veya tarayıcıya yeni kurulum yapılmadı. |
| R01, R02 | [Giriş testi](../../e2e/backend-nodejs-native/e2e/entries.mjs) macOS ARM64 ve Linux GNU x64 ile ARM64’te Bun ve Deno’nun yerel ve Wasm girişlerini, C++ başlığı, Rust dosyası ve Cargo içe aktarımlarını sınadı. Deno, FFI kapalıyken ön yüklemeyi de reddetti. [Windows işi](../../.github/workflows/test-platform-windows.yml) aynı test için altı ek dosyayı iki mimariye aktarıyor. | Windows için paket içeriği ve tür denetimleri yerelde incelendi. Yeni Windows komutları bu turda Windows üzerinde doğrulanmadı. |
| R01, R02 | [Rust bağlama üreticisi](../../extensions/rust/src/rustBridgeGen.js) farklı satır düzenlerindeki enum bildirimlerinde sonraki fonksiyonları koruyor. Veri taşıyan enumlar eksik sayısal eşleme üretmiyor. Yeniden dışa aktarılan sınıfların türleri ortak Cargo modelinden çözüldü. TypeScript 6.0.3 ve 7.0.2 ile olumlu ve olumsuz örnekler geçti. | Sayısal enumlarda açıkça yazılmış tam sayılar destekleniyor. Çözülemeyen koleksiyon öğeleri `unknown` kalır. |

Çekirdekte 4.230 test geçti, 2 test atlandı. Platform matrisinde 201 testin 200’ü macOS’ta geçti. Linux glibc isteyen tek test, diğer 4 ZIP testiyle birlikte ağsız Linux x64 ve ARM64 konuklarında geçti. Depo denetimi, 54 CI testi, 265 sürüm testi ve 4.400 site testi geçti. Üç paket katalogda İngilizce ve 15 çeviride yer aldı. Derlenen sitenin 4.605 sayfasında bağlantılar doğrulandı. Ajan testlerinde 6 mevcut TODO kaldı. Derlenmiş dağıtım çıktısı olmayan 12 paketin K4 denetimi değerlendirilemedi.

### On birinci turu tekrarlama

- `pnpm install --frozen-lockfile` sonrasında paketlerin [referans örneklerini](../../landing/src/reference/pages/config/crossbind-config.js) ayrı projelerde dene. Yerel `pnpm pack` arşivleriyle depo dizinlerine geri dönmeyen bağımsız kurulumlarda QuickJS örneği 42 yazdı. Fastly paketinde Wasm ve TOML girişleri birebir bulundu. Üç ZIP’te de tarayıcı Wasm’ı 42 döndürdü.
- `node e2e/platform-quickjs/verify.mjs` ve ARM64 Linux için `node e2e/platform-quickjs/verify.mjs --linux` çalıştır. Kaynak seçimini `node e2e/platform-quickjs/verify-inputs.mjs` denetler.
- Fastly için `node e2e/platform-fastly/verify.mjs`, `node e2e/platform-fastly/verify-prebuilt.mjs` ve `node e2e/platform-fastly/verify-sources.mjs` kullan. [Linux denemesi](../../e2e/platform-fastly/linux/run.mjs) hazırlanan araçlarla ağsız çalışır.
- `pnpm --filter @crossbind/extension-web-extension test` ile arşivleri ve olumsuz örnekleri, Xcode yüklü Mac’te `CROSSBIND_RUNNER=local node e2e/platform-web/safari/build.mjs` ile üç hedefin ortak yapılandırmasını denetle.
- [Linux işindeki](../../.github/workflows/test-platforms.yml) yerel eklenti ve Wasm çıktıları hazırken `node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries --arch x64` çalıştır. ARM64 için `--arch arm64` kullan. Bir mimari seçildiğinde diğerinin çıktısı gerekmez.

## Onuncu tur

[İş bölümü](platform-expansion.md#onuncu-turda-çevrimdışı-doğrulama) dört teslim kalemini kapsadı. Steamworks hesabı olmadan yerel paket ve oyun testleri tamamlanabiliyor. Bu turda SteamCMD oturumu açılmadı, mağazaya istek gönderilmedi ve hiçbir paket yayımlanmadı.

| İş | Doğrulanan sonuç | Kapsam dışında kalanlar |
|---|---|---|
| G06 | [Denetleyici](../../e2e/platform-steam/verify.mjs) arşivden farklı bir dizine açılan tek depot’ta 4 dosyayı ve 71.641.978 baytı ayrı envanterle eşleştirdi. VDF, AppID, DepotID, hedef, dosya yolu, boyut, SHA-256 ve Linux çalıştırma izinlerini kontrol etti. Aynı boyutta değişiklik, eksik ve fazla dosya, kayıp çalıştırma izni ve hatalı rapor özeti reddedildi. | Yerel envanter Valve manifesti yerine geçmez. Yetkili SteamCMD önizlemesi, gerçek BuildID, yükleme ve yayın ayrı işlemlerdir. |
| D10 | [Başlatıcı testi](../../e2e/platform-steam/deck-session.sh) ağsız Linux x64 QEMU konuğunda normal kullanıcıyla salt okunur oyunu dört kez başlattı. İki profil birbirinin verisini görmedi. Silinen önbellek yenilendi. PCK eksikken oyun hata verdi. Dosya geri gelince kayıt işaretiyle yeniden açıldı. | Kayıt işareti kullanıcı dizinindeki bir test dosyası. Başsız çalıştırmada 1280×800 istendi. Fiziksel Steam Deck, SteamOS, görüntü, kumanda ve uyku testi açık. |
| G01A | [Android kontrolü](../../e2e/platform-godot-android/play.mjs) Godot ve Google Play uzantılarının açık arayüzlerini karşılaştırdı. Test anahtarlı AAB, `jarsigner -verify -strict` ve `bundletool validate` kontrollerinden geçti. Manifestte uygulama kimliği, sürüm, API 24 ve 35 doğrulandı. Yanlış sürüm numarası reddedildi. Boş ayarlarla kimlik bilgisi eksikliği görüldü. | Mevcut APK ve AAB dosyalarıyla tekrarlandı. Mağaza kabulü, gerçek anahtar ve yeni cihaz kurulumu yok. |
| D08 | [macOS işindeki uyuşmazlık](https://github.com/crossbind/crossbind/actions/runs/52212182883/job/161458425595) için [arşiv testi](../../e2e/platform-apple/check.mjs) iki dilin nesnelerinde de minimum sürümü okudu. ARM64 cihazda 26.0, arm64_32 cihaz ve ARM64 simülatörde 11.5 doğrulandı. [İş akışı](../../.github/workflows/test-platforms.yml) Xcode 26.3 seçiyor ve SDK sürümünü denetliyor. | Yerelde SDK 27.3 kullanıldı. Eski SDK reddi birim testiyle sınandı. Fiziksel saatte kurulum veya çalıştırma yapılmadı. |

Yerel matriste 184 testin 183’ü macOS’ta geçti. Linux glibc gerektiren tek ZIP testi atlandı. [Önceki Linux çalışmasında](https://github.com/crossbind/crossbind/actions/runs/52212182883) bu testin yer aldığı grup geçti. Steam’e ait 21 test, 54 CI testi, 265 sürüm testi ve `pnpm run check` geçti. Paket denetiminde derlenmiş çıktısı olmayan 12 paketin K4 kuralı değerlendirilemedi. Bu sonuçlar son sürümün uzak CI durumunu göstermez.

### Onuncu turu tekrarlama

- Godot Linux x64 release çıktısı hazırken `node e2e/platform-steam/run.mjs` çalıştır. Bu komut oyunu paketler, dışa aktarılan dosyalardan ayrı bir referans çıkarır ve arşivi yeni bir dizinde karşılaştırır. Linux x64’te normal kullanıcıyla `sh e2e/platform-steam/deck-session.sh` çalıştır. Ağ yalıtımını konuk sistem sağlar. [Godot masaüstü işi](../../.github/workflows/test-godot-desktop.yml) iki komutu da x64 release çıktısı üzerinde çalıştırır.
- Taşınacak bir önizleme için önce `node e2e/platform-steam/verify.mjs "$vdf" --inventory > "$rapor"` ile güvenilen VDF’den başvuru dosyası çıkar. Raporun SHA-256 özetini paketten ayrı sakla. Taşıdıktan sonra `node e2e/platform-steam/verify.mjs "$yeni_vdf" --report "$rapor" --sha256 "$ozet"` çalıştır. Varsayılan rapor yerel benzetimin yazdığı `output/preview.json` dosyasıdır. Doğrulama paketi veya raporu değiştirmez.
- [Android işindeki](../../.github/workflows/test-godot-android.yml) JDK, SDK, test anahtarı ve `BUNDLETOOL_CLASSPATH` ile `CROSSBIND_RUNNER=local node e2e/platform-godot-android/export.mjs --release --verify-only` çalıştır. İlk üretimde `--verify-only` seçeneğini çıkar.
- Apple arşivlerini ve Swift köprüsünü denemek için watchOS 26 veya daha yeni bir SDK ve `rust-src` olan nightly kullan. `CROSSBIND_APPLE_RUST_TOOLCHAIN=nightly node --test e2e/platform-apple/check.mjs` çalıştır.

## Dokuzuncu tur

Bağımsız incelemeler sekizinci turun ilk teslimleri üzerinde yapıldı. Birleştirilen değişikliklerde aşağıdaki düzeltmeler tekrar sınandı.

- Bun ve Deno için rehber örneği başlığı içe aktardıktan sonra yeniden derler. Yerel Linux testleri kütüphaneyi yükleyecek çalışma ortamının libc türünü sorar. Node geliştirme komutu yalnız Node kullanıcılarına önerilir.
- İşlevlerin ön kontrolü kullanılmayan paket dosyalarını da doğrular. Mimari seçiciye gerçek Linux işinin alanları verilir. JSON türü, desteklenmeyen girişler ve paket dışına taşan yollar için olumlu ve olumsuz testler var.
- TV bağlamaları testlerden önce üretilir. Apple denemesinde kurulu SDK daha yeniyse yerel programın minimum sürümü çalışan macOS sürümünü aşmaz. Windows paketi doğrulaması üretildiği işe bağlandı.
- Birleşik yerel matriste 178 testin 177’si macOS’ta geçti. Yalnızca Linux glibc gerektiren ZIP testi atlandı. Bu test dahil beş ZIP testi iki Linux mimarisinde de geçti. İş akışı ve sürüm testleri geçti. Sitenin 4.355 testi ve 4.557 sayfanın bağlantı denetimi geçti. Bu sonuçlar uzaktaki PR kontrollerinden ayrıdır.

## Sekizinci tur

28 Aralık 2026 · [12 paralel görev](platform-expansion.md#sekizinci-turda-görev-devri). Başlangıç [44e4a673b](https://github.com/crossbind/crossbind/commit/44e4a673bc92a4e5146b4a3a02c89fda8f43acf8). [PR #882](https://github.com/crossbind/crossbind/pull/882) üzerindeki iki önceki düzeltme, Windows’ta Node sürümünü doğrudan `.nvmrc` dosyasından okur ve Figma testinde HTML’i DOM üzerinden ayrıştırır. Bu başlangıç sürümünde [sürüm denetimi](https://github.com/crossbind/crossbind/actions/runs/52208413892) ve [CodeQL](https://github.com/crossbind/crossbind/runs/161446449612) geçti.

### Teslimler ve sınırlar

| İş | Değişiklik ve doğrulama | Kalan sınır |
|---|---|---|
| K0, K1 | [Platform iş akışı](../../.github/workflows/test-platforms.yml) dört iş açar. [Test seçimi](../../scripts/ci/platform-tests.mjs) dosyaları otomatik bulur. [Windows işi](../../.github/workflows/test-platform-windows.yml) kendi ürettiği Unreal ZIP’ini sınar. Boş grup, hatalı test veya beklenmedik atlama hata verir. | Yerel testler ve iş akışı denetimleri ayrı kaydedilir. Temiz GitHub koşucusunun sonucu PR’da izlenir. |
| R01, R02 | [Başlangıç modülü](../../core/crossbind/src/assets/node-import-hooks.mjs) Bun’da sanal modüllerle C++ başlığı, Rust kaynağı ve Cargo paketini açar. macOS ARM64’te Bun 1.4.5 ve Deno 2.9.10 ile 343’er, Node 24 ve 26 ile 344’er kontrol geçti. Yeni bir projede üçü de 42 döndürdü. | Deno için yerel eklentiye FFI izni gerek. Linux libc seçimi örnek sistem raporlarıyla sınandı. Yeni başlangıç modülü Windows ve Linux’ta bu tur yeniden çalıştırılmadı. |
| R03, R04 | [İşlevler](../../extensions/node-addon/functions/index.js) derlemeden önce işleyiciyi, içe aktarımları ve paket dosyalarını `doctor` ile denetliyor. Alt yollar Node ESM kurallarıyla çözülüyor. Ayrı Linux ARM64 ve x64 konuklarında Node 24.24.0, ZIP ve taşınmış Vercel çıktısında ilk ve ikinci çağrıyı, 16 eşzamanlı isteği ve hata sonrası toparlanmayı doğruladı. | Yerel işlevler mevcut Linux ikililerinden yeniden paketlendi. Dinamik veri dosyalarının listesi kullanıcıya ait. Canlı servisler denenmedi. |
| R05, R06 | [Fastly](../../e2e/platform-fastly/verify-prebuilt.mjs) için hazır C++ ve Rust Wasm dosyaları ayrı ayrı paketlendi. [QuickJS](../../e2e/platform-quickjs/verify-inputs.mjs) projesi yalnız C++, yalnız Rust ve ikisini birlikte kullanabildi. Aynı yoldaki değişiklik ve önbellek yenilemesi sınandı. | İki sağlayıcı E2E örneği. Bu tur macOS ARM64’te doğrulandı. |
| P01, P02, P03 | Chrome ve Firefox özel dosya listesiyle paketlendi. Bozuk Wasm önceki ZIP’i değiştirmedi. Başsız çalışma ve kurtarma testleri geçti. [Safari](../../e2e/platform-web/safari/crossbind.config.mjs) kendi kaynaklarından macOS ve iOS uygulamalarını üretti. | Safari imzasız. Betik denetimi macOS JavaScriptCore ile yapıldı. Kalıcı kurulum ve mağaza kontrolleri açık. |
| P04, P05, P06, P07 | [Araç denetimi](../../e2e/platform-web/plugin-tools.mjs) derleyici ve VSIX paketleyicisi için açık hata veriyor. İki VSIX üretildi. VS Code CLI ile yalıtılmış kurulum ve kaldırma geçti. UXP başlıkları ve Node-API çıktısı denetlendi. | Figma ve Obsidian API taklidiyle, UXP Photoshop dışında çalıştı. |
| D01, D02, D03, D07 | TV paketleri gerçek bağlama açık, kapalı ve yeniden açıkken üretildi. Eski dosyalar çıkarıldı. Android TV ve Wear OS için [araç denetimi](../../e2e/platform-android/tools.mjs) ve iki çevrimdışı Gradle derlemesi geçti. APK ve AAB imzaları ve 16 KB hizalama doğrulandı. | Android debug anahtarı kullanıldı. WGT imzasız. Bu tur cihaz testi yapılmadı. |
| D04, D05, D06, D08 | Apple `doctor` altı SDK’yı denetledi. Yedi arşiv ve macOS Swift ile QuickJS çalıştı. [HarmonyOS](../../e2e/platform-harmony/run.mjs) host testi geçti. Hedef kontrolü Rust ve Huawei bağımlılıklarını ayrı raporluyor. | OHOS NDK eksik. HAP, cihazlar ve imzalı Apple uygulamaları açık. |
| D09, D10, D11 | [ELF denetimi](../../core/crossbind/src/kit/elf.js) yükleyiciyi, mimariyi ve kütüphaneleri inceliyor. Güncel sayfayla Pi paketi, gerçek Godot çıktısıyla Deck arşivi, FreeBSD 14.4 araçları ve mevcut ikililer doğrulandı. | Pi paketinin son arşiv adımında `dpkg-deb` yerine yerel `bsdtar` ve `ar` kullanıldı. Donanım ve yeni FreeBSD derlemesi yok. |
| G01W, G01L, G01A, G01I | [Godot](../../extensions/godot/src/doctor.js) telefon paketlemesi için Python 3 ve önayar denetimi yapıyor. Gradle ve OpenXR varsayılanı korundu. Windows satır sonları test edildi. Release APK ve AAB üretildi, ARM64 ve x64 paket parçaları doğrulandı. | Python komutu seçimi Windows için benzetildi. Kurulum kanıtları önceki turlara ait. |
| G02, G03, G04, G05 | [Unreal ZIP denetimi](../../e2e/platform-unreal/verify.mjs) eksik modülü, kaynakları ve kesik DLL’leri reddediyor. Defold C++ ve Rust arşivlerine iki ayrı program bağlandı. Unity UPM ve Cocos arşivleri denetlendi. | Unity Player, UBT, UAT, Defold Extender ve Cocos Creator testleri açık. |
| G06 | Önceki SteamCMD oturum sonucu geçerli. | Yetkili oturum bekleniyor. Yükleme yapılmadı. |

### Tekrar çalıştırma

- Node 26.15.1 ve pnpm 11.23.0 ile `pnpm run check:ci`, `pnpm run check:release`, `pnpm run check`, `pnpm build:agents`, `pnpm check:agents` ve `pnpm --filter @crossbind/landing test` kullanılır. [Node.js rehberi](../../landing/src/guide/pages/node.js) ve [Godot başvurusu](../../landing/src/reference/pages/config/crossbind-config.js) 15 dile çevrildi.
- Yerel paketleri hazırladıktan sonra `pnpm run e2e:platforms` genel testleri, `node --test e2e/platform-apple/check.mjs` Apple arşivlerini sınar. Yeni CI grupları için `node scripts/ci/platform-tests.mjs` komutuna `portable`, `darwin`, `web`, `native` veya `win64` verilir. Gerekli hazırlık ve araç sürümleri ilgili iş akışındadır.
- `node e2e/platform-android/run.mjs tv --check` ve `node e2e/platform-android/run.mjs wear --check` cihaz kullanmadan çalışır. `node e2e/platform-harmony/run.mjs --doctor --ohos` hedef SDK’sını da denetler. `e2e/platform-lambda/project` içinde `crossbind doctor` iki işleyiciyi dosya yazmadan kontrol eder.

## Taslak PR için birleştirme

Yedi turun değişiklikleri `feat/platforms/expand-platform-support` dalında `main` üzerindeki `1f99ab6ad` ile birleştirildi. Godot'un yeni çoklu ABI telefon çıktısı için `godot({ androidBundle: true })` kullanılır. Varsayılan `godot()` mevcut Gradle ve OpenXR akışını korur. Android ve iOS için OpenXR dışa aktarma kontrollerini kapsayan regresyon testleri eklendi.

Bu birleşimde Godot, OpenXR ve Rust için 99 test ve 9 ek kontrol geçti. Android release APK ve AAB üretildi, ARM64 ve x86_64 için APK parçaları doğrulandı. Godot masaüstü, Godot Android ve Windows çalışma ortamı iş akışları artık ilgili dosyaları değiştiren PR'larda da çalışır. Test dallarındaki önceki koşular aşağıda kendi sürümleriyle kayıtlıdır. Hedeflerin eksik cihaz, SDK ve oturum kontrolleri [doğrulama tablosunda](platform-expansion.md#hedeflerin-doğrulama-durumu) izlenir.

## Yedinci tur

28 Aralık 2026 · [12 paralel görev](platform-expansion.md#yedinci-turda-görev-devri). On başlıkta 16 teslim kalemi üzerinde çalıştık. Dokuz başlığın bu tur için belirlenen doğrulamaları geçti. SteamCMD yetkili oturum olmadan önizleme manifesti üretmedi. Godot’un masaüstü ve Android testleri için gereken dosyalar sırasıyla `test/godot/desktop-exports` ve `test/godot/android-x64` dallarına gönderildi. Diğer değişiklikler yerel kaldı. İş sonunda başlangıç dalı `test/platforms/windows-runtimes` geri yüklendi. Test edilen 30 Godot ve ortak dosyanın tamamı yerel kopyalarıyla eşleşti. Ana dal değişmedi, PR açılmadı ve hiçbir paket yayımlanmadı.

| İş | Bu turdaki değişiklik ve kanıt | Sınır |
|---|---|---|
| R01, R02 | [Rust ayrıştırıcısı](../../extensions/rust/src/language.js) tek satırlık enum’dan sonraki bildirimi koruyor. [Tip üreticisi](../../extensions/rust/src/rustBridgeGen.js) modüller arası adları ve Cargo kayıtlarını çözüyor. [Tüketicide](../../e2e/backend-nodejs-native/e2e/consumer/native.mts) dokuz Cargo işaretçisinden 75 simge ve `Counter` için 76 imza doğrulandı. Bu imzalarda `any` veya `unknown` kalmadı. TypeScript 6.0.3 strict denetimi geçti. Deno dokuz hatalı kullanımı reddetti. İki macOS ARM64 derlemesinin `napi.d.mts` dosyaları eşleşti. Linux GNU ve musl için yeniden derlemede bildirimler macOS ile bayt bayt eşleşti. ARM64 ve x64’te Bun ve Deno tüketicileri geçti. | Alpine’da Deno glibc ile çalışıyor. Bun 1.4.5’te `registerHooks` yok. Windows tüketicileri bu turda tekrarlanmadı. |
| R03, R04 | [Paket seçimi](../../extensions/node-addon/functions/runtimePackages.js) ve [işleyici](../../extensions/node-addon/functions/handler.js) ile `runtimePackages` listesine giren npm paketleri dinamik olarak yüklenebiliyor. [Kılavuz](../../landing/src/guide/pages/node.js) ve 15 çeviri güncellendi. [Paket testi](../../e2e/platform-lambda/verify-packages.mjs) bağımsız bir C++ Node-API eklentisini, JSON verisini, dosya değişimini ve eksik dosya hatasını kapsıyor. Linux ARM64 ve x64 sanal makinelerinde her iki işlevin ilk ve ikinci çağrısı, 16 eşzamanlı çağrı, hatalar ve sonraki geçerli çağrı geçti. Lambda emülatörü ve yerel Vercel HTTP sunucusu da iki mimaride geçti. | Node 24 ve Linux GNU. Doğrudan bağımlılık, tam paket adı ve açık dosya listesi gerekiyor. Yerleşik modüller dinamik paket adı olarak reddediliyor. Canlı servislere yüklenmedi. |
| R05 | `node e2e/platform-fastly/reproduce.mjs --matrix` macOS ARM64, Linux ARM64 ve Linux x64’te WASI SDK 35 ile temiz derleme yaptı. C++ Wasm 1.450 bayt, Rust Wasm 444.341 bayt. Derleyici bilgileri korunarak her iki Wasm ve Compute arşivleri üç ortamda da bayt bayt eşleşti. Yerel HTTP 200, 405 ve 413 kontrolleri geçti. | Sabitlenmiş araçlar ve örnek kaynaklar sınandı. Fastly’ye yüklenmedi. |
| R06 | `node e2e/platform-quickjs/verify.mjs` ve `--linux` macOS ve Linux ARM64’te geçti. C++ ve Rust tamsayı ve UTF-8 metin dizilerini alıyor. Seyrek ve iç içe diziler reddediliyor. C++ türetilmiş nesnesi taban sınıftan silinebiliyor. Rust’ta argüman doğrulanınca özgün nesnenin sahipliği bir kez aktarılıyor. Başarı, hata, panic, yeniden giriş ve iki bağlamda çöp toplama sınandı. | C++ kalıtımı tek seviyeli, `public` ve sanal olmayan tabanla sınırlı. Rust çözümleyicisi sınıf için hâlâ `Clone` veya `Copy` istiyor. |
| P01, P02 | [Rust kayıt simgesi](../../extensions/rust/crate/src/lib.rs) Emscripten için derleme dizininden bağımsız üretildi. [Firefox kaynak ZIP’i](../../e2e/platform-web/firefox/firefox.test.mjs) iki temiz dizinde ayrı ayrı derlendi. JavaScript’in 65.238 ve Wasm’ın 247.948 baytı her iki derlemede ve Chrome ile Firefox ZIP’lerinde aynı. İki başsız tarayıcı da hatalı Wasm’dan sonra toparlandı. | İmza, kalıcı kurulum ve mağaza dağıtımı açık. |
| D03, D07 | Android TV API 36 ve Wear OS 4 API 33 için ayrı ARM64, 4 KB emülatör imajlarında ikişer uygulama süreci sınandı. TV’de WebView 143, yön seçimi, geri, duraklatma, devam ve yeniden açma sonrasında C++ sonucu 42. Saatte 384×384 yuvarlak profil, Hermes işçisinin yeniden açılması ve geri yüklenen sayacın 2’den 3’e çıkması doğrulandı. | Uygulama yaşam döngüsü test API’leri üzerinden sınandı. Fiziksel kumanda, ekran düzeni ve gerçek uyku ile uyanma denenmedi. |
| D09 | [labwc testi](../../e2e/platform-pi/labwc-runtime.mjs) Debian 13 ARM64’te paketleyicinin ürettiği başlangıç dosyasıyla dört otomatik açılışı doğruladı. 1.0.0 → 1.1.0 yükseltmesinde eski dosya kaldırıldı. Paket kaldırılınca kullanıcı profili korundu. Başsız oturumda giriş aygıtı yoktu. Xvfb oturumu sanal klavye, işaretçi ve dokunma yetenekleri bildirdi. | Giriş olayı gönderilmedi. Fiziksel Pi ve çevre birimleri bekleniyor. X11 Atom ve AT-SPI uyarıları görüldü. |
| G01W, G01L | [Actions koşusunda](https://github.com/crossbind/crossbind/actions/runs/52196397591) `559333450` için 10 iş geçti. Linux’ta üretilen debug ve release oyunları Linux ve Windows’un x64 ve ARM64 çalıştırıcılarında açıldı. [Windows editörleri](../../extensions/godot/test/desktop/windows-editor.mjs) ayrıca kendi EXE ve PCK dosyalarını üretip çalıştırdı. Her oyunda GDScript ile toplama ve paket içi veriyi okuma sonucu 42. | Godot 4.6.1 başsız çalıştı. Windows DLL’lerini Linux üretti. İmza ve mağaza dağıtımı yok. |
| G01A | [Android akışı](../../.github/workflows/test-godot-android.yml) Linux KVM üzerinde ayrılmış bir x86_64 emülatörü kullanıyor. [Koşuda](https://github.com/crossbind/crossbind/actions/runs/52198051432) `495c07b36` ile Android 15’te önce tek APK (PID 2156), kaldırıldıktan sonra dört AAB parçası (PID 2292) çalıştı. [Çalışma testi](../../e2e/platform-godot-android/runtime.mjs) her kurulumda x86_64 mimarisini, dosya listesini, `add(17, 25)` ve `read_data()` için 42 sonucunu doğruladı. [Parça denetimi](../../e2e/platform-godot-android/splits.py) Build Tools 35 ve 37 ile dört parçada da aynı tek sertifikayı doğruladı. | Geçici test anahtarı. Fiziksel cihaz ve Play dağıtımı açık. |
| D11 | [FreeBSD testi](../../e2e/platform-freebsd/vm/run.mjs) Docker olmadan QEMU başlatmak için `--direct` ve yerel köprü derlemesinden bağımsız çalışmak için `--pinned-bridge` kabul ediyor. Çapraz derlenmiş çıktılar `--direct` ile Rust ABI, CLI ve Node 26.15.1 denetimlerinden geçti. Temiz FreeBSD 14.4 x64 konuğunda `@crossbind/bridge-tools@2.0.0-beta.93` paketindeki SWIG, Rust ABI ve 42 döndüren CLI geçti. Konuk, Node-API eklentisini `-O3 -DNDEBUG` ile derledi ve Node 26.15.1 üzerinde çalıştırdı. Ağsız oturum 18 dakika 3 saniyede çıkış kodu 0 ile tamamlandı. | ARM64 konakta x64 emülasyonu. Kaynaktan derlemede QEMU doğrudan başlatıldı. `--direct` CLI seçeneği çapraz derlenmiş çıktılarla sınandı. |
| G06 | [Resmî SteamCMD deneyi](../../e2e/platform-steam/official.mjs) Valve 1797911874 için dört paketin SHA-256 özetini doğruladı. Ağsız macOS ortamında Godot depot’u ve `Preview=1` ile `ERROR! Not logged on` ve çıkış kodu 6 alındı. [Önizleme çağrısı](../../e2e/platform-steam/publisher.mjs) parolayı kabul etmiyor ve bütün depot manifestlerini arıyor. 15 test geçti. Eksik manifestler, tek manifestin iki depot için kullanılması ve ek komutlar reddedildi. | Gerçek önizleme manifesti üretilmedi. Yetkili Steamworks hesabı gerekiyor. Oturum açılmadı, dosya yüklenmedi ve yayın yapılmadı. |

### Yedinci turda doğrulama

- Dokuz paketin gönderim öncesi denetimi geçti. Çekirdekte 4.080 test geçti, iki test atlandı. Site için 4.296 test geçti ve çevrimdışı sürüm verisiyle 4.480 sayfa üretildi. `pnpm build:agents` ve `pnpm check:agents` geçti. Ajan testlerinde 79 başarılı sonuç ve önceden işaretlenmiş altı TODO var.
- macOS’ta 131 platform testinden 130’u geçti. Linux glibc gerektiren ZIP testi Linux ARM64 ve x64 sanal makinelerinde çalıştı. Beş ZIP testinin tamamı her ikisinde de geçti. Paketlenmiş Node-API uzantısının arşivinden hem Lambda hem Vercel çıktısı üretildi.
- Node uyumluluk paketinde macOS ARM64 ile Debian ve Alpine’ın ARM64 ve x64 sürümlerinin her birinde çalıştırılan 343 denetim geçti. Her ortamda sekiz atlama ve yedi TODO ayrıca raporlandı. Bun ve Deno’da Wasm işçisi, desteklenmeyen yerel işçinin reddi ve yeniden yükleme iki mimaride de doğrulandı.
- `pnpm run ci:linux:build`, Node içe aktarma kancalarının geliştirme ve üretim testleri, iki Node örneği ve yerel CLI senaryosu geçti. ARM64 CLI, glibc ile Debian 10’da, musl ile Alpine 3.21 ve Debian 13’te çalıştı. Windows CLI için yalnız PE mimarisi kontrol edildi. Deponun tüm arayüz testleri çalıştırılmadı.
- `pnpm run lint`, çekirdek sınırları ve değişen 239 JavaScript dosyasının ek ESLint denetimi geçti. `node scripts/check-publish-hygiene.js` 300 pakette değerlendirilen kontrollerde ihlal bulmadı. On iki pakette yerel `dist` olmadığı için K4 denetlenemedi.
- Docker yanıt vermediği sırada Linux ve FreeBSD kontrolleri ağsız QEMU konuklarında sürdü. Docker yeniden başlatılmadı. API geri geldiğinde işlevlerin kaynak derlemesi, Fastly’nin üç ortamı ve Pi’nin yükseltme testi tekrarlandı. Günlükler bu worktree’nin `.chatgpt/validation/` dizininde `r7-*.log` dosyalarında ve `android-runtime/`, `freebsd-vm/`, `steam/` alt dizinlerinde.

### Yedinci turu tekrarlama

Node ve tarayıcı örnekleri için [altıncı turdaki hazırlığı](#altıncı-turu-tekrarlama) kullan. macOS ARM64’te önce `pnpm --dir e2e/backend-nodejs-native run build:darwin` ile yerel eklentiyi oluştur. Lambda ve Vercel için Linux araç zinciri ve iki mimarinin Node 24 imajları, Fastly için WASI SDK 35 ve hazırlanan imajlar gerekir. Pi testi için `labwc-runtime.mjs` yerel Debian 13 imajına uygun labwc paketlerini indirir. Uygulama oturumları ağsız çalışır.

```sh
CROSSBIND_RUNNER=docker pnpm --dir e2e/backend-nodejs-native exec crossbind build -p linux,linuxmusl
pnpm --dir e2e/backend-nodejs-native run e2e:prod
pnpm --dir e2e/backend-nodejs-native run e2e:entries
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --alpine
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries --alpine
CROSSBIND_RUNNER=docker node e2e/platform-lambda/verify-packages.mjs
node e2e/platform-fastly/reproduce.mjs --matrix
node e2e/platform-quickjs/verify.mjs
node e2e/platform-quickjs/verify.mjs --linux
EXTENSION_BINDINGS=1 REBUILD_BINDINGS=1 WEB_EXT_BIN="$PWD/.chatgpt/validation/web-ext/node_modules/.bin/web-ext" node --test e2e/platform-web/firefox/firefox.test.mjs
node e2e/platform-pi/labwc-runtime.mjs
CROSSBIND_RUNNER=docker node e2e/platform-pi/update.mjs --labwc
node --test e2e/platform-steam/*.test.mjs
node e2e/platform-freebsd/vm/run.mjs --native --pinned-bridge
node e2e/platform-freebsd/vm/check-bridge.mjs
```

Node uyumluluk paketi `e2e:prod` ile konağın mimarisini seçer. ARM64 konakta ayrıca Linux x64 çalıştırmak için Docker’ın amd64 desteği gerekir.

```sh
for image in node:24-bookworm-slim node:24-alpine; do
    docker run --rm --network=none --read-only --tmpfs /tmp --platform linux/amd64 \
        --cap-drop ALL --security-opt=no-new-privileges --user "$(id -u):$(id -g)" -e HOME=/tmp \
        -v "$PWD:/suite:ro" -w /suite/e2e/backend-nodejs-native "$image" \
        node --expose-gc --import ./dist/node/napi.register.mjs src/index.mjs || exit 1
done
```

FreeBSD için `run.mjs --native --pinned-bridge` komutuna `--direct` eklenirse `qemu-system-x86_64`, `xorriso` ve `timeout` araçlarının PATH içinde olması gerekir. `FREEBSD_VM_OVMF` değişkenine OVMF dosyasının yolunu ata. Köprü denetimini çevrimdışı tekrarlamak için paketin önceden indirilmiş arşivini `check-bridge.mjs` komutuna argüman olarak ver.

TV ve saat için [önceki turun test komutlarını](#altıncı-turu-tekrarlama) sırasıyla `crossbind_runtime_tv` ve `crossbind_runtime_wear` adlı özel emülatörlerde çalıştır. Her testte `ANDROID_SERIAL` ilgili emülatörü seçer. Godot için [masaüstü akışı](../../.github/workflows/test-godot-desktop.yml) ile [Android akışı](../../.github/workflows/test-godot-android.yml) araçları doğrular ve oyunları ayrı süreçlerde çalıştırır. Steam testleri gerçek hesap kullanmaz.

## Altıncı tur

28 Aralık 2026 · [12 paralel görev](platform-expansion.md#altıncı-turda-görev-devri). Bu turda 19 teslim kaleminde ilerleme kaydedildi. Yalnız Godot masaüstü testi ve gerekli bağımlılıkları `test/godot/desktop-exports` dalına gönderildi. Diğer değişiklikler yerel kaldı. Ana dal değişmedi, PR açılmadı, hiçbir paket yayımlanmadı.

| İş | Bu turdaki değişiklik ve kanıt | Sınır |
|---|---|---|
| R01, R02 | [Çalışma zamanı girişi](../../core/crossbind/src/actions/writeRuntimeEntry.js) Rust sınıflarını da okuyor. [Ortak tip eşlemesi](../../extensions/rust/src/rustBridgeGen.js) `Counter` kurucusunu, metotlarını ve silmeyi tiplendirdi. TypeScript 6.0.3 ile iki tüketicide sıfır tanı ve Deno’da bilerek hatalı çağrılarda beş tanı alındı. macOS ARM64 üzerinde 343 Node kontrolü, Bun ve Deno tüketicileri geçti. Linux ARM64 ve x64 için glibc ve Alpine testleri yalıtılmış tüketici dizinini kullandı. | Alpine’da Bun musl, Deno glibc kullanıyor. Bun’da `registerHooks` eksik. Başka bir modülde tanımlanan bazı tipler `unknown`, Cargo işaretçilerinden gelenler `any` kalabiliyor. Rust’ta tek satırlık enum bildirimiyle ilgili ayrıştırma sorunu açık. |
| R03, R04 | [İşleyici paketleyicisi](../../extensions/node-addon/functions/handler.js) bildirilmiş JavaScript bağımlılıklarını ve alt bağımlılıklarını ESM veya CommonJS olarak çözüyor. Yerel ve paket içi dosyaların kökleri ayrı denetleniyor. [Yedi test](../../e2e/platform-lambda/project.test.mjs) kapsamında Node koşullu dışa aktarımları, iç içe kurulum, izin verilmeyen bağımlılıklar, dizin dışına çıkan bağlantılar ve çalışma zamanında npm dizini olmadan çağrı doğrulandı. Gerçek `semver` bağımlılığıyla Linux ARM64 ve x64 üzerinde Lambda emülatöründe ilk ve sonraki çağrılar, yerel Vercel sunucusunda mimari başına 16 eşzamanlı istek ile 400 ve 405 yanıtları geçti. ARM64’te iç içe modül ve veri güncellemeleri pakete yansıdı. Eksik modülde iki paket de önceki başarılı sürümü korudu. [Node.js rehberi](../../landing/src/guide/pages/node.js) 15 dilde güncellendi. | Linux GNU release, Node 24 ve sabit içe aktarım yolları. Dinamik dosya arayan paketler ve bağımsız üçüncü taraf native eklentiler kapsam dışında. Buluta yükleme yapılmadı. |
| R05 | [Yeniden üretim deneyi](../../e2e/platform-fastly/reproduce.mjs) macOS ARM64 ve Linux ARM64 ile x64’te ikişer temiz derleme yaptı. 24 dosyanın her biri kendi ortamındaki tekrarıyla aynı. 444.341 baytlık Rust Wasm ve arşivi üç ortamda da aynı. C++ Wasm Linux’ta 1.297, macOS’ta 1.370 bayt. HTTP 200, 405 ve 413 altı koşuda da geçti. | Rust seçenekleri kilitli örnek bağımlılıklarına özgü. Arşiv denetimi Fastly CLI 18 için. macOS Clang 22 ve Linux Clang 19 farklı C++ kodu üretiyor. Canlı dağıtım açık. |
| R06 | [QuickJS örneği](../../e2e/platform-quickjs/verify.mjs) artık C++ ve Rust sayaç sınıflarını da bağlıyor. macOS ve Linux ARM64’te kurucu, metotlar, yanlış alıcı, iki bağlam, istisna, tekrarlı serbest bırakma, çevrimler ve çöp toplama sınandı. Linux derlemesinde Docker kuyruğu için zaman aşımı 15 dakika. | Tek açık kurucu ve eşzamanlı metotlar destekleniyor. Kalıtım, genel koleksiyonlar ve `self` sahipliğini alan metotlar açık. |
| P01, P02 | [Çevrimdışı ZIP deneyi](../../e2e/platform-web/headless/run.mjs) gerçek C++ ve Rust bağlamalarını isteğe bağlı olarak ekliyor. Chrome ve Firefox’ta önce eksik Wasm, 45 saniye sonra yeni arka plan sürecinde bozuk Wasm denendi. Dosya onarıldığında aynı süreçte 42, UTF-8 ve baytların toplamı olan 256 doğrulandı. [Firefox testi](../../e2e/platform-web/firefox/firefox.test.mjs) kaynak ZIP’indeki yedi girdiyi yeni dizinde derledi. Wasm birebir aynı çıktı. Paketlenmiş ve yeniden derlenmiş yükleyiciler ayrı Node işçilerinde aynı C++ ve Rust kontrollerini geçti. `web-ext` ile paketlenen dosyalar da dağıtım ZIP’iyle eşleşti. | Temiz derlemede JavaScript baytları farklı. İncelenen örnekte Rust kurucu simgesi ve küçültülmüş değişken adları değişti. İlk 180 saniyelik deneme zaman aşımına uğradı. Yeni sınır 15 dakika. İmza ve kalıcı kurulum açık. |
| D03, D07 | [Ortak TV sayfası](../../e2e/platform-web/tv/tv.js) odak olayı gelmeden seçim indeksini kaydediyor. API 35 ARM64, 16 KB emülatöründe ikişer süreçte yönler, merkez, Enter, geri, duraklatma, sürdürme ve etkinliğin yeniden oluşturulması geçti. İlk yüklemede 10 saniye yetmediği için test 45 saniyeye kadar bekliyor. WebView üzerinden 42 döndü. Saatte sayaç durum kaydından sonra üçe çıktı. APK, AAB ve 16 KB hizalama denetimleri geçti. | Android test API’leri pencere açmadan çağrıldı. Yeni denemeler genel imajda yapıldı. TV ve saat imajında tekrar, fiziksel kumanda, uyku ve uyandırma açık. |
| D04, D05, D08 | [SwiftUI yapılandırması](../../e2e/platform-apple/project/crossbind.config.mjs) altı ARM64 cihaz ve simülatör uygulamasıyla altı C++ ve Rust arşivini gerçek CLI’den üretti. İkinci çalıştırmada Xcode komutu gerekmedi. Geçersiz mimari reddedildi, 13 test geçti. | Sabit Swift ve C ABI bağlantısı. Bu turda watchOS, tvOS ve visionOS çalışma ortamı kurulmadı. Uygulamalar imzasız. |
| D09 | [Pi sağlayıcısı](../../extensions/raspberry-pi/index.js) proje varlıklarını alıyor. `piKiosk` ile `piDeb` kullanılarak ağsız Debian ARM64’te kurulum, 1.0.0 → 1.1.0 geçişi, iki başsız Weston oturumu ve kaldırma geçti. Değişen sayfa açıldı, eski JS kaldırıldı, kullanıcı profilinin özeti korundu. | Otomatik başlatma açık seçim. Fiziksel Pi, labwc ve giriş aygıtları açık. GDK ve AT-SPI uyarıları sürüyor. |
| G01W, G01L | [Godot masaüstü yapılandırması](../../extensions/godot/test/desktop/crossbind.config.js) ARM64 için ikinci önayarları seçiyor. Uyuşmayan hedef, CMake öncesi reddedildi. İki mimari sunulduğunda editörün x64 debug kütüphanesinin kaybolduğu testle gösterildi ve düzeltildi. Linux x64 editöründen alınan oyunlar, Windows ve Linux’ta x64 ve ARM64 çalıştırıcılarında debug ve release olarak açıldı. Sekiz oyunun her birinde `add(17, 25)` ve `read_data()` 42 verdi. | Dışa aktarma Linux x64 üzerinde yapıldı. Yerel Debian imajında editör fontconfig uyarısı veriyor. |
| G01I | [Godot iOS](../../e2e/platform-godot-ios/cli.mjs) yerel derleme ve `--stage-package` ile imzasız 42 numaralı cihaz arşivini hazırladı. Takım kimliği test verisiydi. İkili dosya birebir korundu, farklı takım reddedildi. Açılış ekranı uyarısı kalktı, üretilen storyboard değişmedi. | Godot 4.6.1’in debug ve release iOS şablonları simülatör için yalnız x86_64 taşıyor. iOS 27 için ARM64 gerekiyor. Cihaz, imza ve geliştiricinin şifreleme beyanı bekliyor. |
| G06 | [Steam önizlemesi](../../e2e/platform-steam/deck.mjs) gerçek Linux oyunu için VDF, depot ve üç dosyanın özetlerini üretti. Yerel CLI benzetimi hesap, ek komut, dış yol ve yayın isteğini reddetti. 12 test geçti. | SteamCMD ile gerçek çağrı yapılmadı. Preview bir BuildID üretmiyor. Valve hesabı, yükleme ve yayın bu denemeye dahil değil. |
| D11 | [FreeBSD 14.4 amd64 sanal makinesinde](../../e2e/platform-freebsd/vm/run.mjs) yerel SWIG, `rustc -O`, CLI ve `-O3 -DNDEBUG` ile derlenen Node-API eklentisi geçti. CLI 42 verdi. Node sürümü 26.15.1. Derleme ve doğrulama 16 dakika 17 saniye sürdü. | Yerel SWIG olmadan sabit özetli `@crossbind/bridge-tools` arşivinden Wasm kullanımı ve bozuk arşiv reddi macOS ARM64’te çevrimdışı sınandı. Bu yolun FreeBSD konuğunda tam derlemesi açık. |

### Altıncı turda doğrulama

- [GitHub Actions koşusundaki 12 iş geçti](https://github.com/crossbind/crossbind/actions/runs/52193774022). `85d092443` ve `0864a21cf` commit’lerini içeren son sürümde dört dışa aktarma, dört Linux ve dört Windows işi çalıştı. Yerel 19 dosyanın SHA-256 özeti test edilen sürümle eşleşti.
- Platform testlerinde macOS’ta 109 test geçti. Linux glibc gerektiren tek test, Linux’ta beş testin tamamı geçen ZIP paket grubunda çalıştırıldı. Ek olarak Firefox kaynak arşivi temiz derlemeden geçti.
- Gönderim öncesi dokuz paketin denetimi başarılı. Core’da 4.079 test geçti, ikisi atlandı. Site için 4.296 test geçti ve çevrimdışı sürüm verisiyle 4.480 sayfa üretildi. `pnpm build:agents` ve `pnpm check:agents` başarılı. 79 test geçti, 6 mevcut TODO kaldı.
- `pnpm run lint`, değişen 225 JavaScript dosyasının ek denetimi, `pnpm run ci:linux:build` ve ilgili Node ve Wasm CLI örnekleri geçti. Tüm deponun tarayıcı ve Electron arayüzlerini kullanan uçtan uca testleri çalıştırılmadı.
- `node scripts/check-publish-hygiene.js` 300 pakette değerlendirilen kontrollerde ihlal bulmadı. Yerel `dist` çıktısı bulunmayan 12 pakette K4 denetlenemedi. Günlükler bu worktree’de `.chatgpt/validation/r6-*.log` altında.

### Altıncı turu tekrarlama

Önceki turdaki Node 24 imajları, araçlar ve Docker önbellekleri kullanılabilir. İşleyici düzenleme deneyi ayrı bir projede çalışır. Hazırlanmış Fastly imajlarıyla yapılan karşılaştırmalar her ortamda ikişer bağımsız derleme yapar.

```sh
pnpm --dir e2e/backend-nodejs-native run e2e:entries
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries --alpine
CROSSBIND_RUNNER=docker node e2e/platform-lambda/verify-project.mjs
CROSSBIND_RUNNER=docker node e2e/platform-lambda/verify-edits.mjs
node e2e/platform-fastly/reproduce.mjs
node e2e/platform-fastly/reproduce.mjs arm64
node e2e/platform-fastly/reproduce.mjs x64
node e2e/platform-quickjs/verify.mjs
node e2e/platform-quickjs/verify.mjs --linux
node e2e/platform-freebsd/vm/check-bridge.mjs
node e2e/platform-freebsd/vm/run.mjs --native
```

Godot masaüstü için [iş akışı](../../.github/workflows/test-godot-desktop.yml) doğrulanmış şablonları ve editörü indirir. Yerel derlemede `CROSSBIND_GODOT` editör yoludur. Linux x64 editörü ARM64 oyununu üretirken x64 debug eklentisini kullanır. İki ARM64 oyununu üretmek için Linux x64’te şu sırayı kullan.

```sh
(
    cd extensions/godot/test/desktop
    GODOT_ADDON_ONLY=1 node ../../../../core/crossbind/src/cli.js build -o godot -p linux -a x64 -b debug
    GODOT_DESKTOP_ARCH=arm64 node ../../../../core/crossbind/src/cli.js build -o godot -p linux,windows -b release
)
node e2e/platform-godot-ios/cli.mjs
node e2e/platform-apple/cli.mjs
node e2e/platform-pi/update.mjs
node e2e/platform-steam/run.mjs
```

TV ve saat için Android SDK, JDK ve önceki turun 16 KB test imajı gerekir. `TV_APK` ve `WEAR_APK` üretilen APK dosyalarıdır. Tarayıcılar için önceki turdaki ikili dosya yolları ve geçici profiller geçerli.

```sh
node e2e/platform-android/run.mjs tv
node e2e/platform-android/run.mjs wear
node e2e/platform-android/runtime/run.mjs tv "$TV_APK"
node e2e/platform-android/runtime/run.mjs wear "$WEAR_APK"
node e2e/platform-web/bindings/run.mjs
EXTENSION_BINDINGS=1 REBUILD_BINDINGS=1 WEB_EXT_BIN="$PWD/.chatgpt/validation/web-ext/node_modules/.bin/web-ext" node --test e2e/platform-web/firefox/firefox.test.mjs
EXTENSION_BINDINGS=1 node e2e/platform-web/headless/run.mjs chrome "$CHROME"
EXTENSION_BINDINGS=1 WEB_EXT_BIN="$PWD/.chatgpt/validation/web-ext/node_modules/.bin/web-ext" node e2e/platform-web/headless/run.mjs firefox "$FIREFOX"
```

## Beşinci tur

28 Aralık 2026 · [12 paralel görev](platform-expansion.md#beşinci-turda-görev-devri). Kaynaklar ve günlükler bu worktree’de. Bu turda commit, push veya dağıtım yapılmadı. Bulut işlevleri yerel olarak çalıştırıldı. Dördüncü turdaki Windows koşusu o dalın `9792b5caa` sürümüyle sınırlı.

| İş | Bu turda doğrulanan | Açık kalan |
|---|---|---|
| R03, R04 | [Node eklentisinin yeni giriş noktası](../../extensions/node-addon/functions/index.js) iki çıktıyı açık seçimle sunar. [Aynı proje](../../e2e/platform-lambda/project/crossbind.config.mjs) C++ başlığı ve Rust dosyasını içe aktararak önceden hazırlanmış bir eklenti olmadan iki Lambda ZIP’i ve iki Vercel dizini üretti. ARM64 ve x64 üzerinde Node 24’te Lambda ilk ve ikinci çağrı ile hatalı girdiyi, Vercel her mimaride 16 eşzamanlı isteği ve 400/405 yanıtlarını geçti. Aynı girdilerle derleme yinelendiğinde tüm dosyaların SHA-256 değerleri korundu. Önceki hazır eklenti örnekleri de geçti. | Linux GNU release ile sınırlı. İşleyici yerel ESM ve `node:` içe aktarımlarını destekler. Harici npm modülleri, hesaplanan dinamik yollar ve Edge kapsam dışında. AWS ile Vercel’e yükleme yapılmadı. |
| R01, R02 | [TypeScript tüketicilerinde](../../e2e/backend-nodejs-native/e2e/entries.mjs) macOS ARM64, Linux GNU ve Alpine ARM64 ile x64 için 40 süreç kontrolü geçti. Bun 1.4.5 iki ESM girişini çalıştırdı. Deno 2.9.10 tür hatalarını ve izinsiz FFI’yi reddetti. Uygulama dizininde `--preload` ile başlık, Rust ve Cargo modüllerini içe aktardı. | Bun’da `registerHooks` yok. Deno kayıt betiği uygulama dizini gerektiriyor. Alpine’da yalnız Bun musl kullandı. Rust Counter bildirimi `any`. |
| R05 | [Fastly derlemesi](../../e2e/platform-fastly/linux/run.mjs) Linux ARM64 ve emüle x64 içinde kaynaktan C++ ve Rust üretti. Her iki mimaride de ağsız HTTP 200, 405 ve 413 geçti. İkinci derlemede her mimari kendi Wasm SHA-256 değerini korudu. C++ her ikisinde 1.297 bayt. Rust sırasıyla 584.281 ve 584.317 bayt. | Rust ikilileri mimariler arasında, tar.gz dosyaları tekrarlar arasında değişebiliyor. Fastly üzerinde çalıştırma bekliyor. |
| R06 | [QuickJS](../../e2e/platform-quickjs/verify.mjs) macOS ve Linux ARM64’te dört C++ ve beş Rust işlevini otomatik bağladı. `Uint8Array` ile C++ byte vektörü ve Rust dilim veya vektör arasında alt görünüm, bağımsız kopya, boş veri, NUL, ayrılmış ve küçülmüş tampon, GC, iki bağlam ve imza değişimi geçti. | Ham ArrayBuffer ve diğer türde diziler reddediliyor. Sınıflar ve genel koleksiyonlar açık. |
| P01, P02 | [Başsız Firefox Nightly 162.0.1](../../e2e/platform-web/headless/run.mjs) ve web-ext 10.5.0 ile gerçek geçici arka plan eklentisi çalıştı. İki koşuda 45 saniyelik boşta bekleme sonrasında yeni başlangıç kimliği görüldü. C++ ve Rust çağrıları, UTF-8, bayt toplamı 256 ve hatalı girdi reddi doğrulandı. Chrome 161.0.8219.4 de ortak testle geçti. | Ek denetim kodu test kopyasına dahil. Kalıcı kurulum ve imza açık. |
| P04 | [VS Code 1.151.1](../../e2e/platform-vscode/verify-linux.mjs) Linux ARM64’te kurulan iki VSIX’i gerçek masaüstü Node sürecinde ve web çalışanında ikişer başlatmada sınadı. Komutla etkinleşme, açık URI, 42, −84, kesir ve taşma reddi ile tekrar etkinleşme geçti. | Web çalışanı masaüstü VS Code içindeydi. vscode.dev ve macOS editör süreci açık. |
| D03, D07 | [Android TV](../../e2e/platform-android/runtime/NativeCheck.java) API 36 ARM64 WebView 143 ve genel Android API 35 ARM64 16 KB WebView 124 üzerinde paketli sayfa, ArrayBuffer, JNI ve C++ üzerinden 42 aldı. Yanlış tip ve boyut reddedildikten sonra 510, 42 ve belge yeniden yüklendiğinde 42 geldi. İki profil de ikişer süreçte geçti. Wear APK’sı 16 KB ortamında tekrar geçti. | Test, pencereye bağlanmayan WebView kullanır. Kumanda, yerleşim, uyku, uyanma ve cihaz açık. |
| D04, D05, D08 | [Apple köprüsü](../../e2e/platform-apple/probe.mjs) kurulu Rust nightly ve rust-src ile yedi C++ ve Rust arşivi üretti. Altı imzasız ARM64 uygulama derlendi. Mac’te üç QuickJS bağlamında 1.000’er çağrı yapıldı. Ortak Swift kodu iOS 18.5’te QuickJS ve WKWebView ile iki dili çağırdı, hata sonrası düzeldi ve yeniden başladı. QuickJS iki etkinleşmede 67.651 bayt bildirdi. | watchOS arm64_32 yalnız arşiv. Üç hedefin kendi simülatörleri ve cihazları açık. |
| D09 | [Pi paketi](../../e2e/platform-pi/wayland.mjs) ağsız Debian 13 ARM64’te kuruldu. Başsız Weston 14 ve WebKitGTK 2.54.5 üzerinde 1280×720 sayfa, dört film, SIMD ve Wasm istisnaları doğrulandı. Kaldırma sonrası kullanıcı profilinin SHA-256 değeri aynı kaldı. İki kez geçti. | Gerçek Raspberry Pi, labwc oturumu ve giriş aygıtları açık. Başsız ortam GDK ve AT-SPI uyarıları verdi. |
| G01A | [bundletool kontrolü](../../e2e/platform-godot-android/splits.py) AAB’den ARM64 API 35 için ana APK, mimari, dil ve yoğunluk parçalarını çıkardı. Dört dosya 16 KB emülatörde aynı anda kuruldu. `pm path`, sertifika, içerik, ELF ve ZIP hizalama geçti. Godot C++ ve dosya için 42 döndürdü. Sabit profilin dört özeti de kurulanlarla eşleşti. API 24 x64 varyantı ayrıca denetlendi. | Test anahtarı kullanıldı. AAB minSdk 24, seçilen ARM64 dilimi 32 ve x64 dilimi 24. x64 kurulumu ve fiziksel cihaz açık. |
| G01I | [iOS sağlayıcısı](../../extensions/godot/src/ios.js) gerçek Mach-O platformunu, uygulama kimliğini, dSYM UUID’sini ve simgeyi doğrular. Boş üç izin açıklaması yalnız derleme kopyasından kaldırıldı. İmzasız arşivde App Store tüketicisinin yerel kimlik ve gizlilik kontrolleri geçti. iOS 18.5’te sınıf kaydı ve iki 42 doğrulandı. | Godot şablonunun x86_64 simülatör dilimi iOS 27’de desteklenmediği için test betiği kurulumdan önce duruyor. `boot_splash/fullsize` uyarısı, fiziksel cihaz ve imza açık. |
| G02, G05 | [Unity](../../e2e/platform-unity/player.mjs) taşınan UPM arşivini yeniden derlemeden temiz projeye ekledi. Mono ve NUnit ile iki dilde test geçti. [Cocos](../../e2e/platform-cocos/install.mjs) taşınan ZIP içinden yedi kaynağı sürüm ve SHA-256 listesiyle aldı. İki üreticide ikişer CMake döngüsü ve V8 GC geçti. | Eski Cocos ZIP’leri yeniden üretilmeli. Liste bozulmayı saptar. Yayıncı kimliği, lisanslı Player, IL2CPP, Creator ve Unreal UBT/UAT açık. |
| D11 | [FreeBSD 14.4 amd64](../../e2e/platform-freebsd/vm/run.mjs) içinde SWIG 4.4.0 Wasm ile C++ bağlama kodu üretildi. Rust 1.99.1 ile `-O` düzeyinde derlenen dinamik kütüphaneyi C programı çağırdı. Clang 19.1.7 ile release CLI 42 yazdı. Node 26.15.1 eksik eklenti, `twice(21)`, aralık hatası ve yeniden başlatma testlerini geçti. Ağsız sanal makine 11 dakika 25 saniye çalıştı ve 0 ile çıktı. Önceki çapraz derleme senaryosu da geçti. | Node-API derlemesinde QEMU süresini sınırlamak için `-O0` kullanıldı. `bridge-tools` paketinin yayımlanan sürümü yalnız Darwin’i desteklediğinden test Wasm dosyalarını doğrudan taşır. Optimize Node-API ve gerçek donanım açık. |

### Beşinci turda doğrulama

`@crossbind/extension-node-addon/functions` alt yolundaki `lambda({ handler: 'index.mjs' })` ile `vercel({ handler: 'serve.mjs' })` ayrı seçilir. [İşleyici paketleyicisi](../../extensions/node-addon/functions/handler.js) göreli dosyaları tek modülde toplar. `.h`, `.hpp` ve `.rs` içe aktarımları aynı yerel eklentiyi kullanır. [Paketleme](../../extensions/node-addon/functions/files.js) yanlış mimariyi, sembolik bağlantıları ve veri ağacının içine yazmayı reddeder. Üretilen npm arşivini ayrı tüketici dizininden yükleme kontrolü geçti. Mevcut varsayılan giriş yalnız `node-addon` çıktısını kaydeder. [İki mimariyi birlikte sınayan test](../../e2e/platform-lambda/project.test.mjs), eklentinin, veri dosyasının ve ortam değişkenlerinin yalnız kendi hedefinin paketine girdiğini doğrular.

- `pnpm --filter crossbind test --maxWorkers=2` ile 308 dosyada 4.067 test geçti, iki test atlandı. `pnpm run lint`, çekirdek bağımlılık sınırları ve ayrıca 192 JavaScript dosyasının ESLint denetimi geçti.
- macOS’ta 93 platform kontrolünün 92’si geçti. Linux glibc isteyen ZIP testi ağsız Linux x64 konteynerinde çalıştırıldı ve beş Lambda kontrolü de geçti.
- `node scripts/check-publish-hygiene.js` ile 300 paket tarandı. K1, K4 veya K5 ihlali saptanmadı. Derleme çıktısı bulunmayan 12 pakette K4 değerlendirilemedi.
- Yerel günlükler `.chatgpt/validation/` altında. Bu turdaki ana kayıtlar `r5-core.log`, `r5-platforms-final.log`, `r5-glibc-final.log`, `r5-functions-both.log`, `r5-pack.log`, `r5-lint.log` ve `r5-hygiene.log`. Hedefe özel kayıtlar arasında `freebsd-vm/guest-native-swig.log`, `freebsd-vm/cross-swig.log`, `godot-ios/r5-cli-sim-02.log`, `apple-rust/sim.log`, `vscode-linux/host-5.log` ve `pi/wayland.log` var.

### Beşinci turu tekrarlama

Worktree kökünde deponun Node sürümünü kullan. Docker ve [Node 24 imajları](../../e2e/platform-lambda/images.mjs) hazır olmalı. İlk komut C++ ve Rust kaynaklarından başlar. Sonraki iki komut önceki turdaki hazır Linux eklentilerini kullanır. Bun ve Deno için aynı eklentiler, Alpine için musl çıktıları ve Wasm örneği gerekir.

```sh
CROSSBIND_RUNNER=docker node e2e/platform-lambda/verify-project.mjs
node e2e/platform-lambda/verify.mjs
node e2e/platform-vercel/verify.mjs
pnpm --dir e2e/backend-nodejs-native run e2e:entries
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries
node e2e/backend-nodejs-native/e2e/linux-runtimes.mjs --entries --alpine
node e2e/platform-quickjs/verify.mjs
node e2e/platform-quickjs/verify.mjs --linux
```

Fastly için `--prepare` ilk indirmeyi yapar. Ardından iki mimariyi ayrı ayrı çevrimdışı çalıştır. FreeBSD’de `--native` için Docker, bsdtar ve derlenmiş köprü araçları gerekir. Bu yol, Mac’te üretilmiş FreeBSD ikililerine ihtiyaç duymaz. Pi testi için WebKitGTK, Weston ve D-Bus kurulu yerel Debian 13 ARM64 imajı gerekir.

```sh
for arch in arm64 x64
do
    node e2e/platform-fastly/linux/run.mjs "$arch" --prepare
    node e2e/platform-fastly/linux/run.mjs "$arch"
done
node e2e/platform-freebsd/vm/run.mjs --native
node e2e/platform-pi/run.mjs
node e2e/platform-pi/wayland.mjs
```

Apple hedeflerinde Xcode ve Rust nightly ile `rust-src` gerekir. Godot için önceki turdaki şablon, JDK, `BUNDLETOOL_CLASSPATH` ve release AAB hazırlığını kullan. APK üretimi ile emülatöre kurulum ayrı adımlar.

```sh
node e2e/platform-apple/probe.mjs
node e2e/platform-apple/app.mjs watchos watchsimulator appletvos appletvsimulator xros xrsimulator
node e2e/platform-apple/simulate.mjs iphonesimulator 18.5
node e2e/platform-godot-ios/cli.mjs
python3 e2e/platform-godot-android/splits.py e2e/platform-godot-android/devices/arm64-v8a.json
python3 e2e/platform-godot-android/splits.py e2e/platform-godot-android/devices/x86_64.json
```

[Tarayıcı testleri](../../e2e/platform-web/headless/run.mjs) için önce `node e2e/platform-web/bindings/run.mjs` çalıştır. `FIREFOX` ve `CHROME` mutlak test ikilisi yollarıdır. [VS Code testi](../../e2e/platform-vscode/verify-linux.mjs) Linux ve web için üretilen VSIX dosyalarını, yalıtılmış bir ekranı ve `CODE_CLI` içinde kurulu CLI yolunu bekler.

```sh
WEB_EXT_BIN="$PWD/.chatgpt/validation/web-ext/node_modules/.bin/web-ext" node e2e/platform-web/headless/run.mjs firefox "$FIREFOX"
node e2e/platform-web/headless/run.mjs chrome "$CHROME"
xvfb-run -a node e2e/platform-vscode/verify-linux.mjs "$CODE_CLI"
```

## Dördüncü tur

28 Aralık 2026 · [12 paralel görev](platform-expansion.md#dördüncü-turda-görev-devri). Godot’un Android ve iOS desteği [mevcut uzantıya](../../extensions/godot/src/output.js) eklendi. Diğer sağlayıcılar her örneğin kendi `crossbind.config` dosyasında kayıtlı. Komutları belirtilen örnekte çalıştır. Yeni çıktı adları başka projelerde kendiliğinden etkinleşmez.

| İş | Bu turda doğrulanan | Açık kalan |
|---|---|---|
| D11 | [Ağsız FreeBSD 14.4 amd64 sanal makinesi](../../e2e/platform-freebsd/vm/run.mjs) içinde Clang 19.1.7 ve CMake 3.31.12 ile `crossbind build -p host` hem CLI hem Node-API eklentisi üretti. İlk denemede bağlayıcı statik kaydı atladı. [Köprü arşivine](../../e2e/platform-freebsd/vm/host.config.mjs) alınca CLI 42 yazdı. Node 26.15.1 ile eksik dosya, `twice(21)`, aralık hatası ve tekrar başlatma geçti. Kayıt `.chatgpt/validation/freebsd-vm/native.log`. | SWIG kaynağı Mac’te üretildi. QEMU’da C++ için `-O0` kullanıldı. Rust çapraz derlenip FreeBSD’de çalıştırıldı. Yerel SWIG, Rust ve optimize derleme açık. |
| G01L, G01W | Ortak sağlayıcı değiştikten sonra Linux ve Windows x64 release paketleri tekrar üretildi. İki PCK artık mobil etiketleri içeriyor. Windows DLL’inde yeni bağlama zaman damgası var. Değişmeyen girdilerle ikinci komut iki önbelleği de kullandı ve altı SHA-256 değeri korundu. Linux oyunu Steam önizleme arşivinden çalıştı. | Yeni Windows oyunu bu turda yalnız dışa aktarıldı. Önceki Windows çalışma kanıtı ikinci turda. |
| G01A | [Android sağlayıcısı](../../extensions/godot/src/android.js) aynı projeden API 24, ARM64 ve x86_64 için debug APK, release APK ve AAB üretti. JDK 17, SDK Build Tools, bundletool 1.18.3, ELF, imza, ZIP içeriği, 16 KB hizalama ve Google Play dosya koşulları geçti. İmzasız çıktının SHA-256 özeti önbelleğe girdi. İmzalama her çalıştırmada yenileniyor. Android 15 API 35 ARM64 üzerinde 16 KB sayfalı genel emülatörde debug ve release APK’ları her iki çağrıda 42 döndürdü. Release için ilk ekran beklemesi zaman aşımına uğradı. Temiz kurulumdan sonra soğuk başlatma da geçti. Varsayılan Docker derleyicisiyle yalnız ARM64 seçilen ek bir debug APK’sı üretildi ve içeriği denetlendi. | Örnekte test anahtarı kullanıldı. Fiziksel cihaz ve gerçek mağaza işlemi yapılmadı. |
| G01I | [iOS sağlayıcısı](../../extensions/godot/src/ios.js) ile imzasız arm64 cihaz arşivi ve x86_64 simülatör uygulaması üretildi. Cihaz ve simülatör arşivleri bir XCFramework içinde. İki temiz CLI derlemesinin dağıtılan uygulamaları iOS 18.5 üzerinde sınıf kaydı, `add=42` ve `read_data=42` ile geçti. İkinci kayıt `.chatgpt/validation/godot-ios/cli-sim-02.log`. Derleme yinelendiğinde her iki uygulamanın çalıştırılabilir dosyası ve PCK verisinin dört SHA-256 değeri korundu. Değişmeyen girdilerle sonraki komut önbelleği kullandı. | Godot 4.6.1 motorunun simülatör kütüphanesinde arm64 yok. iOS 27’nin yalnız arm64 çalışma ortamı, fiziksel cihaz, imza ve mağaza açık. |
| R01, R02 | Bun 1.4.5 ve Deno 2.9.10 için glibc ve Alpine üzerinde ARM64 ve emüle x64 ile 36 konteyner kontrolü geçti. Bun musl yükledi. Deno’nun Alpine imajında gerçek süreç glibc kullandı. [Windows x64 ve ARM64 testlerinde](https://github.com/crossbind/crossbind/actions/runs/52188550579) Bun ve Deno C++ ve Rust eklentilerini yükledi. Native modül ikinci çalışanı reddetti. Wasm iki bağlamda çalıştı. FFI izni, kapanış ve tekrar yükleme geçti. | Deno musl, Windows ağ paylaşımı ve farklı sürücüler arasında geçiş sınanmadı. |
| R03, R04 | [Lambda](../../e2e/platform-lambda/crossbind.config.mjs) ve [Vercel](../../e2e/platform-vercel/crossbind.config.mjs) yerel sağlayıcıları Linux GNU eklentilerini kullandı. ARM64 ve x64’te Node 24 ile Lambda’da ilk ve ikinci istek, Vercel’de 16 eşzamanlı istek ve hatalı istekler geçti. | Canlı ortam ve hizmet sınırları |
| R05 | Fastly arşivlerini Mac ARM64 üretti. C++ ve Rust için HTTP 200, 405 ve 413 yanıtları Mac ARM64 ve ağsız Linux ARM64 ve x64 konteynerlerinde geçti. Linux ARM64 Viceroy 0.23.0, glibc 2.38 istedi. Debian 12 çalışmadı, Debian 13 geçti. | Linux üzerinde derleme, macOS x64 ve canlı hizmet |
| R06 | [QuickJS](../../e2e/platform-quickjs/verify.mjs) için Clang AST ve Rust imza çözümleyicisi iki C++ ve üç Rust işlevini otomatik bağladı. macOS ARM64 ve Linux GNU ARM64 üzerinde sayı, UTF-8, NUL, istisna, iki bağlam, önbellek ve değişen imzalar doğrulandı. Linux programı salt okunur ve ağsız konteynerde çalıştı. | Otomatik üretim release profiliyle, senkron serbest işlevlerle, 32 bit tamsayılarla ve metinle sınırlı. Sınıflar ve koleksiyonlar açık. |
| P01, P02, P03 | [Chrome for Testing](../../e2e/platform-web/headless/run.mjs) 161.0.8219.4 gerçek MV3 servis çalışanını 45 saniye sonra farklı kimlikle yeniden başlattı. İki çalıştırmada da C++, Rust, bayt, metin ve hata iletimi geçti. Firefox Nightly 162.0.1 Gecko’da aynı modüller, Safari’nin imzasız iki paketinde çalışanlar macOS JavaScriptCore’da sınandı. | Firefox ve Safari mesaj kanalları taklit edildi. Gerçek eklenti kurulumu ve imza açık. Chrome ilk açılışında bir zaman aşımından sonra yerel sayfa gecikmesiyle test tekrar geçti. |
| P04, P05, P06 | VSIX web ve masaüstü paketleri ayrı üretildi. VS Code 1.121.0 CLI paketi yalıtılmış dizine kurup kaldırdı. Code Helper (Plugin) Node modunda native işlev 42 verdi. Figma ve Obsidian çıktıları kendi adlarıyla seçildi ve resmi tür bildirimlerine karşı denetlendi. | VS Code çalışma alanı taklit edildi, web için Node worker kullanıldı. Gerçek Figma ve Obsidian açık. |
| D03, D07 | Android TV API 36 ARM64’te Leanback, WebView 143 mesaj özellikleri ve JNI iki süreçte geçti. Wear OS 4 API 33 ARM64 saat imajında 384×384 yuvarlak ekran sistemden doğrulandı. Hermes, JNI, taşma ve hatalı girişler iki süreçte geçti. Bu iki cihaz imajında sayfalar 4 KB idi. Genel Android 15 emülatöründe iki APK ayrıca ikişer süreçte 16.384 bayt sayfa boyutu bildirdi. | WebView üzerinden uçtan uca mesaj aktarımı, kumanda, görsel yerleşim, uyku, uyanma ve donanım |
| D04, D05, D08 | Altı imzasız uygulama derlendi. Aynı kaynaklardan iOS 18.5 ARM64’te SwiftUI ve QuickJS ile WKWebView başlatma, yeniden başlatma, hatadan dönüş ve arka plandan geri gelme için beş sonuç alındı. QuickJS aynı süreçte iki etkinleşmede 67.608 bayt bildirdi. | watchOS, tvOS ve visionOS çalışma ortamları kurulu değil. iOS sonuçları yalnız ortak köprüyü doğrular. |
| G02, G03, G05 | [Unity](../../e2e/platform-unity/player.mjs) paketi ve Player projesi üretildi. C# kodu Unity 6000.3.11f1 derlemelerine karşı derlendi, Mono çağrıları geçti. Unreal için ZIP paketinden çıkarılan C++ ve Rust DLL’leri bağımsız programda Windows x64 üzerinde çalıştı. Cocos 3.8.7 paketinden iki dilde derleme ve V8 üzerinde GC denemeleri geçti. | Lisanslı Unity editörü, Player ve IL2CPP, Unreal UBT/UAT, gerçek oyun ve Creator içinde JSB |
| G04, G06, D10, D09 | [Defold](../../e2e/platform-defold/game/crossbind.config.mjs) ile üretilen iki uzantı Bob ve gerçek Lua oyununda geçti. [Steam paketleyicisi](../../e2e/platform-steam/run.mjs) Linux Godot oyununu Preview VDF ile arşivledi. Paket ağsız Debian x64 ortamında iki kez 42 döndürdü. Pi Debian paketi tekrar denetlendi. | Extender, SteamCMD, Steam Deck ve Pi donanımı |

### Dördüncü turda doğrulama

Windows denemelerinde yalnız `test/platforms/windows-runtimes` dalının dosyaları kullanıldı. [İş akışı](../../.github/workflows/test-platform-windows.yml) bir Linux derlemesinden sonra Windows x64 ve ARM64 işlerini paralel çalıştırır. Unreal için hazırlanan Win64 DLL’lerini x64 işindeki bağımsız program yükler.

| GitHub Actions | Sonuç | Değişiklik |
|---|---|---|
| [5624b59a8](https://github.com/crossbind/crossbind/actions/runs/52185668722) | Native ve Wasm üretildi. Docker içinden çalıştırıcının özel dizinindeki `windows.sh` okunamadı. | [Win64 derleyicisi](../../e2e/platform-unreal/run.mjs) Linux’ta derlemeyi başlatan kullanıcıyla çalışır. Dizin izinleri korundu. |
| [75ed4da25](https://github.com/crossbind/crossbind/actions/runs/52186597484) | İki DLL ve her iki mimaride Bun ile Deno native testleri geçti. Deno, WasmFS sürücü harfini klasör gibi arayınca okuma iznini reddetti. | [Node uzantısı](../../extensions/node/node.cpp) Windows birimini WasmFS köküne bağlar. Deno’nun okuma kapsamı değişmedi. |
| [1ab271924](https://github.com/crossbind/crossbind/actions/runs/52187695698) | Bun iki mimaride de çalışma dizinini buldu. Testin karşılaştırma için açtığı dosya URL’sinde `ENOENT` oluştu. | [Karşılaştırma](../../e2e/backend-nodejs-native/e2e/runtime-worker.mjs) yerel dosya yolunu kullanır. Dizin kontrolü macOS ve Linux’ta da çalışır. |
| [9792b5caa](https://github.com/crossbind/crossbind/actions/runs/52188550579) | **3 iş de geçti.** Linux’ta derleme, [Windows x64](https://github.com/crossbind/crossbind/actions/runs/52188550579/job/161383810377) ve [Windows ARM64](https://github.com/crossbind/crossbind/actions/runs/52188550579/job/161383810436) üzerinde Bun 1.4.5 ve Deno 2.9.10. Her iki Win64 DLL’i x64’te geçti. | Bun alt dizinden aynı dosyayı WasmFS ve doğrudan okudu. Deno, sürücü kökünden sınırlı okuma izniyle ve Wasm için FFI kapalıyken geçti. |

Yeni Wasm çıktısıyla macOS ARM64’te Bun ve Deno, Linux ve Alpine’da 36 konteyner testi geçti. Node’da Türkçe karakter ve boşluk içeren çalışma dizininden göreli dosya okuma, `/memfs` ve tekrar yükleme geçti. Modül kancalarının iki üretim ve beş geliştirme testi ESM ve CommonJS girişlerini, önbelleği ve kaynak değişikliklerini kapsadı.

İlk gönderim sırasında üç test 5 saniyeyi aştı. `VITEST_MAX_WORKERS=2` ile süre sınırları ve kancalar değişmeden dokuz paketin testleri geçti. Diğer değişiklikler yalnız worktree’de.

Aşağıdaki komutlar bu worktree’nin kurulu araçlarını ve önceki turda üretilen eklentileri kullanır. Sunucu paketleri için Linux GNU eklentileri, web deneyleri için W0 bağlamaları, Steam için G01L oyunu hazır olmalı. Mobil uygulamalar için ayrı editör kopyaları ve şablonlar gerekir. Dağıtım yapılmaz.

```sh
TOOLS="$PWD/.chatgpt/validation"
export PATH="$HOME/.vite-plus/js_runtime/node/$(cat .nvmrc)/bin:$TOOLS/webos/node_modules/.bin:$PATH"
export PATH="$TOOLS/deno:$PATH" DENO_DIR="$TOOLS/deno/cache" DENO_NO_UPDATE_CHECK=1
pnpm --filter @crossbind/example-backend-nodejs-wasm run build
node e2e/backend-nodejs-native/e2e/host-runtimes.mjs
pnpm --dir e2e/backend-nodejs-import-hooks run build
pnpm --dir e2e/backend-nodejs-import-hooks run e2e:prod
pnpm --dir e2e/backend-nodejs-import-hooks run e2e:dev
pnpm --dir e2e/backend-nodejs-native run e2e:alpine-runtimes
pnpm --dir e2e/backend-nodejs-native run e2e:linux-runtimes
node e2e/platform-quickjs/verify.mjs
node e2e/platform-quickjs/verify.mjs --linux
node e2e/platform-freebsd/build.mjs --cross
node e2e/platform-freebsd/vm/run.mjs --native
node e2e/platform-lambda/verify.mjs
node e2e/platform-vercel/verify.mjs
node e2e/platform-fastly/verify.mjs
node e2e/platform-vscode/package.mjs
node e2e/platform-vscode/verify-macos.mjs
node e2e/platform-apple/simulate.mjs iphonesimulator 18.5
node e2e/platform-godot-ios/cli.mjs
node e2e/platform-steam/run.mjs --play
for output in unity unreal cocos; do
  (cd "e2e/platform-$output" && ../../node_modules/.bin/crossbind build -o "$output")
done
RUSTUP_HOME="${RUSTUP_HOME:-$HOME/.rustup}" CARGO_HOME="${CARGO_HOME:-$HOME/.cargo}" \
  HOME="$TOOLS/webos/home" WEB_EXT_BIN="$TOOLS/web-ext/node_modules/.bin/web-ext" TV_BINDINGS=1 \
  node --test --test-concurrency=3 "e2e/platform-*/**/*.test.mjs" e2e/platform-apple/check.mjs
```

Son değişikliklerle `pnpm --filter crossbind test --maxWorkers=2` ve gönderim öncesi kontrollerinde 308 dosyada 4.060 test geçti, iki test atlandı. SIGINT için üç `MaxListenersExceededWarning` ve paket giriş noktasıyla ilgili `DEP0151` uyarısı devam etti. `pnpm run lint`, değişen JavaScript dosyaları, çekirdek sınırı ve `git diff --check` geçti. npm varsayılan önbelleğe yazamayınca `npm_config_cache="$PWD/.chatgpt/validation/npm-cache" node scripts/check-publish-hygiene.js` ile 300 pakette ihlal bulunmadı. Derlenmemiş 12 paket için K4 kontrolü yapılamadı. Godot uzantısının 160 dosyalı kuru paketleme denemesinde iki mobil sağlayıcı ve yardımcıları bulundu. Test, imza veya dağıtım ikilisi çıkmadı.

Genişletilmiş platform testlerinde macOS’ta 81 kontrol geçti. Linux glibc gerektiren tek senaryo Linux x64’te kendi dosyasındaki beş kontrolle birlikte geçti. İzole webOS çalışmasında `HOME` değiştiğinde Rust sürümü bulunamadı. Yukarıdaki komut `RUSTUP_HOME` ve `CARGO_HOME` değerlerini korur.

İki Godot projesinde `crossbind doctor` geçti. [Android komutları](#üçüncü-turu-yeniden-çalıştırma) artık mobil CLI örneğini kullanır. iOS başlatma testinde `IOS_RUN` için doğrudan `cli-*/dist/Probe.ios-simulator.app` kullanılabilir.

## Üçüncü tur

28 Aralık 2026 · [On iki eşzamanlı görev](platform-expansion.md#üçüncü-turda-görev-devri). İlk iki turda bekleyen sekiz hedefin hepsinde artık kaynak ve test var. Tablo, çalıştırılan ortamı ve sıradaki kabul koşullarını ayrı gösteriyor. Üçüncü turda mobil Godot örnekleri masaüstü sağlayıcısından ayrı derlendi. Dördüncü turda bu yol CLI’ye bağlandı.

| İş | Sorumlu | Gözlenen sonuç | Kalan kabul testi |
|---|---|---|---|
| D11 | L ve ana ajan | [FreeBSD dış platformu](../../e2e/platform-freebsd/build.mjs) C++ CLI ve Node-API modülünü Clang ile çapraz derledi. [FreeBSD 14.4 amd64](https://download.freebsd.org/releases/ISO-IMAGES/14.4/) sanal makinesinde program 42 döndürdü. Node 26.15.1 modülü yükledi, eksik eklenti, hatalı değer ve yeniden başlatma sınandı. Rust 1.99.1 `x86_64-unknown-freebsd` arşivi ayrı bağlandı. Sayı, UTF-8, NUL ve tampon iadesi geçti. | FreeBSD üzerinde yerel Clang/CMake ve `-p host` derlemesi. Varsayılan sekiz platform değişmedi. |
| D06 | K | [HarmonyOS](../../e2e/platform-harmony/run.mjs) için CMake, ArkTS örneği ve iki tip bildirimi eklendi. macOS arm64’te C++ ve Rust için gerçek Node-API 7 modülleri iki süreçte sınandı. OHOS ARM64 Rust arşivinin üç C sembolü denetlendi. | Huawei SDK, ArkTS derleyicisi, hedef `.so`, HAP, cihaz ve imza. Node denemesi yalnızca TypeScript alt kümesini çalıştırdı. |
| P07 | G | [Photoshop örneğinin](../../e2e/platform-uxp/run.mjs) C++ ve Rust kodu tek Node-API modülünde çalıştı. 256 tekrar, gömülü NUL, UTF-8, istisna sonrası iade ve geçersiz SDK yolu denetlendi. | [Adobe Hybrid SDK](https://developer.adobe.com/uxp/guides/how-to/hybrid-plugins/build) ve Photoshop kurulu değil. UXP API derlemesi, `.uxpaddon`, `.ccx` ve dağıtım imzaları açık. |
| G01A | C ve F | [Godot Android](../../e2e/platform-godot-android/export.mjs) API 24 için arm64-v8a ve x86_64 kütüphaneleriyle debug APK ve release AAB üretti. Android 16 arm64 emülatöründe GDScript’in C++ çağrısı ve paket dosyasından okuma 42 döndürdü. `bundletool validate`, imza, 16 KB hizalama ve Google Play tüketicisinin çevrimdışı dosya koşulları geçti. Şablondaki eksik simge kaydı geri eklendi. Son APK’da AAPT2 35 ve 37 denetimi, iki dışa aktarmada Godot hata günlüğü temiz. | Gerçek cihaz, 16 KB çalışma ortamı ve mağaza imzası |
| G01I | E ve ana ajan | [Godot iOS](../../e2e/platform-godot-ios/build.mjs) ile arm64 cihaz arşivi ve x86_64 simülatör uygulaması imzasız derlendi. XCFramework cihazda arm64, simülatörde arm64 ve x86_64 içeriyor. Godot 4.6.1 şablonunda simülatör için bildirilen iki mimariden yalnız x86_64 gerçek `libgodot.a` içinde var. [iOS 18.5 testi](../../e2e/platform-godot-ios/simulate.mjs) aynı simülatördeki iki çalıştırmada ve temiz simülatördeki üçüncü çalıştırmada sınıf kaydını ve iki ayrı 42 sonucunu doğruladı. | Fiziksel cihaz, imza, App Store dosya kontrolü, arm64 simülatör şablonu ve Xcode’un uyardığı boş izin açıklamaları |
| G03 | D | [Unreal](../../e2e/platform-unreal/run.mjs) eklentisi iki gerçek Win64 DLL’iyle paketlendi. PE mimarisi, bağımlılıklar, üç C sembolü ve ZIP içeriği doğrulandı. Aynı C++ sarmalayıcı macOS arm64 üzerinde iki üreticiyi çağırdı. | Windows yürütme, Unreal SDK, MSVC, UBT/UAT ve paketli oyunda çağrı |
| G04 | B | [Defold 1.14.2](../../e2e/platform-defold/run.mjs) ve Bob ile macOS arm64 üzerinde gerçek oyun, yerel başsız motor ve Lua betiği iki üretici için ikişer kez geçti. Girdi hataları, sınır değerleri, UTF-8 ve sahiplik sınandı. | Extender ile derleme ve ürün entegrasyonu. Buluta kaynak gönderilmedi. |
| G05 | H | [Cocos 3.8.7](../../e2e/platform-cocos/run.mjs) ve V8 11.6.189.22 başlıklarıyla JSB arşivi üretildi. İkinci CMake çalıştırmasında tek kayıt kaldı. TypeScript → Node V8 → C++ ve Rust yolu, GC, koparılmış tamponlar ve 1.000 kopya geçti. | Creator oyununun içindeki gerçek JSB çağrısı |
| D03, D07 | F | [Android instrumentasyonu](../../e2e/platform-android/runtime/run.mjs) için AOSP API 36 arm64, 4 KB sayfalı izole emülatör kullanıldı. TV paketinin DEX → JNI çağrısı ve WebView 133 mesaj özellikleri doğrulandı. Saat örneğinde eksik `HybridData$Destructor` sınıfı, Hermes ve fbjni Java kodu pakete eklenince düzeldi. APK’da JNI → Hermes → C++, çalışanı yeniden başlatma, sayaç sınırı ve hatalı girdi geçti. Saatin APK ve AAB dosyalarında onar ELF denetlendi. TV ve saat instrumentasyonları ikişer kez geçti. İki AAB de `bundletool validate` ve `PAGE_ALIGNMENT_16K` kontrolünü geçti. | TV ve saat sistem imajları, kumanda, yuvarlak ekran, uyku ve uyanma |
| D05, D08 | I | [Swift → QuickJS → C++](../../e2e/platform-apple/engine.c) macOS üzerinde üç ayrı bağlamda hatadan döndü ve 1.000’er çağrıyı geçti. QuickJS’in bildirdiği kullanım 67.512 bayttan 67.608 bayta çıktı. watchOS ve tvOS cihaz ve simülatör derlemeleri geçti. | Saat ve TV üzerindeki bellek, gerçek yaşam döngüsü, JSI ve kumanda |
| R01, R02 | A | [Bun 1.4.5 ve Deno 2.9.10](../../e2e/backend-nodejs-native/e2e/linux-runtimes.mjs) Linux glibc arm64 ve emüle x64’te ağsız 18 konteyner çağrısını geçti. İkinci native çalışan reddedildi. Wasm çalışanı, yeniden yükleme, dosya bazında FFI ve izin reddi doğrulandı. | Fiziksel x64, musl ve Windows |
| R05 | J | [Fastly sağlayıcısı](../../extensions/fastly/index.js) proje içinde sözleşme 13 ile çalıştı. CLI iki ayrı `wasm32-wasip1` çıktısı üretti. C++ 1.370, Rust 586.237 bayt. İkisi de yerel HTTP 200, 405 ve 413 sınamalarını geçti. Değişikliksiz C++ derlemesi dosyayı korudu, kaynak değişince içerik değişti. | Mac arm64, LLVM ve Rust 1.99.1 ile sınandı. Canlı Fastly dağıtımı ve otomatik JS bağlamaları açık. |

Genişletilmiş platform testlerinin 63’ü macOS üzerinde geçti. Atlanan tek glibc senaryosu [Linux’ta](../../e2e/platform-lambda/package.test.mjs) ayrı çalıştı ve beş testin tamamı geçti. Ortak [QuickJS kaynağı](../../e2e/platform-quickjs/source.mjs) ile macOS ve Linux arm64 üzerinde C++ ve Rust denemeleri yeniden geçti. FreeBSD sanal makinesi iki kez başarıyla kapandı. Fastly değişikliğinden sonra mevcut WASI P3 komutu, çevrimdışı npm kurulumu ve lisansları, Wasmtime ile Spin HTTP örnekleri yeniden geçti. `pnpm run lint`, değişen JavaScript dosyaları için ESLint ve çekirdek sınır kontrolü geçti. Yüksek eşzamanlı yük sırasında `pnpm --filter crossbind test --maxWorkers=2 --testTimeout=30000` ile 306 dosyada 4.039 test geçti, iki test atlandı. Önceki turda da görülen üç `MaxListenersExceededWarning` uyarısı sürdü.

### Üçüncü turu yeniden çalıştırma

Komutları worktree kökünden çalıştır. Önceki turlardaki Darwin ve Linux dosyaları kullanılır. [FreeBSD testi](../../e2e/platform-freebsd/vm/run.mjs) LLVM, Rust 1.99.1, bsdtar ve Docker gerektirir. [Resmî CD](https://download.freebsd.org/releases/ISO-IMAGES/14.4/CHECKSUM.SHA256-FreeBSD-14.4-RELEASE-amd64) ile [Node paketlerinin](../../e2e/platform-freebsd/vm/packages.json) SHA-256 özetleri kontrol edilir. Kopya CD yalnız test çıktıları ve doğrulama için gereken dosyalarla çalışır. Konuk ağ bağlantısı açmaz.

```sh
pnpm --dir e2e/backend-nodejs-native run e2e:linux-runtimes
node e2e/platform-fastly/build.mjs -p fastly -o fastly-cpp
node e2e/platform-fastly/build.mjs -p fastly -o fastly-rust
node e2e/platform-fastly/verify.mjs
node e2e/platform-freebsd/build.mjs --cross
node e2e/platform-freebsd/vm/run.mjs
node e2e/platform-harmony/run.mjs
node e2e/platform-uxp/run.mjs
node e2e/platform-unreal/run.mjs
JAVA_HOME=/opt/homebrew/opt/openjdk/libexec/openjdk.jdk/Contents/Home node e2e/platform-defold/run.mjs
node --expose-gc e2e/platform-cocos/run.mjs .chatgpt/validation/cocos/cocos-engine-3.8.7 .chatgpt/validation/cocos/external/mac/include/v8 /opt/homebrew/opt/boost/include
node --test e2e/platform-apple/check.mjs
node e2e/platform-apple/app.mjs
```

Mobil Godot örnekleri için macOS debug kütüphanesini [masaüstü komutuyla](#godot-ve-github-actions) hazırla. Godot 4.6.1 editörü ile resmi dışa aktarma şablonları bu makinede platforma göre ayrı klasörlerde duruyor. Android için JDK 17, NDK 30, SDK Build Tools 35 ve bundletool 1.18.3 bağımlılıkları gerekli. Deneme anahtarını bu örnek kendi dizininde oluşturur.

```sh
(
  set -e
  TOOLS="$PWD/.chatgpt/validation/godot-android"
  PROJECT="$PWD/extensions/godot/test/desktop"
  export CROSSBIND_GODOT="$TOOLS/Godot.app/Contents/MacOS/Godot"
  export ANDROID_HOME="$TOOLS/sdk" CROSSBIND_RUNNER=local
  export JAVA_HOME=$(/usr/libexec/java_home -v 17)
  export BUNDLETOOL_CLASSPATH="$TOOLS/bundletool/*"
  export GODOT_EDITOR_LIBRARY="$PROJECT/.crossbind/build/distribution/godot/darwin-arm64/debug/mt/libcrossbind.dylib"
  node e2e/platform-godot-android/export.mjs
  node e2e/platform-godot-android/export.mjs --release
)
CROSSBIND_GODOT="$PWD/.chatgpt/validation/godot-ios/Godot.app/Contents/MacOS/Godot" node e2e/platform-godot-ios/build.mjs --export
```

iOS simülatörüne giden uygulama [GDScript sonuçlarını](../../e2e/platform-godot-ios/main.gd) kendi veri dizininde JSON olarak yazar. Test yeni bir sonuç dosyası arar. Yalnız uygulama dosyaları değiştiyse `--export` sonrasına doğrulanmış XCFramework yolunu vererek C++ derlemesini tekrar kullanabilirsin. Bu turda `.chatgpt/validation/godot-ios/run-i0gkmr/Crossbind.xcframework` kullanıldı ve son iki Xcode ürünü `.chatgpt/validation/godot-ios/run-tI1jzH/` içine çıktı. Gerçek başlatma kayıtları `.chatgpt/validation/godot-ios/` altında `result-sim.log`, `result-relaunch.log` ve `clean-sim.log` dosyalarında. Android için son kayıt `.chatgpt/validation/android-runtime/godot-xml.log`.

Yerel ARM Mac’te iOS 18.5 hem arm64 hem x86_64 uygulamaları çalıştırabiliyor. iOS 27.0 yalnız arm64 bildiriyor. Uzun worktree yoluyla oluşturulan cihaz setleri `launchd_sim` hatası verdi. Xcode’un yalnızca yeniden oluşturulabilir simülatör önbelleği için kısa geçici yol kullanıldı. Kaynak, uygulama, arşiv ve sonuç kayıtları worktree’de kalır. `IOS_RUN` değişkenine derlemenin yazdığı `run-*` dizinini ver. Komut kendisinin oluşturduğu cihazı sonunda kapatır ve siler.

```sh
(
  set -e
  devices=$(mktemp -d /private/tmp/cb-boot.XXXXXXXX)
  udid=$(xcrun simctl --set "$devices" create crossbind_Godot_iOS com.apple.CoreSimulator.SimDeviceType.iPhone-16 com.apple.CoreSimulator.SimRuntime.iOS-18-5)
  trap 'xcrun simctl --set "$devices" shutdown "$udid" && xcrun simctl --set "$devices" delete "$udid"' EXIT
  xcrun simctl --set "$devices" boot "$udid" --arch=arm64
  xcrun simctl --set "$devices" bootstatus "$udid"
  node e2e/platform-godot-ios/simulate.mjs "$IOS_RUN" "$devices" "$udid"
)
```

TV ve saat instrumentasyonunda `ANDROID_SERIAL` yalnız ayrılmış `crossbind_runtime` emülatörünü seçer. `node e2e/platform-android/runtime/run.mjs tv "$TV_APK"` ve `node e2e/platform-android/runtime/run.mjs wear "$WEAR_APK"` komutları için aşağıdaki Android derlemelerinin yazdığı debug APK yollarını kullan. Ayrı test APK’sı, cihazda yüklü örneğin kendi sınıflarını çağırır. Bu turdaki geçerli çıktı dizinleri `e2e/platform-android/dist/tv-LVgmpz` ve `e2e/platform-android/dist/wear-MnzXgM`. Önceki `wear-xOBITL` çıktısında fbjni sınıfları eksik. Gradle 9.8.1 ve AGP 9.4.1 ile AndroidX annotation 1.8.1 sabitlendi. Yerel SDK’nın AAPT2 aracı için AGP’nin deneysel yol seçeneği kullanıldı.

## İkinci tur

28 Aralık 2026 · [İkinci turdaki devirler](platform-expansion.md#ikinci-turda-görev-devri). İki turda 33 teslim kaleminden 25’inde uygulama veya örnek çalışması başladı. O turda bekleyen sekiz iş HarmonyOS (D06), FreeBSD (D11), Adobe (P07), mobil Godot (G01A ve G01I), Unreal (G03), Defold (G04) ve Cocos (G05). Denemelerin kapsamı ve her hedefte kalan kabul koşulları ayrı gösterildi.

| İş | Sorumlu | Doğrulanan sonuç | Açık kontrol |
|---|---|---|---|
| G01L, G01W | C ve ana ajan | [Godot projesi](../../extensions/godot/test/desktop/crossbind.config.js) artık Linux ve Windows x64 oyunlarını ayrı dizinlere çıkarıyor. İki paket de kendi çalıştırılabilir dosyasını, GDExtension ve PCK verisini taşıyor. Linux ve Windows x64 üzerinde [debug ve release oyunları](https://github.com/crossbind/crossbind/actions/runs/52179462102) proje dışında çalıştı. C++ çağrısı ve paket verisi her seferinde 42 döndürdü. | Windows paketini Linux editörü üretti. Windows editörüyle dışa aktarma ve ARM64 ayrı işler. |
| G06, D10 | D | [Başlatıcı](../../e2e/platform-steam/deck.mjs) gerçek Linux oyununu yeni depot konumundan başlattı. CLI, sahte serviste yükleme ve yayınlama, BuildID, dal ve [bekleyen onay](https://partner.steamgames.com/doc/webapi/isteamapps#SetAppBuildLive) akışlarını test etti. | Steam Deck donanımı, SteamCMD, gerçek BuildID ve yayın. Canlı işlem yok. |
| R02 | A | [Deno 2.9.10](https://github.com/denoland/deno/releases/tag/v2.9.10) aynı Darwin arm64 eklentisinde yalnız dosyaya verilen FFI izniyle C++ ve Rust çağırdı. İzin yokken beklenen hata, FFI kapalıyken Wasm matris sonucu alındı. | Linux ve Windows |
| R04 | J | [Vercel Build Output API v3](https://vercel.com/docs/build-output-api/configuration) için `dist/{arm64,x64}/.vercel/output` üretildi. Taşınmış pakette Linux Node 24 her mimaride 16 eşzamanlı HTTP isteğini ve 400/405 yanıtlarını geçti. R03 yerel Lambda testi de iki mimaride tekrar geçti. | Vercel ortamındaki dağıtım ve hizmet sınırları |
| R05 | J ve ana ajan | [Fastly denemesi](../../e2e/platform-fastly/verify.mjs) C++ ve Rust için ayrı Compute arşivleri üretti. Fastly CLI 18.0.0 ve Viceroy 0.23.0 ile iki kez yerel HTTP testleri geçti. Boş, ikili ve 4096 baytlık gövdeler ile 405 ve 413 yanıtları sınandı. Mevcut WASI komut ve HTTP örnekleri Wasmtime 47.0.2 ve Spin 4.2.2 ile tekrar geçti. | Araçlar Darwin arm64 ve Rust 1.99.1’e sabit. Ortak sağlayıcı ve canlı Fastly çalıştırması açık. |
| R06 | G | [QuickJS 2026-06-04](https://bellard.org/quickjs/) kaynağı [SHA-256 ile](https://lists.buildroot.org/pipermail/buildroot/2026-August/807876.html) doğrulandı. macOS ve Linux arm64 üzerinde C++ ve Rust için ikişer JS bağlamında sayı, UTF-8, NUL, hatalar, GC ve tampon iadesi geçti. | Elle yazılmış C modülü. Otomatik bağlama açık. |
| G02 | G | [Unity paketi](../../e2e/platform-unity/run.mjs) `dist/dev.crossbind.abi-probe-0.1.0.tgz` olarak üretildi. Paketten açılan ve yerel deneme için ad hoc imzalanan macOS arm64 kütüphaneleri Unity 6000.3.11f1’in Mono ve NUnit araçlarıyla C# üzerinden çağrıldı. C++ ve Rust için 64 bit değerler, UTF-8, NUL ve hata testleri geçti. | Lisanslı editör, bağımsız Player ve IL2CPP |
| W0 | B | [Çevrimdışı yükleyici](../../e2e/platform-web/bindings/run.mjs) C++ başlığından ve Rust kaynağından üretilmiş `wasm32/st` bağlamalarını kullandı. Node çalışanında DOM, ağ ve ikinci çalışan olmadan baytlar, metin, hata ve OPFS reddi geçti. İlk derleme Docker beklemesiyle 153,67 sn, aynı girdilerle tekrar 1,49 sn, tek Rust değişikliğiyle 10,28 sn sürdü. | Tarayıcıda OPFS ve içe aktarma başına JS sarmalayıcıları |
| P01, P02 | H | Firefox arka plan betiği ortak kaynaktan üretildi. `web-ext 10.5.0` lint ve build geçti. Kaynak ZIP’inden üretilen Wasm ve kurulacak ZIP’teki dosyalar birebir eşleşti. Chrome ve Firefox’un ileti testleri Node VM içinde geçti. | Gerçek tarayıcı başlatmaları ve imza |
| P03 | Ana ajan | [Safari paketleyicisi](https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari) ve Xcode 27.3 imzasız macOS ve iOS uygulamalarını derledi. Her iki uzantıda paket kimliği, kaynaklar, simge boyutları ve Wasm çağrısı doğrulandı. | Safari içinde yükleme ve çalışma, cihaz imzası |
| P04 | A | [VSIX üreticisi](../../e2e/platform-vscode/package.mjs) ile macOS arm64 ve web ayrı paketlendi. VS Code API’sini taklit eden testte sanal dosyadan alınan aynı girdiler Rust native ve C++ Wasm ile eşleşti. | Masaüstü ve web uzantı süreçleri |
| P05, P06 | K | Figma seçim sayacı ve Obsidian dosya sayacı gömülü C++ Wasm ile çalıştı. İzole Node VM içinde bozuk ileti, yanıt sırası, kapanış, yeniden yükleme ve salt okunur kasa denetlendi. | Gerçek Figma ve Obsidian. Figma kimliği örnek. |
| D01, D02 | I | [Tizen ve webOS paketleri](../../e2e/platform-web/tv/crossbind.config.mjs) üretildi. Tizen CLI bulunmadığı için Samsung WGT dosyası imzasız ZIP olarak hazırlandı. LG IPK dosyasını `ares-package` 3.2.6 üretti. Her iki arşivden çıkarılan sayfa Node VM’de C++ ve Rust ile 42 döndürdü. | Tizen CLI, imza, iki markada TV motoru, kurulum ve kumanda |
| D03 | F | Android TV için API 31, ARMv7 ve ARM64 içeren APK ve AAB üretildi. İki pakette JNI ve 16 KB hizalama, yerel JVM’de JS → Java → JNI → C++ sonucu 42 doğrulandı. Yalnız yerel debug anahtarı kullanıldı. | TV’ye kurulum, WebView 116+ ve kumanda |
| D04 | E | [visionOS uygulaması](../../e2e/platform-apple/VisionProbe.swift) cihaz ve simülatör için imzasız derlendi. Paket sayfası, WKWebView ve C ABI bağlantısı kontrol edildi. Sayfanın köprü testleri Node VM’de geçti. | Gerçek WKWebView çağrısı, Hermes/JSI ve cihaz |
| D05, D08 | E | XcodeGen 2.42.0 ve Xcode 27.3 ile tvOS ve watchOS için imzasız cihaz ve simülatör uygulamaları derlendi. Platform, arm64, SwiftUI, C ABI çağrısı ve WebKit bağımsızlığı denetlendi. | JS motoru, JSI, donanım, etkileşim ve çalışma belleği |
| D07 | F | [Wear OS örneği](../../e2e/platform-android/run.mjs) API 33, arm64 ve x86_64 için debug APK ve AAB üretti. On kütüphanenin bağımlılıkları ve 16 KB hizalaması kontrol edildi. macOS JVM’de JNI → Hermes → C++ çağrısı geçti. | Emülatörde ve saatte bağımsız çalıştırma, yuvarlak ekran ve bellek |
| D09 | L | Linux GNU arm64 kiosk [Debian paketi](../../e2e/platform-pi/run.mjs) üretildi. WebKitGTK 4.1, GTK 3, tam ekran ve sayfa içeriği kontrol edildi. Labwc otomatik başlatma örneği yalnız açık tercihle çalışıyor. | Pi üzerinde Wayland oturumu, kurulum ve kaldırma |

Varsayılan `pnpm run e2e:platforms` komutunda 45 test geçti. macOS üzerinde glibc ve webOS CLI gerektiren iki test atlandı. Firefox, webOS, TV bağlamaları ve Xcode ile genişletilen komutta 49 test geçti. Kalan glibc testini içeren [Lambda dosyasının](../../e2e/platform-lambda/package.test.mjs) beş testi de Linux arm64 üzerinde geçti. `pnpm run lint`, değişen JavaScript dosyalarında ESLint, `node scripts/check-core-boundaries.mjs` ve `git diff --check` sıfır koduyla bitti. `node scripts/check-publish-hygiene.js` 300 pakette ihlal bulmadı. Derlenmiş içeriği olmayan 12 pakette K4 değerlendirilemedi.

Linux arm64 kontrolünü glibc olan bir ortamda tekrar etmek için aynı mimarideki Node eklentisi, üretilen `.native.cjs` yükleyicisi ve veri dosyalarını `e2e/backend-nodejs-native/dist/` altında hazırla. QuickJS arşivi ilk indirmeden sonra SHA-256 ile denetlenerek worktree içinde tekrar kullanılır.

```sh
node --test e2e/platform-lambda/package.test.mjs
node e2e/platform-quickjs/run.mjs
```

### Godot ve GitHub Actions

Kullanıcının onayladığı [test dalı](https://github.com/crossbind/crossbind/tree/test/godot/desktop-exports) yalnız Godot için gereken değişiklikleri içeriyor. Kalan işler bu worktree’de. İlk push denemesi varsayılan `TERM=dumb` ortamında create-app testinde durdu. `TERM=xterm-256color` ile aynı 15 test ve ardından dokuz paketin push öncesi kontrolleri geçti. Core’da 4.036 test geçti, iki test atlandı. İkinci gönderimde eşzamanlı yerel derleme sırasında dört çekirdek testi 5 saniyeyi aştı. Derleme tamamlandıktan sonra aynı dokuz paket geçti. Kancalar ve zaman sınırları değişmedi.

[İlk koşu](https://github.com/crossbind/crossbind/actions/runs/52178399777) · `b9b4d42de` · Dört iş başarılı görünse de Linux editörü release dışa aktarımında kendi debug kütüphanesini bulamadı. Windows release oyununda da `FileAccess` sınıfının kaydı eksikti. İki çağrı 42 döndürdüğü için ilk test bu hataları kaçırdı.

Aynı Windows nesne dosyalarında MinGW bağlayıcısının kullanılmayan bölümleri elemesi kapatılınca yedi başlatıcı geri geldi. Küçültülmüş profilde release DLL’i 820.736 bayttan 1.204.736 bayta çıktı. [CMake ayarı](../../extensions/godot/cpp/CMakeLists.txt) yalnızca MinGW için geçerli. [İş akışı](../../.github/workflows/test-godot-desktop.yml) önce editör kütüphanesini hazırlıyor ve artık Godot hata satırlarını da denetliyor.

[İkinci koşu](https://github.com/crossbind/crossbind/actions/runs/52179462102) · [`376eb6621`](https://github.com/crossbind/crossbind/commit/376eb6621812739f2aeb4082375f0f0523826b68) · Dört iş de geçti. Linux üzerinde [debug](https://github.com/crossbind/crossbind/actions/runs/52179462102/job/161353177471) ve [release](https://github.com/crossbind/crossbind/actions/runs/52179462102/job/161353177682) derlendi. Windows üzerinde [debug](https://github.com/crossbind/crossbind/actions/runs/52179462102/job/161354352063) ve [release](https://github.com/crossbind/crossbind/actions/runs/52179462102/job/161354352031) paketleri editör ve proje olmadan çalıştı. Dört günlükte de `CrossbindProbe.add(17, 25) = 42` ve `CrossbindProbe.read_data() = 42` bulundu. Godot hata satırı yok. Yerelde ikinci release derlemesi iki paketi de önbellekten kullandı. İki çalıştırılabilir dosyanın, iki kütüphanenin ve iki PCK dosyasının SHA-256 değerleri aynı kaldı.

Aşağıdaki komutlarda `CROSSBIND_GODOT` sistem editörünün ayarlarını değiştirmeyen, worktree’ye kopyalanmış [Godot 4.6.1](https://github.com/godotengine/godot-builds/releases/tag/4.6.1-stable) programıdır. Yanında `_sc_` işareti ve `editor_data/export_templates/4.6.1.stable/` içine çıkarılmış x64 şablonları var. İndirilen şablon arşivi SHA-512 ile doğrulandı. İlk denemede macOS editörü eksik debug kütüphanesi yüzünden durdu. Artık eksik yerel debug kaydı listelenmiyor. Editörde yükleme uyarısını da önlemek için önce o kütüphaneyi derle.

```sh
export CROSSBIND_GODOT="$PWD/.chatgpt/validation/godot-export/Godot.app/Contents/MacOS/Godot"
(
  cd extensions/godot/test/desktop || exit 1
  export CROSSBIND_RUNNER=docker
  GODOT_ADDON_ONLY=1 node ../../../../core/crossbind/src/cli.js build -p macos -b debug
  node ../../../../core/crossbind/src/cli.js build -o godot -p linux,windows -b release
)
node e2e/platform-steam/deck.mjs extensions/godot/test/desktop/dist/godot-probe.linux-x64/godot-probe.x86_64
```

### İkinci turu yeniden çalıştırma

[İlk turdaki](#ilk-turu-yeniden-çalıştırma) ortamı, Darwin ve GNU Node eklentilerini ve `examples/backend-nodejs-wasm` örneğini hazırla. Komutlar depo kökünden çalışır. Özel araçlar bu worktree’de `.chatgpt/validation/` altında ayrı ayrı kuruldu. Başka bir makinede ilgili araç yollarını değiştir. Android testleri JDK 17, Android SDK 36, Build Tools 37.0.0, NDK 30.0.16248370 ve Gradle 9.8.1 için önbellekteki uygulama bağımlılıklarını gerektiriyor. Saatin JNI testinde macOS için derlenmiş Hermes kullanılıyor. Apple testleri macOS, Xcode ve XcodeGen gerektiriyor. Test paketleri mağazaya gönderilmiyor.

```sh
TOOLS="$PWD/.chatgpt/validation"
export PATH="$TOOLS/deno:$TOOLS/vsce/node_modules/.bin:$TOOLS/webos/node_modules/.bin:$PATH"
export DENO_DIR="$TOOLS/deno/cache" DENO_NO_UPDATE_CHECK=1
pnpm --dir e2e/backend-nodejs-native run e2e:deno
node e2e/platform-lambda/verify.mjs
node e2e/platform-vercel/verify.mjs
node e2e/platform-fastly/verify.mjs
(
  set -e
  export CROSSBIND_RUNNER=docker
  for item in cli-wasi cloud-wasi-http; do
    pnpm --dir "e2e/$item" run build
    pnpm --dir "e2e/$item" run e2e:prod
  done
)
node e2e/platform-quickjs/run.mjs
node e2e/platform-unity/run.mjs
CROSSBIND_RUNNER=docker node e2e/platform-web/bindings/run.mjs
node e2e/platform-web/safari/build.mjs
node e2e/platform-vscode/package.mjs
node e2e/platform-pi/run.mjs
node e2e/platform-android/run.mjs tv
node e2e/platform-android/run.mjs wear
node e2e/platform-apple/app.mjs
HOME="$TOOLS/webos/home" WEB_EXT_BIN="$TOOLS/web-ext/node_modules/.bin/web-ext" TV_BINDINGS=1 \
  node --test --test-concurrency=4 "e2e/platform-*/**/*.test.mjs" e2e/platform-apple/check.mjs
```

## İlk tur · 28 Aralık 2026

| İş | Sorumlu | Durum ve kanıt | Sonraki kontrol |
|---|---|---|---|
| K0 | Ana ajan | macOS arm64, Node 26.15.1, pnpm 11.23.0, 40 GiB boş alan. `pnpm install --frozen-lockfile` ağ erişimiyle geçti. [Başlangıç komutu](platform-expansion.md#makine-ve-ön-kontrol) değişmemiş kodda 5 dosya ve 107 testten geçti. İki komutun da çıkışı 0. | Hedeflere özel SDK ve cihaz envanteri sürüyor. |
| K1 | Ana ajan, K, L | `config/{platforms,targets}.js`, `integration/pageTargets.js`, `build/link.js` ve Rust, Node, CLI sağlayıcıları. Arşiv adları projedeki sağlayıcıdan geliyor. Çakışan ve geçersiz ABI adları reddediliyor. Makine, SDK, işlemci özellikleri, iş parçacığı ve profil önbelleğe katılıyor. Önce hatayı gösteren testler düzeltme sonrası geçti. | Sekiz yerleşik platform korundu. Özel bir işletim sistemi tanımlayan projede Node ve CLI için masaüstü adı veya kendi `runsOn` sağlayıcısı gerekiyor. D11 gerçek VM’de sınanacak. |
| R01 | A | Native çağrı hedefte doğrulandı · macOS arm64, Node 26.15.1 ve Bun 1.4.5 aynı `.node` ve `.native.cjs` dosyalarını açtı. C++, Rust, bayt dizisi, hatalı girdi, yeniden başlatma, doğal ve açık kapanış geçti. Node `--import` yolunda macOS arm64 ve Debian arm64 üzerinde ayrı ayrı 343 kontrol geçti, 8 atlandı, 7 bekliyor. Yükleyici değişmedi. Aynı Wasm örneği iki ortamda da `6*J₃` döndürdü. `Bun.build` ve `crossbind()` React örneğinden geçerli Wasm üretti. | Tam esbuild/Bun uyumluluk paketi ve diğer işletim sistemleri |
| R03 | J, ana ajan | Paket üretildi · `e2e/platform-lambda/dist/lambda-linux-{arm64,x64}.zip`. İki gerçek GNU eklentisi [AWS Lambda Node.js 24 emülatöründe](https://docs.aws.amazon.com/lambda/latest/dg/nodejs-image.html) ilk istek, ikinci istek ve hatalı girdiyi geçti. İmajlar mimari başına sabitlendi. | Yerel Docker kanıtı. Canlı AWS çağrısı yapılmadı. |
| W0 | B | Paket üretildi · `e2e/platform-web/page.mjs` iki örnekte `page: true` üzerinden çalışıyor. Yol, bağlantı, eksik varlık, güncelleme ve son geçerli çıktının korunması geçti. | Otomatik C++ ve Rust bağlamaları, bayt dizileri, OPFS sınırları |
| P01 | H | Paket üretildi · `e2e/platform-web/chrome/dist/chrome.zip` içinde 206 baytlık C++ Wasm var. Ayrı Node VM bağlamlarında servis çalışanı ve popup iki kez çalıştı. Sonuç 42. Bozuk ileti, eksik CSP, araç ve Wasm dosyası kontrolleri geçti. | Chrome’da kurulum ve gerçek servis çalışanı yeniden başlatma. İlk deneme doğrudan C dışa aktarımı kullanıyor. |
| V0 | I | Paket üretildi · `e2e/platform-web/tv/dist/tv/` içinde çevrimdışı sayfa. Node testleri yön, seçim, geri, odak, devam, SIMD ve Wasm istisna tanısını kapsıyor. | C++ ve Rust yükü, Tizen ve webOS CLI, TV testleri. LG’de 461 kodu için [geri tuşu ayarı](https://webostv.developer.lge.com/develop/guides/back-button) gerekiyor. |
| G0, G01W, G01L | C | Geliştiriliyor · Godot 4.6.1 için Windows x64 DLL, Linux x64 SO ve macOS arm64 dylib aynı `.gdextension` içinde ayrı kayıtlar aldı. macOS arm64 ve Docker’daki Debian x64 üzerinde başsız GDScript çağrısı `CrossbindProbe.add(17, 25)` 42 döndürdü. Aynı derleme 1,91 saniyede önbellekten tekrarlandı. | Windows’ta gerçek yükleme ve iki platformda oyun dışa aktarma bekliyor. Şablonlar eksik. Ürün seçimi şimdilik macOS ile sınırlı. |
| G06 | D | `e2e/platform-steam/preview.mjs` örnek Linux ve Windows uygulamalarını ayrı depot dizinlerine kopyaladı. Yalnız `Preview=1` VDF, kimlik ve yol kontrolü, yanlış dal ve hassas dosya reddi geçti. | Gerçek oyun, SteamCMD ve BuildID doğrulaması, sahte servisle onay akışı. Canlı gönderim yapılmadı. |
| X0 | E | Xcode 27.3 ve Clang 21 ile `e2e/platform-apple/dist/` altında 7 arşiv. visionOS, tvOS ve watchOS cihaz ve simülatörlerinde arm64, watchOS cihazında ayrıca arm64_32. `lipo`, `otool`, `nm`, Swift tür ve JSI sözdizimi kontrolleri geçti. | Simülatör çalışma ortamı yalnız iOS için kurulu. Üç yeni Rust hedefi ve watchOS Hermes dilimi eksik. Bağlama, imza ve cihaz testi bekliyor. |
| A0 | F | NDK 30.0.16248370 ile API 31 ARMv7/ARM64 ve API 33 ARM64/x64 arşiv ve paylaşımlı kütüphane denemeleri geçti. Telefonun iki varsayılan makinesi korundu. Rust eşlemesi ve geçersiz ABI testleri geçti. | ARMv7 örneği 4 KB hizalı. `-Wl,-z,max-page-size=16384` ile 16 KB görüldü. Varsayılanlar değişmedi. Rust ARMv7 standart kütüphanesi, Conan, Gradle ve bütün APK bağımlılıkları açık. |
| H0 | G | macOS arm64 · `e2e/platform-abi/` içinde crossbind’in derlediği C çağırıcısı C++ ve Rust 1.99.1 kütüphanelerini yükledi. Sayı, gömülü sıfır içeren UTF-8 baytları, hatalı girdi, iki bağımsız tampon ve serbest bırakma geçti. | İki gerçek tüketici ve JS bağlaması bekleniyor. |

### İlk turu yeniden çalıştırma

Worktree kökünde [K0 ortamını](platform-expansion.md#makine-ve-ön-kontrol) seç. Aşağıdaki grupları sırayla çalıştır. Node ve Linux derlemeleri aynı yükleyiciye yazar. Bir gruptaki komutlar 0 ile bittiğinde sonraki gruba geç. Sunucu testleri için yerel dinleme izni, Chrome için Emscripten veya `wasm-ld` ile Clang, ZIP testleri için `zip` ve `unzip` gerekir.

```sh
pnpm --filter crossbind test --maxWorkers=5
pnpm run e2e:platforms
node e2e/platform-apple/probe.mjs
node e2e/platform-abi/run.mjs

# Mac’te C++ başlık bağlamaları için bir kez
node tooling/bridge-tools/scripts/build.mjs
pnpm --dir e2e/backend-nodejs-native run build:darwin
pnpm --dir e2e/backend-nodejs-native run e2e:bun

# Docker, iki Linux mimarisi ve yerel Lambda emülatörü
CROSSBIND_RUNNER=docker pnpm --dir e2e/backend-nodejs-native exec crossbind build -p linux
node e2e/platform-lambda/verify.mjs
pnpm --dir e2e/backend-nodejs-native run e2e:prod
```

### Ortak derleme ve regresyon kontrolleri

Aşağıdaki komutların tümü 0 ile bitti. `ci:linux:build` bu Mac’te Docker ile örnekleri, masaüstü çıktılarını ve zlib varyantlarını derledi. Geliştirme testinde ilk başlatma, kaynak ekleme ve silme yeniden derleme yaptı. Değişikliksiz ikinci başlatma önbelleği kullandı. Üretimde Node, hem ESM hem CommonJS girişini çalıştırdı.

```sh
export CROSSBIND_RUNNER=docker
pnpm run ci:linux:build
pnpm --dir e2e/backend-nodejs-import-hooks run e2e:dev
pnpm --dir e2e/backend-nodejs-import-hooks run build
pnpm --dir e2e/backend-nodejs-import-hooks run e2e:prod
pnpm --dir examples/backend-nodejs-standalone run e2e:prod
pnpm --dir examples/native-executable run e2e:prod
pnpm --dir examples/backend-nodejs-native run e2e:prod
node examples/backend-nodejs-wasm/src/index.js
bun run examples/backend-nodejs-wasm/src/index.js
```

React örneğinde `Bun.build` ile üretilen Wasm dosyasını şu şekilde kontrol et. Yeni bir çıktı dizini kullanarak önceki derlemenin başarısız bir denemeyi gizlemesini önle.

```sh
(
  cd examples/web-react-vite || exit 1
  mkdir -p ../../.chatgpt/validation
  CROSSBIND_RUNNER=docker bun -e '
    import crossbind from "crossbind";
    import assert from "node:assert/strict";
    import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
    const outdir = mkdtempSync("../../.chatgpt/validation/bun-web-");
    const result = await Bun.build({ entrypoints: ["./src/main.jsx"], outdir, plugins: [crossbind()] });
    assert(result.success);
    const wasm = readdirSync(outdir, { recursive: true }).find(file => file.endsWith(".wasm"));
    assert(wasm && WebAssembly.validate(readFileSync(outdir + "/" + wasm)));
  '
)
```

Tarayıcı ve Electron arayüzlerini kontrol eden kök `e2e:dev` ve `e2e:prod` paketleri çalıştırılmadı. Chrome ve TV sonuçları Node test ortamına ait. İlk turda testler yerelde çalıştı. Godot’un ikinci turdaki Actions çalışması yukarıda.

### Godot masaüstü kontrolü

Godot denemesi için `extensions/godot/test/desktop/` içinde aşağıdaki komutlar kullanıldı. Güncel örnekte `GODOT_ADDON_ONLY=1` ile yalnız kütüphaneyi derle. Linux denetiminde üretilen `addons/` dizini ve sahne aynı [Godot 4.6.1](https://github.com/godotengine/godot-builds/releases/tag/4.6.1-stable) sürümüyle Debian x64 üzerinde çalıştırıldı. Asgari Debian imajında sistem fontları eksikti. Bu deneme grafik gerektirmiyor.

```sh
GODOT_ADDON_ONLY=1 CROSSBIND_RUNNER=docker node ../../../../core/crossbind/src/cli.js build -b debug -p macos,windows,linux
GODOT=/Applications/Godot.app/Contents/MacOS/Godot
"$GODOT" --headless --path . --recovery-mode --import
"$GODOT" --headless --path . --import
"$GODOT" --headless --path . --quit-after 100
```

### Kontrol özeti

`pnpm run e2e:platforms` Mac’te 17 kontrolü geçti. Yalnız Linux glibc sürecinde çalışan bir test atlandı. İki paketin gerçek native çağrısı ayrıca `verify.mjs` ile geçti. İlk core denemesinde sandbox `127.0.0.1` dinlemesini engelledi. Aynı komut yerel ağ izniyle geçti. Son çalışmada 306 dosyada 4.032 test geçti, 2 test atlandı. `pnpm run lint` ve `git diff --check` geçti. `node scripts/check-publish-hygiene.js` 300 pakette ihlal bulmadı. Derlenmiş içeriği olmayan 12 paketin K4 denetimi atlandı.

## Ortak işler

| İş | Önkoşul | İlk değişiklik veya deney | Bağımlı işleri açan sonuç |
|---|---|---|---|
| K0 | — | Node, pnpm, SDK, lisans, emülatör, cihaz ve depolama envanteri. Mevcut sözleşme testlerini temiz durumda çalıştır. | Her ajan kendi bağımsız araştırmasına hemen başlar. Temel test raporu alındığında ortak kod düzenlemeleri başlar. SDK eksiğini görev bazında kaydet. |
| K1 | K0 | [Platformlar](../../core/crossbind/src/config/platforms.js), [seçim](../../core/crossbind/src/config/jobs.js), Node eklentisi ve CLI çıkışlarını test et. Yeni gömülü hedefin masaüstü sayılması ve yanlış arşiv kullanımı için regresyon testi ekle. | Mevcut dış platformlar çalışır. Tanınmayan ABI başka mimariyi seçmez. Aynı projede farklı SDK, mimari, işlemci özelliği, derleyici veya derleme profili eski nesneyi kullanmaz. |
| W0 | — | Bir sayfayı `page: true` ile yerel dosyalara dönüştür. Ayrı bir testte `wasm32/st` modülünü DOM olmadan paket içi baytlardan başlat. [Wasm bağlantısı](../../extensions/wasm/link.js) ve [kiosk testi](../../core/crossbind/test/pageContract.test.js) başlangıç noktaları. | C++ ve Rust örneği, metin, byte dizisi ve hata dönüşü. Bağıl URL ve eksik dosya testi. Çalışan içinde ikinci worker açılmaz. OPFS talebi yalnız uygun browser worker yolunda. |
| G0 | — | [Godot](../../extensions/godot/src/folder.js) içindeki `lipo`, `.dylib`, ortam değişkeni, editör, preset, imzalama ve `.app` varsayımlarını platforma göre ayır. | Mevcut macOS testleri geçer. İki mimarinin dosya ve etiketleri ayrı kalır. Dosya biçimi ve şablon kontrolleriyle dört Godot işi açılır. |
| V0 | W0 | Kumanda yönleri, seçim, geri, odak ve askıdan dönüş için ortak sayfa oluştur. SIMD ve Wasm exception desteğini başlangıçta ölç. | İnternetsiz açılan bir örnek, çevrim dışı veri, odak sırası ve desteklenmeyen motor için tanı. Gerekirse uyumlu derlemeyi ve kütüphaneleri ayrı önbelleğe koy. |
| X0 | K1 | Xcode ile her Apple SDK'sında cihaz ve simülatör için küçük arşiv üret. [Hermes](../../extensions/app/src/utils/hermes.js), JSI, Swift, Cargo ve imza gereksinimlerini ayrı kontrol et. | Her yeni SDK için doğrulanmış derleyici çağrısı ve mimari, uygun JS motoru adayı, eksik dilimler listesi. Bir SDK diğerini beklemez. iOS ve macOS regresyon testleri geçer. |
| A0 | K1 | [Android](../../extensions/android/index.js), Gradle, [Rust hedefleri](../../extensions/rust/src/cargoTarget.js) ve [Rust imajı](../../tooling/docker/rust.Dockerfile) için ABI ile minimum API seviyesini ayır. ARMv7'yi açık eşle. | TV için API 31, ARMv7 ve ARM64 küçük derlemeleri. Telefonun mevcut API 33 ve x64/arm64 çıktıları korunur. Saatin SDK ve ABI gereksinimleri ayrı değerlendirilir. |
| H0 | K0 | [Bağlama seçimi](../../core/crossbind/src/build/link.js) üzerinden bir sayısal çağrı ve sahipliği açık UTF-8 tampon örneği tanımla. QuickJS, UXP, HarmonyOS ve oyun tarafında ayrı deneyler aç. | Her tüketici için C ABI, mevcut JSI veya özel adaptör kararı. Hata ve serbest bırakma sınırları yazılı. Ticari SDK yoksa diğer tüketiciler beklemez. Ortak katmanı ancak ikinci gerçek tüketici doğrularsa ayır. |

## Çalışma ortamları

| İş | Önkoşul | Uygulama | Hedefte kabul |
|---|---|---|---|
| R01 | — | [Bun Runtime](https://bun.com/docs/runtime/node-api) için aynı `.node`, `.native.cjs` ve Wasm dosyalarını önce Node'da, sonra Bun'da yükle. [Yükleyiciyi](../../core/embind-napi/js/loader.js) yalnız gözlenen fark kadar değiştir. | Doğrudan `bun run` altında C++ ve Rust, byte dizisi, istisna, kapanış ve yeni süreçte tekrar. `Bun.build` testleri de geçer. |
| R02 | R01 | [Deno](https://docs.deno.com/runtime/fundamentals/node/) için R01'in Node örneğini yerel `node_modules` ve gerekli dosyalara sınırlı FFI izniyle çalıştır. | Yetki varken native sonuç, eksik yetkide anlaşılır hata. Wasm yolunu FFI olmadan dene. Node import hook'una bağımlı olmasın. |
| R03 | R01 | [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/nodejs-layers.html) için Node işleyici, veri ve Linux GNU eklentisini x64 ve arm64 ZIP'lerine ayır. Windows'a özgü mevcut zip paketleyicisini doğrudan kullanma. | Uyumlu yerel Lambda ortamlarında ilk ve ikinci istek aynı sonucu verir. ZIP tek başına çalışır. Yanlış mimari önce yakalanır. Bulut testi ayrıca kaydedilir. |
| R04 | R01 | [Vercel Functions](https://vercel.com/docs/build-output-api/primitives) için Node işlev dizini, `.vc-config.json` ve gerekli Linux dosyalarını üret. | `.vercel/output` ayrı klasöre taşındığında bağımlılıklar bulunur. Eşzamanlı istekler veri paylaşmaz. Edge ve Node çıktıları karışmaz. |
| R05 | K1 | [Fastly Compute](https://www.fastly.com/documentation/guides/compute/developer-guides/custom/) SDK, HTTP istek işleyicisi ve `fastly.toml` oluştur. [Rust](https://www.fastly.com/documentation/guides/compute/developer-guides/rust/) için `wasm32-wasip1` yolunu mevcut [WASI P3](../../extensions/wasi/index.js) arşivlerinden ayır. | `fastly compute serve` ile C++ ve Rust işleyicilerinde istek, gövde, başarılı yanıt ve hata. P3 CLI ve HTTP regresyonları geçer. |
| R06 | H0 | [QuickJS](https://bellard.org/quickjs/quickjs.html) sürümünü sabitle. Önce C API modülünde tek çağrı, sonra otomatik JS bağlaması veya gömülü süreç. | `qjs` veya kontrollü host içinde sayı, metin, istisna, GC, nesne ömrü ve ikinci context. Her iki dil ve desteklenmeyen tür hatası kaydedilir. |

## Eklenti platformları

| İş | Önkoşul | Uygulama | Hedefte kabul |
|---|---|---|---|
| P01 | W0 | [Chrome](https://developer.chrome.com/docs/extensions/reference/manifest/content-security-policy) için Manifest V3, paket içi Wasm, gerekli `wasm-unsafe-eval`, popup, service worker ve ZIP. | Çevrimdışı fonksiyon sonucu, worker yeniden başladıktan sonra tekrar çağrı ve eksik CSP hatası. Ortak manifest verisini diğer iki tarayıcı kullanabilir. |
| P02 | P01 | [Firefox](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/background) için ortak manifestten `background.scripts` uyarlaması ve kaynak arşivi. | `web-ext lint`, `web-ext build`, geçici test ortamında arka plan çağrısı ve yeniden başlama. İmzalı dağıtımı ayrıca izle. |
| P03 | P01 | [Safari](https://developer.apple.com/documentation/safariservices/packaging-a-web-extension-for-safari) packager ve Xcode CLI ile macOS ve iOS kapsayıcı projeleri. | Her iki projede derleme, eklenti kaynakları ve kimlikler doğrulanır. Desteklenen ortamda çağrı sonucu alınır. İmzalı cihaz kontrolü ayrı kaydedilir. |
| P04 | R01, W0 | [VS Code](https://code.visualstudio.com/api/extension-guides/web-extensions) için aynı komutu masaüstünde `main`, web'de `browser` girişiyle sun. Makineye özgü native VSIX ile web paketini ayır. | Masaüstü uzantı süreci ve web worker testinde aynı çıktı. Web paketi Node bağımlılığı yüklemez. Çalışma alanı dosyaları sağlayıcı API'siyle okunur. |
| P05 | W0 | [Figma](https://developers.figma.com/docs/plugins/creating-ui/) için manifest, sandbox kodu ve UI iframe içinde gömülü Wasm. Mesaj şemasını ve istek kimliğini kontrol et. | Çoklu istek, bozuk mesaj, kapanış, sonuç ve hata iletimi. İzole testten sonra gerçek host kanıtı aranır. |
| P06 | W0 | [Obsidian](https://docs.obsidian.md/plugins/build) için manifest, Wasm içeren `main.js` ve isteğe bağlı stil dosyası. | Temiz test kasasında komut, eklentiyi kapatma ve yeniden açma. Çift kayıt veya kullanıcı notlarında değişiklik oluşmaz. |
| P07 | H0 | [Adobe UXP Hybrid](https://developer.adobe.com/uxp/guides/how-to/hybrid-plugins/build) ile ilk Photoshop `.uxpaddon` örneği. Yetkili SDK ve [paketleme aracı](https://developer.adobe.com/uxp/guides/how-to/distribution/package/) ile `.ccx` üret. | Photoshop'tan iki dilin çağrıları ve temizleme testi. Dağıtım için macOS arm64/x64, Windows x64, imza ve noter koşullarını sürüme göre doğrula. |

## Cihazlar ve işletim sistemleri

| İş | Önkoşul | Uygulama | Hedefte kabul |
|---|---|---|---|
| D01 | V0 | [Samsung Tizen TV](https://developer.samsung.com/smarttv/develop/getting-started/using-sdk/command-line-interface.html) için `config.xml`, yerel kaynaklar ve sertifika profiliyle imzalı `.wgt`. | Emülatör ve gerçek TV'de kurulum, [Wasm](https://developer.samsung.com/smarttv/develop/extension-libraries/webassembly/webassembly.html) üzerinden C++/Rust çağrısı, çevrimdışı başlatma, kumanda ve geri dönüş. |
| D02 | V0 | [LG webOS TV](https://webostv.developer.lge.com/develop/tools/cli-dev-guide) için `appinfo.json`, `.ipk`, CLI ile kurulum ve başlatma. | [Web motoru sürümlerini](https://webostv.developer.lge.com/develop/specifications/web-api-and-web-engine) kaydet. En eski desteklenen ve yeni modelde aynı TV testlerini çalıştır. LG işi Samsung imzasını beklemez. |
| D03 | A0, V0 | [Android TV ve Google TV](https://developer.android.com/develop/adaptive-apps/quality-guidelines/tv-app-quality) için TV başlangıç etkinliği, banner, D-pad ve geri tuşu. WebView 116+ köprüsünü doğrula. | APK yüklenir, AAB için minimum SDK en fazla 31, 32/64 bit desteği ve 16 KB sayfa uyumluluğu sınanır. Tüm native bağımlılıkları kontrol et. Telefon örneği değişmez. |
| D04 | X0 | [visionOS](https://developer.apple.com/documentation/visionos/determining-whether-to-bring-your-app-to-visionos) için XROS ve XRSimulator arşivleri, WKWebView, Hermes/JSI ve Xcode uygulaması. | visionOS hedefiyle simülatörde çağrı ve hata, cihaz arşivi, Vision Pro üzerinde etkileşim. Uyumlu iPad uygulamasının sonucu ayrı raporlanır. |
| D05 | X0 | [tvOS](https://github.com/react-native-tvos/react-native-tvos) için cihaz ve simülatör arşivleri, React Native TV JSI örneği, ardından native arayüzlü uygulama. | Apple TV'de odak, Siri Remote, geri dönüş ve JS üzerinden native çağrı. [WebView bağımlılığı](https://developer.apple.com/design/human-interface-guidelines/web-views) olmadan çalışan örnek gerekli. |
| D06 | K1, H0 | [HarmonyOS NEXT](https://developer.huawei.com/consumer/en/doc/HarmonyOS-Guides/napi-introduction/) için Huawei SDK, ArkTS türleri, native `.so`, HAP paketi. Gerekli Node-API sembollerini ayrı dene. | İmzalanmış HAP, cihazda ArkTS → C++ ve Rust, tampon sahipliği, nesne ömrü ve kapanış. Uyumluluk sınırlıysa desteklenen bağlamaları listele. |
| D07 | A0 | [Wear OS](https://developer.android.com/training/wearables/packaging) için saat manifesti, bağımsız uygulama, uygun ABI, yuvarlak native ekran, JNI ve JS köprüsü. | Emülatör ve saatte telefon olmadan başlatma, ekran boyutu, uyku ve geri dönüş, JS çağrısı ve saat paketindeki ABI doğrulaması. |
| D08 | X0, H0 | [watchOS](https://developer.apple.com/documentation/watchos-apps/building_a_watchos_app) için SwiftUI, cihaz ve simülatör arşivleri, C ABI ve gömülü JS motoru denemesi. | Önce native çağrı. JS bağlaması, bellek ölçümü, tekrarlı açılış ve gerçek saatte ekran uyandırma geçmeden uygulama desteğini kapatma. |
| D09 | — | [Raspberry Pi](https://www.raspberrypi.com/tutorials/how-to-use-a-raspberry-pi-in-kiosk-mode/) için Linux GNU arm64 kiosk profili, tam ekran ve `.deb`. Otomatik başlatma açık seçime bağlı. | Raspberry Pi OS 64 bit, [WebKitGTK gereksinimi](../../landing/src/reference/pages/app/limits.js), Wayland oturumu, çevrimdışı açılış ve kullanıcı ayarlarını koruyan kaldırma. |
| D10 | — | [Steam Deck](https://partner.steamgames.com/doc/steamhardware/recommendations) için Linux x64 oyun dizini, başlatıcı ve kumanda örneği. G01L hazır olduğunda Godot oyununu da çalıştır. | Donanımda 1280×800, tuşlar, askıya alma ve devam. Steam hesabına yükleme gerekmez. Verified rozeti ayrı değerlendirilir. |
| D11 | K1 | [FreeBSD](https://github.com/nodejs/node/blob/main/BUILDING.md) x64 platformu ve VM'de Clang/CMake. Önce CLI, sonra native Node eklentisi ve Rust. | Temiz VM'de bağımlılıklar, çalıştırılabilir dosya, Node-API yükleme, `host` seçimi ve eksik kütüphane tanısı. Linux arşivini seçmez. |

## Oyun motorları ve Steam

| İş | Önkoşul | Uygulama | Hedefte kabul |
|---|---|---|---|
| G01W | G0 | [Godot Windows](https://docs.godotengine.org/en/stable/engine_details/engine_api/gdextension/gdextension_file.html) için ilk x64 `.dll`, `.gdextension` etiketi, preset ve `app` dizini. Şablon destekliyorsa ARM64'ü ekle. | Windows'ta başsız export, GDScript'ten C++ çağrısı, veri dosyaları ve DLL yükleme. Debug ve release kütüphanelerini ayır. |
| G01L | G0 | Godot Linux için x64 `.so`, platform etiketi, çalıştırma izni ve paket dizini. Şablon destekliyorsa ARM64'ü ekle. | Linux'ta oyunun paketlenmiş kopyası kendi verilerini açar, GDScript çağrısı döner. macOS ve Windows kayıtları korunur. |
| G01A | G0 | Godot Android için SDK, NDK, JDK, ABI başına `.so`, APK ve AAB üretimi. Mevcut telefon hedefini kullan. | Cihazda eklenti yüklenir. İmzalı AAB, [Google Play tüketicisinin](../../extensions/google-play/index.js) çevrimdışı dosya kontrolünden geçer. |
| G01I | G0 | [Godot iOS](https://docs.godotengine.org/en/stable/tutorials/export/exporting_for_ios.html) için cihaz ve destekleniyorsa simülatör, statik bağlama ve XCFramework denemesi. Xcode projesini ve arşivi üret. | Gerçek cihazda GDScript çağrısı, imzalı arşiv ve [App Store tüketicisi](../../extensions/app-store/index.js) dosya testi. Eksik simülatör desteğini belgele. |
| G02 | H0 | [Unity](https://docs.unity3d.com/6000.0/Documentation/Manual/NativePlugins.html) için C++ ve Rust C ABI, C# `DllImport`, mimari seçimi ve Unity paketi. İlk hedef macOS. | Lisanslı editörde batch test ve bağımsız Player'da sayı, UTF-8, tamponu serbest bırakma ve hatalı girdi. |
| G03 | H0 | [Unreal Engine](https://dev.epicgames.com/documentation/unreal-engine/integrating-thirdparty-libraries-into-unreal-engine) için `.uplugin`, `.Build.cs`, `RuntimeDependencies` ve motor sarmalayıcısı. MinGW ve MSVC arasında C sembollü DLL kullan. | UBT ve UAT ile derleme, kurulu editörden bağımsız Windows oyununda C++ ve Rust çağrısı. G02'nin örneğiyle sahiplik kurallarını karşılaştır. |
| G04 | H0 | [Defold](https://defold.com/manuals/extensions/) için `ext.manifest`, hedefe özgü kütüphane, `DM_DECLARE_EXTENSION` ve Lua modülü. | Bob, JDK ve yerel veya bu iş için yetkili Extender ile derle. Oyunda Lua → native çağrı ve hata. Kaynakları varsayılan buluta gönderme. |
| G05 | H0 | [Cocos Creator](https://docs.cocos.com/creator/3.8/manual/en/advanced-topics/jsb-manual-binding.html) için sürümü sabitlenmiş JSB kaydı, CMake dosyası ve TypeScript tipleri. | Creator native çıktısında TS → native çağrı, nesne ömrü ve hata. İkinci derlemede kayıt yinelenmez ve kullanıcı dosyaları korunur. |
| G06 | — | [SteamPipe](https://partner.steamgames.com/doc/sdk/uploading) için mevcut `app` dosyalarından platform ve mimariye göre depot dizini ve VDF oluştur. [Yayıncı sözleşmesi](../../core/crossbind/src/publish/plan.js) ile AppID, DepotID ve BuildID doğrula. | Çevrimdışı örneklerle eksik veya çakışan depot, gizli bilgi sızıntısı ve yanlış dal testleri. [Yükleme ve sürüm açma](https://partner.steamgames.com/doc/webapi/isteamapps) ayrı komutlar. Sahte servis ile onay bekleme durumunu test et. Gerçek işlem için ayrıca yetki gerekir. |

## Açık kararların çözümü

- **Eski TV motorları** için önce küçük bir Wasm modülünde SIMD ve istisnaları ölç. Maliyet, desteklenebilir en eski model ve ek paket boyutunu karşılaştır. Varsayılan web derlemesini yavaşlatacak bir karar almadan önce ürün sahibine seçenekleri gerçek sonuçlarla sun.
- **Saatlerde ve özel JS motorlarında** yalnız C ABI çalışıyorsa ulaşılabilen aşamayı kaydet. JS motoru, bellek ve dağıtılabilirlik deneylerini sürdür. Tam JS bağlaması yerine dar bir kapsamı kalıcı kabul etmek ürün sahibinin kararı.
- **Dil ve mimari kapsamı** her hedef için ayrı kaydedilir. Bir motorun kendi eklenti API'si, dağıtım paketi ve otomatik JS bağlamaları ayrı özelliklerdir. Desteklenmeyen kombinasyonlar açık hatayla durur.
