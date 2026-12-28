# crossbind için 30 hedefin paralel uygulama planı

28 Aralık 2026 · Başlangıç kodu `0ca67714a` · On yedi tur · 12 paralel alt ajan ve ana ajan

**[33 teslim kaleminde](#hedeflerin-doğrulama-durumu) kod veya çalışan örnek var.** [On yedinci turda](platform-work.md#on-yedinci-tur) 33 kalem yeniden incelendi. Ana dalla çakışan üç Godot dosyası uzlaştırıldı. 23 yeni paket ayrı projelerde ve tek yapılandırmada CLI ile doğrulandı. Önceki turlardaki cihaz ve servis gereksinimleri aşağıdaki tabloda izleniyor.

[On altıncı turda](platform-work.md#on-altıncı-tur) Adobe UXP ve HarmonyOS için iki isteğe bağlı paket eklendi. UXP örneği macOS’ta Node ile çalıştı. OpenHarmony API 12 araçlarıyla iki ARM64 kitaplığı ve ArkTS çıktısı içeren imzasız bir test HAP’ı doğrulandı. Photoshop ve HarmonyOS NEXT cihaz testleri bekliyor.

[On beşinci turda](platform-work.md#on-beşinci-tur) Unity, Unreal Engine, Defold, Cocos Creator ve Steam Deck için beş isteğe bağlı paket eklendi. Bağımsız kurulumda beş örnek ve hepsini kullanan tek proje çalıştı. Steam Deck önizlemesi ağsız Linux’ta iki profille sınandı.

[On dördüncü turda](platform-work.md#on-dördüncü-tur) Android TV, Wear OS, visionOS, tvOS ve watchOS için beş isteğe bağlı paket eklendi. Android tarafında iki APK ve iki AAB üretildi. Üç Apple platformu için cihaz ve simülatör uygulamalarıyla bunların yerel arşivleri derlendi. Apple hedeflerinde çalıştırma ve tüm hedeflerde fiziksel cihaz testleri bekliyor.

[On üçüncü turda](platform-work.md#on-üçüncü-tur) Lambda, Vercel, Raspberry Pi ve FreeBSD için dört isteğe bağlı paket eklendi. Linux işlevleri hem kaynak kodla hem hazır modülle çalıştı. Debian ARM64 ve FreeBSD x64 testleri geçti. Fiziksel Pi, AWS ve Vercel üzerinde doğrulama bekliyor.

[On ikinci turda](platform-work.md#on-ikinci-tur) Figma, Obsidian, VS Code ve TV için dört isteğe bağlı paket eklendi. Aynı proje dört sayfayı ayrı kaynaklardan okuyarak beş çıktı üretti. VS Code uzantısı Linux’ta iki gerçek uzantı sürecinde çalıştı. Figma, Obsidian ve televizyonlar için gerçek uygulama veya cihaz testleri bekliyor.

[On birinci turda](platform-work.md#on-birinci-tur) QuickJS, Fastly ve tarayıcı uzantıları üç bağımsız pakete taşındı. Yerel paketler ayrı tüketici projelerinde sınandı. Bun ve Deno girişleri macOS ve Linux’ta çalıştı. Windows adımları eklendi. Paketler npm’e yayımlanmadı.

[Onuncu turda](platform-work.md#onuncu-tur) taşınan Steam paketinin bütünlüğünü, Linux’ta iki oyun profilini ve Android AAB’sini mağaza hesabı kullanmadan denetledik. watchOS ARM64 cihaz arşivinde C++ ve Rust aynı minimum sürümü hedefliyor.

[Sekizinci turda](platform-work.md#sekizinci-tur) platform testleri dört paralel işe ve mevcut Windows işine bağlandı. Bun yerel içe aktarımları, Lambda ve Vercel paketleri, tarayıcı eklentileri ve SDK denetimleri güncellendi. [Dokuzuncu turdaki incelemede](platform-work.md#dokuzuncu-tur) derleme öncesi denetimler ve örnek komutlar düzeltildi. Yerel matriste macOS’ta 177 test, yalnız Linux’ta çalışan test dahil beş ZIP testi de Linux ARM64 ve x64’te geçti.

[Yedinci turda](platform-work.md#yedinci-tur) on başlığın dokuzunda planlanan doğrulamalar geçti. O turda SteamCMD oturum olmadan manifest üretmedi. [Godot masaüstü denemesinde](https://github.com/crossbind/crossbind/actions/runs/52196397591) 10 iş geçti. x64 ve ARM64 Windows editörleri ilk kez kendi oyun paketlerini üretti. [Android x64 emülatöründe](https://github.com/crossbind/crossbind/actions/runs/52198051432) tek APK ve dört AAB parçası ayrı kurulumlarda aynı sonuçları verdi. Bun ve Deno için 76 tip bildirimi, Lambda ve Vercel için dinamik npm paketi ve QuickJS için nesne sahipliği doğrulandı. FreeBSD 14.4, sabit sürümlü köprü paketindeki SWIG ile Node-API eklentisini kaynaktan derleyip çalıştırdı.

[Altıncı turda](platform-work.md#altıncı-tur) 19 kalemde ilerleme kaydedildi. [Godot masaüstü testlerindeki 12 iş de geçti](https://github.com/crossbind/crossbind/actions/runs/52193774022). Windows ve Linux’ta x64 ve ARM64 için debug ve release oyunları çalıştı. QuickJS’e C++ ve Rust sınıfları, Node işlevlerine npm bağımlılıkları eklendi. Apple örneği cihaz ve simülatör paketlerini CLI üzerinden üretti.

[Beşinci turda](platform-work.md#beşinci-tur) Lambda ve Vercel çıktıları aynı projenin C++ ve Rust kaynaklarından üretildi. Firefox’un geçici eklentisi, VS Code’un masaüstü ve web uzantı süreçleri, Android TV’de uçtan uca WebView mesajı ve Godot AAB’sinden kurulan parçalar gerçek çalışma testlerinden geçti. FreeBSD sanal makinesi C++ bağlama kodunu kendisi üretti. Rust, CLI ve Node-API testleri de aynı sistemde geçti.

[Dördüncü turda](platform-work.md#dördüncü-tur) Godot’un Android ve iOS çıktıları var olan uzantıya bağlandı. CLI’den çıkan uygulamalar Android 15’in 16 KB emülatöründe ve iOS 18.5 simülatöründe çalıştı. Android TV ve Wear OS için ayrı sistem imajları sınandı. FreeBSD 14.4 üzerinde `-p host` ile CLI ve Node-API eklentisi derlendi ve çalıştı. [Windows testleri](https://github.com/crossbind/crossbind/actions/runs/52188550579) x64 ve ARM64’te Bun ve Deno, x64’te ayrıca Unreal için üretilen iki DLL ile geçti. Her hedefin gerçek cihaz, çalışma ortamı ve paket kabulü ayrı izleniyor. [Önceki Godot masaüstü kontrolleri](https://github.com/crossbind/crossbind/actions/runs/52179462102) Windows ve Linux x64 için debug ve release oyunlarını kapsıyor.

[İş listesi, bağımlılıklar ve kabul testleri](platform-work.md) 11 cihaz ve işletim sistemini, 6 çalışma ortamını, 7 eklenti ortamını ve 6 oyun hedefini kapsıyor. Godot'un Windows, Linux, Android ve iOS çıktıları ayrı doğrulandığı için toplam **33 teslim kalemi** var. Android TV ve Google TV aynı iş. Steam Deck cihaz desteği ve Steam dağıtımı ayrı işler.

## Yürütme düzeni

**Ana ajan K0, K1'in hedef seçimi, entegrasyon ve sonuç kaydından sorumlu.** A–L aynı anda çalışır. Herkes mevcut `.chatgpt/worktrees/platform-expansion` worktree’sini kullanır. [İş listesi](platform-work.md) bağımlılıkları ve kabul koşullarını, aşağıdaki tablo dosya sahipliğini ve çalışma sırasını belirler.

K0 için değişmemiş kaynakta kilitli kurulum ve beş test dosyası geçti. İlk turda her ajan aşağıdaki ilk çıktıya odaklanır. K1, W0 veya R01 bekleyenler örnek girdilerle bağımsız test yazabilir. Bağımlı işi birleştirmeden önce gerçek çıktıyla yeniden denerler. Örneğin I kumanda davranışını hemen sınayabilir, D01 için önce W0 ile paketlenmiş V0 sayfasını kullanır.

| Ajan | İlk iş ve teslim | İlk turdaki yazma alanı | Sonraki işler |
|---|---|---|---|
| A · Bun | R01 · Aynı Darwin eklentisini Node ve Bun süreçlerinde çalıştır | `e2e/backend-nodejs-native/`, gerekirse `core/embind-napi/js/loader.js` | R02, P04 |
| B · Web | W0 · Yerel sayfayı doğrula ve paket dizinine taşı | `e2e/platform-web/page.mjs` ve testi, gerekirse `extensions/wasm/` ve `pageContract.test.js` | P05, P06 |
| C · Godot | G0 · macOS, Windows ve Linux kütüphane kayıtlarını ayır | `extensions/godot/`, `godotOutput.test.js` | G01W, G01L, G01A, G01I |
| D · Steam | G06 · Yerel oyun çıktısından depot ve VDF üret | `e2e/platform-steam/` | D10, G03 |
| E · Apple | X0 · Cihaz ve simülatör için küçük arşivleri denetle | `e2e/platform-apple/` | D04, D05, D08 |
| F · Android | A0 · ABI, API ve Rust eşlemesini varsayılanları koruyarak sına | `extensions/android/`, `extensions/rust/src/cargoTarget.js`, Android ve Cargo hedef testleri | D03, D07 |
| G · Native | H0 · C++ ve Rust için sayı, UTF-8 ve sahiplik deneyi | `e2e/platform-abi/` | R06, G02, P07 |
| H · Tarayıcı | P01 · Paket içi Wasm, servis çalışanı, popup, CSP ve ZIP | `e2e/platform-web/chrome/` | P02, P03 |
| I · TV | V0 · Çevrimdışı sayfa, odak, geri dönüş ve Wasm özellikleri | `e2e/platform-web/tv/` | D01, D02 |
| J · Sunucu | R03 · Linux mimarisine göre taşınabilir Lambda dosyaları | `e2e/platform-lambda/` | R04, R05 |
| K · Önbellek | K1 · Derleyici ve makine değişikliklerinin yeniden derleme etkisi | `platforms.js` içindeki `compilerKey`, `compilerIdentity.test.js` | D06, G04 |
| L · Çıktılar | K1 · Gömülü hedeflerin Node ve CLI seçimini sına | Node ve CLI çıktı sağlayıcıları, `embeddedOutput.test.js` | D09, D11, G05 |

### İkinci turda görev devri

- A, R02 ve P04 üzerinde, J ise R04 ve R05 üzerinde çalışıyor. İki taraf ortak R01 dosyalarını salt okunur açıyor.
- B, W0 için üretilen C++ ve Rust bağlamalarını `e2e/platform-web/bindings/` altında doğruluyor. I bu çıktıyı D01 ve D02 paketlerine ekliyor. F, D03 ve D07 örneklerinde aynı Gradle araçlarını kullanıyor.
- H, P02 için P01’in betiklerini ve Wasm derlemesini ortaklaştırıyor. K, K1’den B’nin P05 ve P06 işlerine geçti. Ana ajan P03’ü H’den devraldı. Her eklenti ayrı bir dizine yazıyor.
- C, G01L ve G01W için gerçek proje ve oyun dışa aktarma yolunu, D ise G06 ve D10 için yerel onay ve çalıştırma testini hazırlıyor. Ana ajan, Windows ve Linux kontrollerini [GitHub Actions akışında](../../.github/workflows/test-godot-desktop.yml) birleştiriyor.
- E, D08, D05 ve D04 için SwiftUI paketleri, G ise R06 ve G02 için C++ ve Rust tüketicileri hazırlıyor. L, D09 için Linux arm64 uygulamasını Debian paketine dönüştürüyor.

### Üçüncü turda görev devri

Üçüncü turda 12 ajan aynı worktree’de paralel çalıştı. Her dizin `e2e/` altında. Önceki turların ortak kaynakları ile Godot’un masaüstü projesi mobil derlemelerde salt okunur kaldı. Kalıcı test araçları worktree içindeki `.chatgpt/validation/` altında tutulur.

| Ajan | İş | Yazma alanı ve doğrulama |
|---|---|---|
| A | R01, R02 | `backend-nodejs-native/e2e/` içinde Bun ve Deno, iki Linux mimarisi ve izin testleri |
| B | G04 | `platform-defold/` içinde yerel Defold motoru ve Lua köprüsü |
| C | G01A | `platform-godot-android/` içinde NDK, Godot şablonları ve çevrimdışı paketler |
| D | G03 | `platform-unreal/` içinde Win64 kütüphaneleri ve motor eklentisi |
| E | G01I | `platform-godot-ios/` içinde statik bağlama, XCFramework ve Xcode |
| F | D03, D07 | `platform-android/` içinde başsız Android testleri. C’nin APK’sını aynı ayrılmış emülatörde dene. |
| G | P07 | `platform-uxp/` içinde Photoshop eklentisi, iki üretici ve tampon iadesi |
| H | G05 | `platform-cocos/` içinde JSB, TypeScript ve tekrarlanabilir CMake kurulumu |
| I | D05, D08 | `platform-apple/` içinde Swift, gömülü QuickJS ve C++ |
| J | R05 | `platform-fastly/` içinde sözleşme 13 ile çalışan yerel çıktı sağlayıcısı |
| K | D06 | `platform-harmony/` içinde ArkTS, Node-API ve gerçek hedef için derleme yolu |
| L | D11 | `platform-freebsd/` altında dış platform, CLI ve Node-API. Ana ajan `vm/` dizinini yönetir. |

Ana ajan FreeBSD x64 Rust eşlemesini, konak seçimi testini, yalıtılmış sanal makineyi ve entegrasyonu üstlenir. Bu turda yeni bir Git referansı gönderilmez. Üçüncü tur sonuçları [iş kaydında](platform-work.md#üçüncü-tur) yer alır.

### Dördüncü turda görev devri

Bu turda ortak Godot çıktısı mobil platformları da derler. Diğer yeni çıktılar kendi örnek projelerinde tanımlıdır. Her çıktının hangi ortamda çalıştığı ve hangi kontrolleri beklediği [iş kaydında](platform-work.md#dördüncü-tur) yer alır.

| Ajan | İş | Teslim ve doğrulama |
|---|---|---|
| A | R01, R02 | Bun ve Deno için Linux musl ile Windows x64 ve ARM64 testlerini ayır. Çalışan sürecin kullandığı C kütüphanesini denetle. |
| L | D11 | Yalıtılmış FreeBSD sanal makinesinde yerel Clang ve CMake ile CLI ve Node-API üret. |
| G | R06 | C++ ve Rust imzalarından QuickJS bağlamaları üret. Değişen imzaları ve hata dönüşlerini sına. |
| C | G01A | Godot Android paketleme, imza ve arşiv kontrollerini uzantıya bağla. |
| E | G01I | Godot iOS arşivini ve simülatör uygulamasını CLI ile üret. Dağıtılan uygulamanın sonucunu oku. |
| F | D03, D07 | Ayrı TV, saat ve 16 KB Android imajlarında uygulamaların koşullarını denetle. Mobil Godot APK’sını çalıştır. |
| I | D04, D05, D08 | Apple simülatörlerinde uygulama başlatma ve yaşam döngüsü sonuçlarını aynı Swift kodunun diğer SDK derlemelerinden ayrı kaydet. |
| H | P01–P03 | Chrome, Firefox ve Safari için paket içi Wasm deneylerini gerçek motorlarda çalıştır. |
| K | P04–P06 | VSIX, Figma ve Obsidian paketlerini çıktı adına göre üret. Eklenti API’lerinin taklit edildiği testleri belirt. |
| D | G02, G03, G05 | Unity, Unreal, Cocos için CLI paketlerini oluştur ve arşivden açılan kodu denetle. |
| J | R03–R05 | Lambda ve Vercel paketlerini CLI’ye bağla. Fastly araç seçimindeki makine bağımlılıklarını azalt. |
| B | G04, G06, D09, D10 | Defold için CLI üretimi, Linux oyunundan Steam paketi, çevrimdışı çalıştırma ve Pi paket kontrolü. |

Ana ajan Godot’un ortak çıktı seçimini, CMake derlemesini, Apple dilimlerini, SDK denetimlerini ve entegrasyon testlerini yürütür. Windows’ta iki mimari için [Actions iş akışı](../../.github/workflows/test-platform-windows.yml) gerçek Bun ve Deno süreçlerini, x64 üzerinde de iki DLL’i bağımsız yükleyen Win64 programını sınar. Testin kapsamı Unreal editörünü içermez.

### Beşinci turda görev devri

Ana ajan, R03 ve R04 için Node-API eklentisini doğrudan projenin kaynaklarından üreten [iki isteğe bağlı sağlayıcıyı](../../extensions/node-addon/functions/index.js), taşınmış işleyici ve paket testlerini, genel kontrolleri ve iki plan dosyasını üstlenir. `e2e/backend-nodejs-native/dist` ve W0 çıktıları bu turda salt okunur. Android emülatörlerini F yönetir. Apple simülatöründe E ve I ayrı cihaz setleri kullanır. Bu turda GitHub’a dosya gönderilmez.

| Ajan | İş | Teslim ve doğrulama |
|---|---|---|
| A | R01, R02 | `backend-nodejs-native/e2e` altında TypeScript tüketicileriyle ESM, tür, izin ve kayıt desteğini sına. |
| B | D09 | `platform-pi` içindeki DEB paketini yalıtılmış Debian ARM64 ortamına kur, Wayland üzerinde çalıştır ve kaldır. |
| C | G01A | `platform-godot-android` içinde AAB’den cihaza özgü APK’lar üret. İmza, ABI, veri ve hizalamayı denetle. |
| D | G02, G05 | `platform-unity` ve `platform-cocos` paketlerini kaynak dizini olmayan temiz projelere kur. |
| E | G01I | Godot iOS sağlayıcısında gerçek Mach-O dilimlerini, arşiv kimliğini ve simülatör uyumunu sına. |
| F | D03, D07 | `platform-android` içinde WebView mesajını JNI’ye ve sayfaya kadar izle. C ile split APK kurulumunu çalıştır. |
| G | R06 | `platform-quickjs` içinde C++ ve Rust için otomatik bayt dizisi bağla. Ardından R03 ve R04 işleyici modülünü paketle. |
| H | P01, P02 | `platform-web/headless` içinde gerçek geçici Firefox eklentisini ve Chrome çalışanının yeniden başlamasını sına. |
| I | D04, D05, D08 | `platform-apple` içinde Rust arşivlerini bağla ve ortak Swift köprüsünü iOS simülatöründe çalıştır. |
| J | R05 | `platform-fastly` içinde Linux ARM64 ve x64 ile çevrimdışı derleme ve yerel HTTP testi yap. |
| K | P04 | `platform-vscode` içinden iki VSIX’i gerçek masaüstü ve web uzantı süreçlerinde çalıştır. |
| L | D11 | `platform-freebsd/vm` içinde doğrudan kaynaktan SWIG, C++, Rust ve Node-API derlemesini sına. |

### Altıncı turda görev devri

Ana ajan R03 ve R04 için npm bağımlılıklarını, Node.js rehberini, Godot masaüstü iş akışını ve ortak denetimleri üstlenir. Godot test dalı yalnız bu oyunların derlenmesi ve çalıştırılması için kullanılır. Diğer değişiklikler bu worktree’de tutulur.

| Ajan | İş | Teslim ve doğrulama |
|---|---|---|
| A | R01, R02 | Rust sınıf bildirimlerini çalışma zamanı girişine taşı. Bun ve Deno tüketicilerinde tipleri ve farklı çalışma dizinlerini sına. |
| B | D09 | Pi paketini proje varlıklarıyla CLI’den oluştur. Yalıtılmış Debian’da güncelleme ve kaldırma denetimlerini çalıştır. |
| C | G01W, G01L | Godot ARM64 önayarlarını, editörün kendi debug kütüphanesini ve oyun çıktılarının mimarisini doğrula. |
| D | G06 | Yerel SteamCMD benzetimiyle önizleme komutunu ve dosyaları doğrula. Ardından beş rehber çevirisini güncelle. |
| E | G01I | İmzasız cihaz arşivini CLI ile paketleme aşamasına getir. Şablon ve açılış ekranı kontrollerini tamamla. |
| F | D03, D07 | TV’de yön tuşları ile geri dönüşü, TV ve saatte yaşam döngüsünü Android test API’leriyle sına. |
| G | R06 | C++ ve Rust sınıflarının QuickJS bağlamalarını, metotlarını ve nesne ömrünü doğrula. |
| H | P01, P02 | Dağıtılabilir ZIP içinde gerçek çevrimdışı Wasm yükleyicisini, eksik dosya ve bozuk dosya sonrasında toparlanmayı sına. |
| I | D04, D05, D08 | SwiftUI sağlayıcısıyla altı Apple hedefini CLI üzerinden derle. Ardından beş rehber çevirisini güncelle. |
| J | R05 | Fastly arşivlerini temiz derlemeler ve farklı makineler arasında karşılaştır. Değişken üst verileri ayıkla. |
| K | R03, R04 | Ayrı projede işleyici, içe aktarılan modül ve veri güncellemelerinin iki işlev paketine yansımasını doğrula. |
| L | D11 | FreeBSD konuğunda Node-API için release optimizasyonu kullan. Yerel köprü çıktısı olmayan makinede sabit sürümlü paketi sına. |

### Yedinci turda görev devri

Ana ajan Lambda ve Vercel için paket seçimini ve dinamik içe aktarmayı, Node.js rehberini, GitHub Actions koşularını ve toplu testleri yönetir. Çalışmalar [ilk gruptaki on başlıkla](platform-work.md#yedinci-tur) sınırlıdır.

| Ajan | İş | Teslim ve doğrulama |
|---|---|---|
| A | R01, R02 | Rust enum ayrıştırıcısını, modüller arası tipleri ve Cargo bildirimlerini gerçek Bun ve Deno tüketicileriyle test et. |
| B | D09 | Gerçek labwc oturumunda otomatik açılış, giriş aygıtı yetenekleri, yükseltme ve kaldırmayı doğrula. |
| C | G01W | Windows x64 ve ARM64 editörleriyle başsız dışa aktar, oluşan oyunları bağımsız çalıştır. |
| D | G06 | Resmî SteamCMD ile yalıtılmış önizleme dene. Oturum, yükleme ve yayın olmadan doğrulanabilen aşamaları kaydet. |
| E | G01A | KVM üzerinde x86_64 Android emülatöründe APK ve AAB parçalarını ayrı ayrı kurup çalıştıracak testi hazırla. |
| F | D03, D07 | Yaşam döngüsü kontrollerini Android TV ve Wear OS imajlarında ayrı süreçlerde tekrarla. |
| G | R06 | İki dilde dizileri, C++ kalıtımını ve Rust nesnesinin sahipliğini tüketen metotları bağla. |
| H | P01, P02 | Temiz dizinlerdeki derlemelerin JavaScript ve Wasm dosyalarını iki tarayıcının ZIP’leriyle bayt bayt karşılaştır. |
| I | R03, R04 | Açık dosya listelerini, npm paket dizinlerini ve üçüncü taraf Node-API dosyalarının mimarisini denetle. |
| J | R05 | Aynı WASI derleyicisiyle üç ortamda Wasm ve dağıtım arşivlerini karşılaştır. |
| K | R03, R04 | Gerçek ek Node-API modülü içeren bağımsız bir npm paketini iki mimaride ve iki işlevde çalıştır. |
| L | D11 | Yerel köprü araçları olmadan sabitlenmiş npm paketinin SWIG’ini temiz FreeBSD konuğunda kullan. |

### Sekizinci turda görev devri

[PR #882](https://github.com/crossbind/crossbind/pull/882) üzerinde on iki ajan paralel çalışır. Bu tur, örneği başka bir projeye taşırken karşılaşılan hatalara ve temiz kurulumda tekrarlanabilen testlere odaklanır. Ana ajan sunucusuz işlevlerin `doctor` denetimini, Node.js rehberini, ortak testleri ve [tur kaydını](platform-work.md#sekizinci-tur) yönetir.

| Ajan | İş | Teslim ve doğrulama |
|---|---|---|
| A | K0, K1 | Platform testlerini gerektirdikleri işletim sistemi ve araçlara göre ayır. Yeni dosyaların CI dışında kalmasını ve beklenmedik test atlamalarını denetle. |
| B | R01, R02 | Bun için üretilen başlangıç dosyasından C++ ve Rust içe aktarımlarını dene. Node ve Deno tüketicilerini tekrar sına. |
| C | R03, R04 | Lambda ve Vercel’de seçilen npm paketlerinin alt yollarını, eksik giriş dosyalarını ve taşınmış çıktılarını denetle. |
| D | R05, R06 | Fastly ve QuickJS örneklerinde derleme girdilerini ve üretilen kodun destek sınırlarını doğrula. |
| E | P01, P02, P03 | Chrome ve Firefox paketleyicilerini başka bir projede dene. Safari’nin kendi girdilerinden derlenmesini sağla. |
| F | P04, P05, P06, P07 | VSIX, Figma, Obsidian ve UXP için paket ve yerel araç denetimlerini gerçek ve eksik girdilerle sına. |
| G | D01, D02, D03, D07 | TV ve saat örneklerinde eksik araç, bozuk paket ve geçerli girdi davranışını denetle. |
| H | D04, D05, D06, D08 | Apple ve HarmonyOS hedeflerine gerekli araç ve SDK denetimlerini ekle. |
| I | D09, D10, D11 | Pi, Steam Deck ve FreeBSD için taşınabilir paket ve mimari doğrulamalarını tekrarla. |
| J | G01W, G01L, G01A, G01I | Godot telefon ve OpenXR dışa aktarımlarını ayıran önkoşulları ve Windows uyumluluğunu test et. |
| K | G02, G03, G04, G05 | Oyun motorlarının paketlerini, bağımsız çalıştırıcılarını ve SDK sınırlarını denetle. |
| L | G01W, G01L, G01A, G01I | Godot yapılandırma örneklerini, araç gereksinimlerini ve dağıtım sınırlarını başvuru sayfasına ve çevirilerine taşı. |

G06 için yedinci turdaki oturum engeli sürüyor. Hesap, mağaza, imza, lisanslı editör veya fiziksel cihaz gerektiren doğrulamalar ayrıca izlenir. Bu turda yeni bir yayın veya dağıtım yapılmaz.

### Devir ve doğrulama

- A ile J aynı yükleyici düzenini, B ile H ve I aynı sayfa sözleşmesini kullanır. C, G01L çıktısını D’ye, G ise tampon sahipliği örneğini motor ve saat işlerine iletir. K ve L, ana ajanla birlikte K1'in aynı hedefe ait seçim, arşiv ve önbellek testlerini çalıştırır.
- İnceleme çiftleri A–J, B–H, C–D, E–F, G–I ve K–L. İlk teslimden sonra eşler hatalı girdi, eksik bağımlılık ve yeniden çalıştırma senaryolarını denetler. Bir iş cihaz, imza veya SDK bekliyorsa ajan ilk hazır işe geçer. Devralınan yol ve yeni sahibi iş kaydına yazılır.
- Ana ajan tabloda devredilmeyen `core/crossbind/src/` ve ortak testleri, kök manifestleri, `pnpm-lock.yaml`, `ownExtensionsImports.test.js`, araç imajları, CI, site, yayın araçları ve üretilen içeriği yönetir. Yeni paket gerekiyorsa manifest ve kilit dosyası birlikte güncellenir. Kurulum sırasında diğer ajanlar `node_modules` kullanan komutları bekletir.
- Aynı çıktı yolunu bir süreç kullanır. Her örneğin çalışma dizini, `outDir` ve gerekirse bağlantı noktası ayrıdır. İlk ağır derleme A'nın Darwin örneği. Ana ajan disk, bellek ve çalışan işleri kontrol ederek sonraki ağır derlemeyi başlatır. Hafif derleyici denemeleri ve birim testleri paralel ilerler.
- Tüm kaynak düzenlemelerinde `apply_patch` kullanılır. Entegrasyon testi boyunca ilgili dosyalar sabit tutulur. Ana ajan Git farkını ve yeni dosyaları birlikte inceler. Başarısız denemede değişen dosyalar ve hata kaydedilir.
- API, CLI, başsız test ve yetkili entegrasyon kullanılabilir. Kullanıcı GitHub Actions için gerektiğinde 500 eşzamanlı işe kadar izin verdi. İlk matris iki profili paralel derler, iki Windows işi bu paketleri ayrı ayrı çalıştırır. Test edilen Git referansı, çalışma bağlantısı ve sonuç kaydedilir. Yerel değişiklikler o referansta yoksa koşu bu işin kanıtı sayılamaz. Godot masaüstü testi için `test/godot/desktop-exports`, dördüncü turda Bun, Deno ve Unreal Win64 testleri için `test/platforms/windows-runtimes` dallarına yalnız ilgili testlerin gerektirdiği dosyalar commit edilip origin’e gönderilebilir. Yedinci turda Godot Android x64 kurulum deneyi için ayrıca `test/godot/android-x64` dalına yalnız testin gerektirdiği dosyalar gönderilebilir. Bu sınırlar ilk yedi turun test dalları için geçerliydi. Yedi turun ardından değişiklikler `feat/platforms/expand-platform-support` dalında tek taslak PR için birleştirilir. Ana dala birleştirme, yayın, mağazaya yükleme, imza bilgilerini paylaşma ve başka servislere gönderim kapsam dışında.

### Dokuzuncu turda inceleme

İlk teslimi yapan ajanın dışındaki inceleyenler Bun ve Deno yüklemesini, paket çözümlemeyi, temiz CI koşucularını ve örnek komutları sınar. Ana ajan bulguları geri gönderir, düzeltmelerden sonra [toplu kontrolleri](platform-work.md#dokuzuncu-tur) tekrarlar. [PR #882](https://github.com/crossbind/crossbind/pull/882) taslak kalır.

### Onuncu turda çevrimdışı doğrulama

- **G06 ve D10** için iki ayrı test yapılır. Biri taşınmış oyun dosyalarını güvenilen envanterle karşılaştırır. Diğeri arşivi ağsız Linux x64 konuğunda iki ayrı kullanıcı diziniyle çalıştırır. Steamworks oturumu bu işleri engellemez. Valve tarafındaki önizleme, yükleme ve yayın ayrı tutulur.
- **G01A** için Godot çıktısının Google Play uzantısının yerel koşullarını karşıladığı, paket imzası ve manifesti üzerinden sınanır. Test anahtarı kullanılır.
- **D08** için C++ ve Rust nesnelerinin minimum sürümü her mimaride ayrı okunur. macOS işinin kullandığı SDK bu gereksinime göre seçilir. [Doğrulama komutları ve kalan işler](platform-work.md#onuncu-tur) aynı PR’da izlenir.

### On birinci turda görev devri

[Üç paket ve çalışma ortamı testleri](platform-work.md#on-birinci-tur) için 12 alt ajan aynı worktree’de çalışır. Ana ajan bağımlılıkları, kilit dosyasını, paket kataloğunu, referans örneklerini, Linux iş akışını ve birleşik doğrulamayı yönetir.

| Ajan | Hedef | Görev |
|---|---|---|
| A | R06 | QuickJS üreticisini, çalıştırıcıyı ve iki dil köprüsünü ayrı uzantıya taşı. |
| B | R06 | Kaynak sürümünü, özetini, lisansını ve kurulum dışındaki önbelleği doğrula. |
| C | R05 | Fastly kaynak ve hazır Wasm çıktılarını paketle, üç ortamın arşivlerini karşılaştır. |
| D | P01, P02 | Ortak sayfa ve paketleme kodunu çıkar. Chrome ve Firefox örneklerini bu pakete geçir. |
| E | P03 | Safari’yi aynı pakete al. Örnek ve özel proje için macOS ve iOS uygulamalarını derle. |
| F | P01, P02, P03 | Açık API ile dosya seçimini, CSP’yi, arşivleri ve hata yollarını bağımsız test et. |
| G | R01, R02 | Windows’ta iki mimari için TypeScript girişlerini ve yükleme modüllerini iş akışına bağla. |
| H | R01, R02 | Linux x64 ve ARM64 üzerinde iki çalışma ortamını yalıtılmış tüketicilerle sına. |
| I | R01, R02 | Rust enum bildirimlerinin biçimlerini, niteliklerini ve sonraki fonksiyonları denetle. |
| J | R01, R02 | Cargo’da yeniden dışa aktarılan sınıfların bildirimlerinde türleri çöz. |
| K | R05, R06, P01, P02 | Arşivleri ayrı projelere kur ve referanstaki örnekleri çalıştır. |
| L | K0 | Paket sınıflarını, katalog kurallarını ve 15 dilde sayfa kapsamını kontrol et. |

F, G ve L referans çevirilerini beşer dil olarak paylaşır. Üç paket projeye ayrı eklenir. CLI’nin varsayılan bağımlılık kümesi değişmez.

### On ikinci turda görev devri

[Dört paket ve beş çıktı](platform-work.md#on-ikinci-tur) için 12 alt ajan aynı worktree’de çalıştı. Ana ajan bağımlılıkları bağladı, birden fazla sayfa üreten projelerde araç seçimini düzeltti ve sonuçları birlikte sınadı. CLI yalnız projenin seçtiği paketleri kullanır.

| Ajan | Hedef | Görev |
|---|---|---|
| A | K0 | Dosya seçimini, sayfa kopyalamayı ve Wasm gömmeyi `crossbind/kit` içinde paylaş. |
| B | P05 | Figma bildirimini ve arayüzde çalışan Wasm modülünü paketle. |
| C | P06 | Obsidian dosyalarını doğrulanmış eklenti kimliğinin adını taşıyan klasörde topla. |
| D | P04 | VS Code masaüstü ve web betiklerini ayrı VSIX dosyalarına koy. |
| E | D01, D02 | Tizen ve webOS için iki çıktı sunan TV paketini hazırla. |
| F | K0 | Dört yapılandırma örneğini ve ortak yardımcıları 16 dilde belgele. |
| G | K0 | Dört paketi kataloğa ekle ve her bağlantının kendi bölümüne gittiğini doğrula. |
| H | K0 | 48 test dosyasını derleyici ve araç gereksinimlerine göre işlere dağıt. |
| I | P04–P06, D01, D02 | Yerel arşivleri ayrı bir projeye kur. Referans örneklerini tek tek ve beş çıktıyı birlikte çalıştır. |
| J | P04 | VSIX dosyalarını Linux uzantı süreçlerinde ve macOS’ta yalıtılmış CLI profiliyle dene. |
| K | K0 | Sürüm planında paketlerin sınıflandırmasını ve CLI bağımlılıklarını kontrol et. |
| L | K0 | Farklı sayfa kaynaklarını, dosya yenilemeyi ve başarısız derlemede önceki çıktının korunmasını bağımsız sına. |

### On üçüncü turda görev devri

[Dört paket ve kurulum testleri](platform-work.md#on-üçüncü-tur) için 12 alt ajan aynı worktree’de çalıştı. Ana ajan ELF denetimini ortak araçlara taşıdı, hazır modül testinin kaynak kod olmadan tekrarlanmasını sağladı ve tüm paketleri birlikte sınadı.

| Ajan | Hedef | Görev |
|---|---|---|
| A | R03, R04 | Kaynaktan derlemeyi koru. Hazır modül, yükleyici ve verileri mimariye göre seç. |
| B | R03 | Lambda paketini ayır. ZIP içeriğini, sürüm yenilemeyi ve hata halinde önceki çıktıyı denetle. |
| C | R04 | Vercel çıktısını ayır. Her mimarinin Build Output v3 dosyalarını ve Node çalışma ortamını doğrula. |
| D | D09 | Kiosk, DEB ve isteğe bağlı labwc başlangıç dosyasını Raspberry Pi paketine taşı. |
| E | D11 | FreeBSD amd64 için yerel ve çapraz derlemeyi bağımsız bir paketle sun. |
| F | R03, R04 | Linux ARM64 ve x64’te iki giriş biçimini, eşzamanlı çağrıları ve hata sonrası toparlanmayı sına. |
| G | D11 | Ağsız FreeBSD konuğunda çapraz derlenmiş çıktıları çalıştır. Ardından konukta kaynak koddan derle. |
| H | D09 | Debian ARM64’te Weston ve labwc oturumlarında açılışı, yükseltmeyi ve kaldırmayı sına. |
| I | K0 | Yapılandırmaları, işleyici örneklerini ve ortak ELF denetimini 16 dilde belgele. |
| J | K0 | Dört paketi kataloğa ekle. Sayfaları, sınıflandırmayı ve yerelleştirilmiş bağlantıları denetle. |
| K | R03, R04, D09, D11 | Paket arşivlerini boş bir projeye çevrimdışı kur. Referanstaki örnekleri değiştirmeden çalıştır. |
| L | K0 | Yeni testleri mevcut işlere dağıt. Paketlerin sürüm planına girdiğini doğrula. |

### On dördüncü turda görev devri

[TV, saat ve Vision Pro paketleri](platform-work.md#on-dördüncü-tur) için 12 alt ajan aynı worktree’de çalıştı. Ana ajan paketleri bağladı, Android testlerinin CLI çıktısına ait anahtarı seçmesini sağladı ve ortak kontrolleri yürüttü.

| Ajan | Hedef | Görev |
|---|---|---|
| A | D04, D05, D08 | Üç Apple paketinin cihaz ve simülatör hedeflerini, SDK seçimini ve ön denetimlerini tanımla. |
| B | D04, D05, D08 | Projenin kendi SwiftUI kaynaklarını, C++ kodunu ve isteğe bağlı Rust kitaplığını imzasız uygulamaya bağla. |
| C | D04, D05, D08 | Apple arşiv derleyicisini ortak pakete taşı. Mimariyi, platformu ve minimum sürümü doğrula. |
| D | D03, D07 | Android ana kaynak dizini ve seçilen JNI dosyalarından APK ve AAB üret. |
| E | D03, D07 | SDK, NDK, Gradle ve Hermes kontrollerini paylaş. Önbellekteki arşivleri ve lisansları denetle. |
| F | D03, D07 | Android TV ve Wear OS için iki ayrı paket hazırla. Her paketin doğru mimarileri seçtiğini sına. |
| G | D03, D07 | CLI ile derle. İmzaları, ikili dosyaları, kaynak yenilemeyi ve başarısız derlemede önceki çıktıları kontrol et. |
| H | D04, D05, D08 | Altı SwiftUI hedefinde kullanıcı uygulamasını ve WebKit ile QuickJS örneklerini ayrı ayrı doğrula. |
| I | K0 | Beş yapılandırmayı ve ortak SwiftUI örneğini 16 dilde belgele. |
| J | K0 | Beş paketi kataloğa ekle. Çeviri ve bölüm bağlantılarını sına. |
| K | D03–D05, D07, D08 | Yerel arşivleri boş bir projeye kur. Referanstaki örnekleri ve beş paketli ortak projeyi dene. |
| L | K0 | Yeni testleri platform işlerine bağla, uygulama iş akışının dosya filtrelerini ve sürüm planını doğrula. |

### On beşinci turda görev devri

[Oyun motorları ve Steam Deck paketleri](platform-work.md#on-beşinci-tur) için 12 alt ajan aynı worktree’de çalıştı. Ana ajan paketleri bağladı, önbellek ve çıktı davranışlarını gözden geçirdi ve ortak kontrolleri yürüttü.

| Ajan | Hedef | Görev |
|---|---|---|
| A | G02 | C# kaynaklarını, yerel kitaplıkları ve isteğe bağlı testleri Unity Package Manager arşivine koy. |
| B | G03 | Kullanıcının Win64 DLL’lerini ve Unreal modülünü doğrula, ZIP’e paketle. |
| C | G04 | C++ ve Rust üreticilerini ayrı Defold uzantılarına derle. Dil değiştiğinde eski dosyaları kaldır. |
| D | G05 | Cocos Creator kaynaklarını paketle. Kurulumda dosya listesini ve içerikleri doğrula, yerel düzenlemeleri koru. |
| E | D10 | Hazır Linux oyununu veya uygulama çıktısını başlatıcı ve çevrimdışı SteamPipe önizlemesiyle paketle. |
| F | G03 | Gerçek iki Win64 DLL’i, C işlevlerini, ZIP’i ve ayrı deneme programını denetle. |
| G | D10 | Taşınan Godot oyununu ağsız Linux’ta iki profil ve salt okunur dizinle çalıştır. |
| H | G02, G04, G05 | Bağımsız dizinlerde Mono, başsız Defold ve Cocos JSB denemelerini tekrarla. |
| I | G02–G05, D10 | Beş yapılandırmayı, gereksinimleri ve sınırları 16 dilde referansa ekle. |
| J | G02–G05, D10 | Katalog rollerini ve aynı dildeki yapılandırma bağlantılarını doğrula. |
| K | G02–G05, D10 | Paket arşivlerini çevrimdışı kur. Beş örneği ayrı ayrı ve aynı projede sına. |
| L | K0 | Paket testlerini ilgili platform işlerine bağla, dosya filtrelerini ve sürüm planını denetle. |

### On altıncı turda görev devri

[UXP ve HarmonyOS paketlerini](platform-work.md#on-altıncı-tur) 12 alt ajan aynı worktree’de geliştirdi ve sınadı. Ana ajan paketleri çalışma alanına bağladı, OpenHarmony SDK ile ArkTS ve imzasız HAP testini ekledi, ortak kontrolleri yürüttü.

| Ajan | Hedef | Görev |
|---|---|---|
| A | P07 | Photoshop manifestini ve eklenti dosyalarını doğrula, macOS dizinini üret. |
| B | P07 | C++ ve Rust için Node denemesini Adobe SDK derlemesinden ayır. Hazır kitaplıkları doğrula. |
| C | P07 | UXP örneğini CLI ile derle, bellek iadesi ve komut davranışlarını sına. |
| D | D06 | ArkTS kaynakları, modül bilgileri ve türe göre bildirimleri içeren taşınabilir projeyi oluştur. |
| E | D06 | CMake, SDK denetimi, Node ve OHOS derlemelerini pakete bağla. |
| F | D06 | İki yerel modülü kullanan örneği CLI’ye taşı, araç ve çalıştırma testlerini güncelle. |
| G | D06 | OpenHarmony SDK’yı doğrula. ARM64 kitaplıklarını derle ve taşınan projeyle karşılaştır. |
| H | P07, D06 | macOS’ta UXP komutlarını ve Linux’ta HarmonyOS Node modüllerini bağımsız sına. |
| I | P07, D06 | İki yapılandırmayı ve ortam gereksinimlerini 16 dilde referansa ekle. |
| J | P07, D06 | Katalogda iki paket için sayfa ve yapılandırma bağlantılarını doğrula. |
| K | P07, D06 | Bağımsız kurulumlarda örnekleri ayrı ayrı ve birlikte çalıştır, çıktıların eşleştiğini denetle. |
| L | K0 | Beş test dosyasını platform matrisine bağla, sürüm planını ve iş filtrelerini denetle. |

### On yedinci turda görev devri

[Birleştirme öncesi inceleme](platform-work.md#on-yedinci-tur) 33 teslim kalemini kapsadı. 12 alt ajan aynı worktree’de sorumlu oldukları kodu, testleri ve paketleri karşılaştırdı. Ana ajan güncel ana dalı PR dalına aldı, Godot çakışmalarını çözdü ve ortak kontrolleri çalıştırdı.

| Ajan | Hedef | Görev |
|---|---|---|
| A | R01, R02 | Rust bildirimlerini Node, Bun ve Deno’daki gerçek değerlerle karşılaştır. |
| B | R03–R06 | Yerel başlıklardaki değişiklikleri, paket içeriğini ve kullanıcı yapılandırmasının korunduğunu denetle. |
| C | P01–P03, D01, D02 | Tarayıcı ve TV paketlerinin dosyalarını, modül ayarlarını ve paketleyici filtrelerini doğrula. |
| D | P04–P06 | Yerel modül adlarını, VSIX arşivini ve iki Wasm eklentisinin birleşik derlemesini sına. |
| E | P07, D06 | Derleyici değişkenleri ve SDK başlıkları değiştiğinde ilgili kitaplıkların yenilendiğini doğrula. |
| F | D03–D05, D07, D08 | Android paketlerinin keşfini ve SwiftUI köprü başlıklarının arama dizinlerini denetle. |
| G | D09–D11, G06 | Linux ve FreeBSD paketlerini, Steam kaynak dizinini ve çevrimdışı önizleme envanterini sına. |
| H | G01W, G01L, G01A, G01I | Godot’un dört platformunu, dışa aktarma seçeneklerini ve profil değişikliklerini denetle. |
| I | G02–G05 | Oyun motoru paketlerinin taşınmasını ve farklı dizinlerde üretilen yerel arşivleri karşılaştır. |
| J | K0 | Dört iş akışının dosya filtrelerini gerçek girdilerle ve yerel testlerle denetle. |
| K | 23 paket | Paketleri ayrı bir projeye kur. CLI ile ayrı ayrı ve birlikte ekle, doğrudan bağımlılık olarak sına. |
| L | 16 dil | Referans kodunu paketlerle karşılaştır, önbellek ve çevrimdışı kullanım ayarlarını doğrula. |

## Ortak teknik kararlar

1. **Sözleşme 13 ile başla.** [Hedef seçimi](../../core/crossbind/src/config/targets.js) projenin listelediği platformları ekleyebiliyor. Farklı makine, SDK veya ABI gerekiyorsa `platform` kullan. Yeni ürün için `outputs`, dosya dönüşümü için `packager`, mağaza için `publisher` kullan. Bun ve Deno'da önce var olan çıktıları çalıştır. İhtiyaç ortaya çıkarsa adaptör ekle.
2. **Yeni hedefleri açık seçimle etkinleştir.** Varsayılan sekiz platform, mevcut tüm üçüncü taraf platformlar ve eski paket adları korunmalı. Dahil edilmeyen SDK'nın yokluğu normal kurulumu etkilememeli. Özel bir hedefin bütün yerleşik C++ kütüphanelerini desteklediğini ancak her biri derlenip doğrulandığında söyle.
3. **Ürün dizinini güvenle üret.** [Çıktı sözleşmesi](../../core/crossbind/src/config/outputs.js) gereği `into` için `product` veya `page` gerekir. Salt eklentide önce `build/assemble` ile `outDir` kullan. Düzenlenen kullanıcı dosyasını koru. Paket içinde eksik dosya, yanlış mimari, yol dışına yazma ve ikinci derlemede yinelenen kayıt testleri zorunlu kabul ölçütleri.
4. **Arayüz ve dil desteğini ayrı kanıtla.** Mevcut [ABI seçimi](../../core/crossbind/src/utils/embindAbi.js) web ve JSI yollarını ayırıyor. Yeni bir motorda C fonksiyonu çağırabilmek C++ başlığı ve Rust dosyasından otomatik JavaScript bağlama desteğini tek başına kanıtlamaz. Gerekirse üçüncü adaptör için küçük bir tasarım ve iki çalışan örnek göster.
5. **Sürüm ve kaynak izlenebilirliği.** Dağıtılan SDK bileşenleri, derleyiciler ve kütüphaneler için izin verilen kaynak, sabit sürüm, bütünlük, lisans ve paket içeriğini kaydet. Ticari SDK'lar için yerel yol ve anlaşılır `doctor` uyarısı kullan. İmaj değişikliği yayınlama yetkisi vermez.
6. **Kaynak kullanımını kanıta yönelt.** İkinci ajanla bozuk paket, yanlış ABI ve eksik izin senaryolarını incele. İlk temiz derleme, değişikliksiz tekrar ve tek kaynak değişikliğinden sonraki derlemeyi ölç. Süre, çıktı boyutu ve başarısızlık kaydı topla. Destek kararı için cihaz veya çalışma ortamı kanıtını esas al.

## Makine ve ön kontrol

Bu Mac arm64. Varsayılan kabuk Node 20.12.2 seçiyor. Yerelde projenin `.nvmrc` sürümü 26.15.1 ve pnpm 11.23.0 doğrulandı. Başlangıç ölçümü bu worktree içinde aşağıdaki komutlarla alındı. Başka makinede sürüm dosyalarına göre eşdeğer ortam seçilir.

```sh
export PATH="$HOME/.vite-plus/js_runtime/node/$(cat .nvmrc)/bin:$PATH"
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm --filter crossbind exec vitest run test/platformContract.test.js test/outputContract.test.js test/pageContract.test.js test/godotOutput.test.js test/addonPlatform.test.js
```

- Bun 1.4.5, Xcode iOS/tvOS/visionOS/watchOS SDK'ları, Rust, adb, Docker CLI ve CMake bulundu. Apple simülatörlerinde yalnız iOS çalışma ortamı kurulu. X0 ve A0 için eksik Rust standart kütüphaneleri iş listesinde. Bağlı cihaz ve imza profili ayrıca denetlenecek.
- Godot 4.6.1 ve Unity editörleri bulundu. [Godot 4.6.1 şablonları](https://github.com/godotengine/godot-builds/releases/tag/4.6.1-stable) SHA-512 doğrulamasından sonra yalnız worktree’deki ayrı editör kopyasına çıkarıldı. Unity lisansı ve ek platform modülleri teyit edilecek. Fastly CLI, Viceroy, Deno, webOS CLI, web-ext, vsce ve QuickJS yalnız bu çalışmanın yerel araçlar dizininde. Tizen, SteamCMD ve Huawei araçları varsayılan PATH üzerinde görünmedi. Önce mevcut özel yolları kontrol et.
- İnceleme anında yaklaşık 40 GiB boş alan vardı. Başlangıçta bir ağır yerel derleme çalıştır. Hafif testler ve kod yazma devam etsin. Disk ve bellek ölçümleri uygunsa ikinci ağır derlemeyi aç. Windows, FreeBSD ve diğer cihaz işlerini uygun mevcut yetkili ortamda çalıştır. Kullanıcı verisi veya başka işlerin çıktılarını temizleme.

## Teslim ve kontrol

Her iş kaydında `kimlik · sahip · değişen yollar · sürümler · komut ve çıkış kodu · üretilen dosya · izin/SDK engeli · sıradaki test` bulunur. Durumlar **sırada → geliştiriliyor → paket üretildi → hedefte doğrulandı → tamamlandı**. Bir adım bekliyorsa eksik koşulu ve son başarılı adımı yaz. Cihaz yoksa emülatör sonucunu ayrıca belirt. Mağaza uygunluğu ve canlı yayın ayrı kayıtlardır.

- Her görevde en dar birim testi, temiz kurulumda paket testi, başarılı ve hatalı gerçek çağrı, okunabilir eksik SDK hatası ve ilgili örnek. C++ ve Rust sonuçlarını ayrı kaydet. Yeni entegrasyonda geliştirme ve üretim akışlarını doğrula.
- Core veya derleme akışı değiştiğinde `pnpm --filter crossbind test` ve ilgili platformda temsili derleme. Etkilenen kütüphane varyantlarının tümü derlenir. WASI, binary veya lisans değişikliğinde ilgili paket E2E'si ve `node scripts/check-publish-hygiene.js`.
- Kullanıcıya yönelik açıklamaları yalnızca rehber ve referans sayfalarında yaz. Sayfalar değişince siteyi hazırla, `pnpm --filter @crossbind/landing test`, `pnpm build:agents`, `pnpm check:agents` çalıştır. Site arayüzü değişirse landing derlemesini de çalıştır. Üretilen çıktıları elle düzenleme. `app/` altındaki crossbind uygulamasına dokunulursa paket testini, `CROSSBIND_APP_E2E=1` test derlemesini ve `node app/e2e/run.mjs` komutunu bir platformda çalıştır.
- Her biten grupta hedeflerin mevcut tarayıcı, Node, React Native, masaüstü, mobil ve WASI akışlarından hangilerine dokunduğunu belirle. Etkilenen akışları yeniden çalıştır. Kapsamlı matris yalnız değişiklik gerektiriyorsa açılır. Son tabloda işletim sistemi, mimari, minimum sürüm, C++, Rust, JS, paketleme, cihaz ve dağıtım kanıtı ayrı sütunlardır.

## Hedeflerin doğrulama durumu

28 Aralık 2026 itibarıyla her satır, [iş kaydında](platform-work.md) ayrıntıları bulunan en ileri denemeyi gösterir. Minimum sütunu örneğin yapılandırmasından alınır. Çalışan sürümler ve yeniden deneme komutları iş kaydındadır. Çizgi, ilgili özelliğin o denemede sınanmadığını veya bir alt sınır belirtilmediğini gösterir. Dağıtım sütununda yerel işlemler ve bekleyen dış kontroller yer alır. Hiçbir paket yayımlanmadı.

### Çalışma ortamları

| İş ve ortam | İşletim sistemi | Mimari | Minimum | C++ | Rust | JS | Paket | Çalıştırma | Dağıtım |
|---|---|---|---|---|---|---|---|---|---|
| R01 Bun | macOS, Linux GNU ve musl, Windows | ARM64, Linux ve Windows’ta ayrıca x64 | — | Node-API ve Wasm | Node-API | 1.4.5 | Cargo tipleri, ESM ve Wasm | Native ve Wasm, macOS ve Linux’ta ön yükleme | Yerel ve CI |
| R02 Deno | macOS, Linux GNU, Windows | ARM64, Linux ve Windows’ta ayrıca x64 | — | Node-API ve Wasm | Node-API | 2.9.10 | Cargo tipleri, ESM ve Wasm | macOS ve Linux’ta ön yükleme, FFI reddi ve tek dosyaya izin | Yerel ve CI |
| R03 Lambda | Linux GNU | ARM64, x64 | — | cppEcho | rustDouble | Node 24, kaynak veya hazır modül | ZIP | Lambda emülatörü, 16 paralel çağrı | AWS bekliyor |
| R04 Vercel | Linux GNU | ARM64, x64 | — | cppEcho | rustDouble | Node 24, kaynak veya hazır modül | Build Output v3 | Yerel HTTP, 16 paralel istek | Canlı servis bekliyor |
| R05 Fastly | macOS ve Linux | wasm32 | — | WASI | WASI | — | `extension-fastly` ile Compute arşivi | 3 ortamda aynı arşivler, Viceroy | Canlı servis bekliyor |
| R06 QuickJS | macOS ve Linux GNU | ARM64 | — | Clang AST | İmza çözümleme | İki bağlam | `extension-quickjs` ile çalıştırılabilir dosya | C++ ve Rust, iki ayrı bağlam, GC | Yerel paket |

### Eklentiler

| İş ve ortam | İşletim sistemi | Mimari | Minimum | C++ | Rust | JS | Paket | Çalıştırma | Dağıtım |
|---|---|---|---|---|---|---|---|---|---|
| P01 Chrome | macOS | wasm32 | — | Wasm | Wasm | MV3 | `chrome()` ile ZIP | Yeniden başlatma ve Wasm onarımı | Yerel |
| P02 Firefox | macOS | wasm32 | — | Wasm | Wasm | Gecko | `firefox()` ile eklenti ve kaynak ZIP’leri | Temiz derlemede aynı JS ve Wasm | Geçici kurulum |
| P03 Safari | macOS, iOS | wasm32 | — | Wasm | — | JavaScriptCore | `safari()` ile macOS ve iOS uygulamaları | macOS’ta betik testi | İmza bekliyor |
| P04 VS Code | Linux, macOS ve web | ARM64, wasm32 | 1.85.0 | Web | Native | Node | `vscode()` ile iki VSIX | Linux’ta Node ve web worker, macOS’ta CLI kurulumu | Yerel |
| P05 Figma | macOS | wasm32 | — | Wasm | — | Node VM | `figma()` ile manifest, betik ve arayüz | API taklidi | Figma bekliyor |
| P06 Obsidian | macOS | wasm32 | 1.0.0 | Wasm | — | Node VM | `obsidian()` ile eklenti klasörü | Kasa taklidi | Obsidian bekliyor |
| P07 UXP | macOS | ARM64 | — | Node-API | Node-API | Node | `uxp()` ile Node modülü ve hazır kitaplıkla eklenti dizini | Node’da komut taklidi | Adobe SDK, Photoshop ve CCX bekliyor |

### Cihazlar ve sistemler

| İş ve ortam | İşletim sistemi | Mimari | Minimum | C++ | Rust | JS | Paket | Çalıştırma | Dağıtım |
|---|---|---|---|---|---|---|---|---|---|
| D01 Samsung TV | Tizen | wasm32 | — | Wasm | Wasm | Node VM | `tizen()` ile imzasız WGT | Arşivdeki sayfa | TV ve imza bekliyor |
| D02 LG TV | webOS | wasm32 | — | Wasm | Wasm | Node VM | `webos()` ile IPK | Arşivdeki sayfa | TV bekliyor |
| D03 TV | Android | ARMv7, ARM64 | API 31 | JNI | — | WebView mesajı | `androidTV()` ile APK ve AAB | Android TV API 36 ARM64 emülatörü | Test anahtarı |
| D04 Vision Pro | visionOS | ARM64 | 26.0 ve 27.3 | C ABI | C ABI | Örnekte WKWebView | `visionos()` ile iki uygulama ve iki arşiv | Ortak kod iOS’ta | İmzasız |
| D05 Apple TV | tvOS | ARM64 | 26.0 ve 27.3 | C ABI | C ABI | Örnekte QuickJS | `tvos()` ile iki uygulama ve iki arşiv | Ortak kod iOS’ta | İmzasız |
| D06 HarmonyOS NEXT | OpenHarmony | ARM64 | — | OHOS .so | OHOS .so | ArkTS | `harmonyos()` ile CMake projesi ve kitaplıklar | macOS ve Linux’ta Node | API 12 ile imzasız test HAP’ı. Huawei SDK ve cihaz testi bekliyor |
| D07 Saat | Wear OS | ARM64, x64 | API 33 | JNI | — | Hermes | `wearOS()` ile APK ve AAB | Wear OS 4 ARM64 emülatörü | Test anahtarı |
| D08 Apple Watch | watchOS | ARM64, ayrıca arm64_32 arşivi | ARM64 cihazda 26.0, arm64_32 arşivinde 11.5 | C ABI | C ABI | Örnekte QuickJS | `watchos()` ile iki uygulama ve iki arşiv | Ortak kod iOS’ta | İmzasız |
| D09 Raspberry Pi | Linux GNU | ARM64 | — | — | — | Yerel sayfa | DEB, isteğe bağlı labwc dosyası | Debian 13, Weston ve labwc, yükseltme ve kaldırma | Fiziksel Pi bekliyor |
| D10 Steam Deck | Linux | x64 | — | Godot | — | — | Oyun, başlatıcı ve SteamPipe önizlemesi | Ağsız QEMU’da iki profil ve paket onarımı | Deck donanımı bekliyor |
| D11 FreeBSD | FreeBSD 14.4 | x64 | — | Clang ve sabit sürümlü SWIG | Yerel rustc | Node 26.15.1 | CLI ve Node-API | Ağsız QEMU konuğu | Yerel ve çapraz derleme |

### Oyunlar

| İş ve ortam | İşletim sistemi | Mimari | Minimum | C++ | Rust | JS veya çağıran dil | Paket | Çalıştırma | Dağıtım |
|---|---|---|---|---|---|---|---|---|---|
| G01W Godot | Windows | x64, ARM64 | — | DLL | — | GDScript | EXE ve PCK | Windows editöründe debug ve release dışa aktarma ve çalıştırma | GitHub Actions |
| G01L Godot | Linux | x64, ARM64 | — | SO | — | GDScript | Oyun ve PCK | Linux’ta debug ve release | GitHub Actions ve yerel Steam önizlemesi |
| G01A Godot | Android | ARM64, x64 | API 24 | SO | — | GDScript | APK ve AAB’den dört parça | Android 15 emülatörleri, ARM64 (16 KB) ve x64 (KVM) | Test anahtarı ve yerel Play kontrolü |
| G01I Godot | iOS | ARM64, x64 | 15.1 | XCFramework | — | GDScript | XCArchive ve uygulama | iOS 18.5 x64 simülatörü | İmzasız yerel paket |
| G02 Unity | macOS | ARM64 | — | C ABI | C ABI | C# | Bağımsız UPM paketi | Taşınan pakette Mono ve NUnit | Player bekliyor |
| G03 Unreal | Windows | x64 | — | DLL | DLL | C++ | Win64 eklenti ZIP’i | İki DLL’in dışa aktardığı işlevler ve bağımsız program | UBT ve UAT bekliyor |
| G04 Defold | macOS | ARM64 | — | C ABI | C ABI | Lua | İki ayrı yerel uzantı | Başsız oyun ve dil değişimi | Extender bekliyor |
| G05 Cocos | macOS | ARM64 | — | JSB | JSB | TypeScript | Creator 3.8.7 eklenti ZIP’i | Taşınan pakette CMake, Node ve V8 | Creator bekliyor |
| G06 SteamPipe | Linux | x64 | — | Godot | — | — | Depot, VDF ve ayrı envanter | Dosya, izin ve SHA-256 denetimi | Çevrimdışı doğrulandı, yüklenmedi |
