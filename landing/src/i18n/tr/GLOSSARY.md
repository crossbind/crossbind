# Turkish glossary

How the site speaks Turkish. Every Turkish string follows it, and a new term is added here before a page uses it.

## Voice

- The reader is "siz", buttons and labels included: "Başlayın", "Okuyun", "Deneyin".
- A control that acts in a tool is the bare imperative, as an app's buttons are: Çalıştır, Kopyala, Kapat, Sıfırla,
  Oturum aç. "siz" stays for what invites the reader: Başlayın, Okuyun, Deneyin.
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal.
- A suffix on a name or an English term takes an apostrophe and follows how the word is said: crossbind'ı, SQLite'ı,
  worker'da, header'lar.
- A placeholder never takes a suffix, as its word changes: word the sentence so the value stands alone
  ("{count} hazır kütüphane", never "{name}'in").
- A sentence with release data in it (a version, a count, the npm tag, a row only a published package brings) is a
  template in the page's source, `fill('…', values)`, and the catalog keys the template: translate the template, keep
  every placeholder, and translate the sentence a stable release shows as well as the beta one.
- Numbers and dates are written the Turkish way: 1,2 MB, 30 Kasım 2026.
- The headline reads "Platformlar arası\nJavaScript araç zinciri".
- The three claims are "Mevcut projeler", "Bağlama kodu yazmadan C++ ve Rust" and "Mağaza yayını".
- The setup tab reads "AI agent" and its button reads "Promptu kopyala".
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, and a reason to pick a tool ends in
  -sanız: "Aynı uygulamayı telefonlarda da istiyorsanız."
- Upper case goes through the page's language (`toLocaleUpperCase(lang)`), so i becomes İ.
- A link to a guide page names the page as its Turkish title does: "[İş parçacıkları ve worker'lar](/guide/threads/)".
- Product UI labels stay as the product shows them in English: Settings › Accounts, "Release apps to testing tracks".
- Privacy, Terms and License are translated for information: each says "Bu çeviri bilgi içindir; bağlayıcı olan
  İngilizce metindir." (DocumentPage, from the page's `bindingInEnglish`), and its dates and periods are translated as
  written. The MIT License has no official Turkish translation; its copyright line keeps the notice and the names as
  written and says the rest as the footer does: Copyright (c) 2026 Buğra Sarı ve crossbind'a katkıda bulunanlar.

## Terms

tr.react.dev's TRANSLATION.md is the base where the two overlap. On first use the English stays in parentheses when
a reader may know only it: "paketleyici (bundler)". The parentheses go in the first body sentence of a page that uses
the term, never in a heading, a table cell or the page's description.

| English | Turkish |
|---|---|
| access key (a storage's) | erişim anahtarı |
| action sheet (Apple) | eylem sayfası |
| activity (Android) | aktivite |
| addon (Node-API) | eklenti: Node-API eklentisi |
| agent (coding) | kodlama ajanı; ajan |
| amplification (XML entities) | büyütme: büyütme sınırı |
| app | uygulama |
| app extension (Apple's: a widget, a share extension) | uygulama uzantısı: iOS uygulama uzantıları |
| App Group (Apple) | App Group, as Apple names it |
| App Review, TestFlight | as Apple names them: "App Review'dan sonra", "TestFlight üzerinden" |
| area of use (a CRS's) | kullanım alanı |
| artifact (a build's) | çıktı |
| as is (a license's) | olduğu gibi: "“OLDUĞU GİBİ” SAĞLANIR" |
| attack names (billion laughs, quadratic blowup) | as written: "billion laughs saldırısı" |
| attribute (Rust; a GIS feature's; XML) | öznitelik; (attribute) on first use for Rust |
| Back (Android's) | Geri tuşu: "Android'in Geri tuşu"; a page takes it: üstlenmek |
| band (a raster's) | bant |
| bind, bound (a C++ or Rust name) | JavaScript'e açmak, JavaScript'e açılmak: "Public üyeler JavaScript'e açılır" |
| binding | bağlama kodu on the home page, binding for individual API bindings in the technical documentation |
| blob | blob |
| breaking (a change) | geriye uyumsuz |
| bridge (generated) | köprü |
| browser engine, web engine | tarayıcı motoru, web motoru |
| bucket (R2's) | bucket |
| budget (an error budget) | hata payı |
| buffer (memory) | bellek bloğu; in a title, bellek: "İşaretçiler ve bellek" |
| build (verb) | derlemek |
| build (noun) | derleme |
| bundle (a bundler's output), bundle id (Apple) | bundle, bundle id: "Bundle adımı" |
| bundler | paketleyici (bundler) |
| cache | önbellek |
| callback | callback |
| Changelog | Sürüm notları |
| channel (an extension's: `app:part`, opened by the app) | kanal: "`app:part` kanalı" |
| certificate, certificate signing request (CSR) | sertifika, sertifika imzalama isteği (CSR) |
| check (one `crossbind doctor` runs); it passes | denetim; başarılı: "başarılıysa" (VS Code) |
| checksum | sağlama toplamı |
| chroma subsampling | renk alt örneklemesi; (chroma subsampling) on first use |
| client component (React) | istemci bileşeni (client component) |
| closure | closure |
| compile (noun), compiler | derleme, derleyici |
| config (a tool's) | yapılandırma: "aracın yapılandırması" |
| conformal, equal-area (projections) | konform, eş alanlı |
| console | konsol |
| constructor | yapıcı |
| consumer (a project that uses a library) | kullanan proje: "kütüphaneyi kullanan bir proje" |
| container | container |
| contour lines | eş yükselti eğrileri |
| contract (the extension contract) | sözleşme: "sözleşme sürümü" |
| contribution (to a channel) | katkı |
| copyright notice, permission notice | telif hakkı bildirimi, izin bildirimi |
| coverage (GEOS, polygons that share borders) | kapsama; (coverage) on first use |
| crate | crate |
| data files (assets) | veri dosyaları |
| decompress | açmak: "sıkıştırın ve geri açın" |
| delegate, app delegate (Apple) | delegate: "app delegate'i" |
| deployment target (Apple) | dağıtım hedefi |
| descriptor (an extension's) | tanımlayıcı |
| destructor | yıkıcı |
| dev server | geliştirme sunucusu |
| digest (a hash function's output) | özet; the function by its name: özet algoritması |
| dictionary (compression) | sözlük |
| directive (SWIG) | yönerge |
| discriminant (an enum's) | ayırt edici (discriminant) |
| Docs | Belgeler |
| Downloads folder | İndirilenler klasörü |
| effect (React) | efekt |
| element (XML) | öğe |
| element full screen | öğe tam ekranı |
| encoding (text), code page | kodlama, kod sayfası |
| entitlement (Apple) | entitlement: "entitlement'ları" |
| entity (XML) | varlık: dış varlık, parametre varlığı |
| entry point | giriş noktası |
| enum | enum: "`GEOSBufCapStyles` enum'ı" |
| event | olay |
| exception | istisna |
| executable | program |
| exit code | çıkış kodu (VS Code) |
| export sheet, open panel, save panel (Apple) | dışa aktarma sayfası, açma paneli, kaydetme paneli |
| extension | uzantı |
| extension (a file's ending) | dosya uzantısı |
| feature (a crate's or a library's optional part) | feature: "feature'ları"; a JavaScript property is özellik |
| feature (a GIS vector record) | nesne |
| flag (compiler) | bayrak |
| flat binding ABI | düz binding ABI'si |
| frame (a page's: the top frame, an iframe) | çerçeve: üst çerçeve |
| frame (zstd) | çerçeve |
| framework | framework |
| free (a license's: "free under the MIT license") | ücretsiz ve özgür, both, as the MIT license grants both: "MIT lisansıyla ücretsiz ve özgürce kullanılabilir"; beside "open source", ücretsiz alone: "ücretsiz ve açık kaynak" |
| free (a price: a Free plan, a free Personal Team) | ücretsiz |
| free (memory) | serbest bırakmak |
| garbage collector | çöp toplayıcı |
| gate (a preview's) | kapı |
| generic (Rust) | generic |
| geodesic, rhumb line | jeodezik, loksodrom |
| glue code | yapıştırıcı kod |
| graticule | enlem-boylam ağı |
| global shortcut | genel kısayol |
| Guide | Rehber |
| handle (a native object's) | handle |
| handler (a parser's callback) | işleyici: başlangıç işleyicisi |
| Handoff, intent, Info.plist, property list, sysroot, widget | as written |
| handshake (TLS) | el sıkışma |
| hash | hash |
| header (a file format's: JPEG, gzip, a blob's) | başlık: "JPEG başlığı" |
| header (C, C++) | başlık dosyası, always with "dosyası" |
| header (HTTP) | HTTP başlığı; a named one: COOP/COEP başlıkları |
| heap (memory) | heap; the stack is yığın |
| hillshade | tepe gölgesi |
| hook | hook |
| idempotent | idempotent |
| image (a container's) | imaj: araç zinciri imajı |
| host (the app's native side) | host |
| host (a server that serves the site) | sunucu |
| host (the machine a build runs on: host tools) | ana makine: "ana makinedeki araçlar" |
| hot reload | anında yeniden yükleme (hot reload) |
| import (verb) | içe aktarmak |
| installer | yükleyici; setup program: kurulum programı |
| instance (a running app's; a class's) | örnek: "tek örnek" |
| integration (a tool's) | entegrasyon |
| issue (GitHub) | issue: "bir issue açın" |
| keychain | anahtar zinciri |
| launcher (a program that starts another) | başlatıcı |
| layer (GIS) | katman |
| legacy provider (OpenSSL) | legacy provider, as OpenSSL names it |
| lesson, step (the tutorial's) | ders, adım |
| liability, liable | yükümlülük, sorumlu tutulmak |
| library | kütüphane |
| link (native code), linker | bağlamak, bağlayıcı: "kod bağlanır" |
| listing (a store's) | mağaza sayfası |
| loader (JavaScript) | yükleyici: JavaScript yükleyicisi |
| lock file | kilit dosyası |
| log (what a program writes) | günlük kaydı; a log callback: günlük callback'i |
| macro | makro |
| main export (a package's) | ana dışa aktarım |
| main process (a desktop app's) | ana süreç |
| major version | ana sürüm |
| metadata | üst veri |
| middleware | middleware |
| mount | bağlamak |
| multithreaded, single-threaded | çok iş parçacıklı, tek iş parçacıklı |
| mutex | mutex |
| namespace (XML) | ad alanı |
| native | native |
| native view | native görünüm |
| notarize (Apple) | notarize etmek |
| optional (`std::optional`) | isteğe bağlı değer; in a sample's title, optional: "Hata ve optional'lar" |
| origin (web) | kaynak; (origin) on first use; a served origin: sunulan kaynak |
| out-parameter | çıkış parametresi |
| output (a run's) | çıktı |
| overlay (GEOS: intersection, union, difference) | çakıştırma |
| overload | aşırı yükleme |
| override (noun) | geçersiz kılma: "Geçersiz kılma noktaları" |
| overview (a raster's) | önizleme; (overview) on first use |
| package | paket |
| notices (the license texts an app carries) | lisans bildirimleri; a third-party notices file: üçüncü taraf bildirimleri dosyası |
| package manager, package source | paket yöneticisi, paket kaynağı |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | paket oluşturucu; paketleyici is the bundler |
| page thread | sayfa iş parçacığı |
| page update, update of the page | sayfa güncellemesi |
| panic (Rust) | panic: "panic'i" |
| parse, parser | ayrıştırmak, ayrıştırıcı |
| part (an app's, `app:part`) | parça: "uygulama parçası" |
| peer dependency | peer dependency |
| picker (the system's) | seçici |
| plain Rust | sade Rust |
| playground | deneme alanı, the page's name too (Deneme alanı); its address stays /tr/playground/ |
| playbook (docs/playbooks) | playbook |
| plugin | eklenti |
| pointer | işaretçi (pointer); a Git LFS pointer file: Git LFS işaretçisi |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): kütüphane, "crossbind'ın kütüphaneleri" where it must be told from another's. The guide page "Prebuilt libraries" is "Hazır kütüphaneler". |
| post-quantum | kuantum sonrası |
| prebuilt | hazır; önceden derlenmiş in a sentence |
| predictor (compression) | öngörücü (predictor) |
| prerelease | ön sürüm (prerelease) |
| privacy manifest, required reason API (Apple) | gizlilik manifest'i, gerekçe gerektiren API |
| private key, public key | özel anahtar, açık anahtar |
| probe (the e2e extension) | probe |
| production | canlı ortam |
| progressive, baseline (JPEG) | aşamalı, temel |
| projection, projected CRS | projeksiyon, projeksiyonlu CRS |
| promise | promise |
| prompt (the line a reader pastes into their agent; the home page's prompts) | the reader's own words to the agent, in sen: "… talimatları okuyup uygula"; the page around it keeps siz; the word itself: prompt, Prompt'lar |
| proxy | proxy |
| public path (a bundler's) | ortak yol (public path) |
| publish (to an app store) | yayınlamak: "Uygulama mağazalarında yayınlama"; göndermek right after a ship (yayınlamak), as on the hero |
| public (a package's headers or API) | dışa açık; public and private stay as C++ keywords for members |
| publisher (a store's) | yayıncı |
| push token, silent push | push belirteci, sessiz push |
| quick action | hızlı eylem |
| recipe | tarif |
| redirect | yönlendirme |
| registry (npm, crates.io, container images) | kayıt deposu |
| registry (the host's, of pages and events) | registry |
| release (a version) | sürüm |
| release (putting one out), GitHub release | yayın; GitHub release'i |
| release train | sürüm treni |
| relief, shaded relief | kabartma, gölgeli kabartma |
| repository | depo |
| reproject, reprojection | yeniden projeksiyonlamak, yeniden projeksiyonlama |
| resolver | çözümleyici |
| role (one an extension holds) | rol: "`tray` rolünü üstlenen" |
| rollout, staged rollout | kullanıma sunma, aşamalı kullanıma sunma |
| round trip (to the worker) | gidiş-dönüş |
| runner | çalıştırıcı (runner): the English goes in parentheses on a page's first use, as for bundler, since the reader types `crossbind runner` and `RUNNER` |
| runtime (where code runs: a browser, Node.js) | çalışma ortamı |
| runtime (the layer, run time) | çalışma zamanı |
| Runtime API (the page) | Runtime API |
| sample (the playground's) | örnek; the Samples menu reads Örnek, singular as Dosya is |
| sandbox | sandbox; App Sandbox as Apple names it |
| SBOM | SBOM: "bir SBOM" |
| scene (iOS) | sahne |
| scheme (a URL's, an import's) | şema |
| secret (CI, the keychain's) | secret: "secret'ları" |
| second (a run's time) | s, the SI symbol: "Süre 1,2 s" |
| self-signed | kendinden imzalı |
| service account | hizmet hesabı |
| ship | yayınlamak; göndermek for files a package carries |
| sign in, sign out | oturum açmak, oturumu kapatmak |
| sign-in (a way to sign in: GitHub, Apple) | oturum açma yolu |
| skill | skill |
| slice (Rust) | slice |
| sliver (a thin gap or overlap) | ince şerit |
| slot (a pointer's, a module's) | yuva: işaretçi yuvası |
| snapshot (a preview's web build) | anlık görüntü |
| spatial index, spatial filter | uzamsal dizin, uzamsal süzgeç |
| spec (a Nitro Module's) | spec: "TypeScript spec'i" |
| specifier (an import's) | içe aktarma yolu |
| stack (memory) | yığın |
| static export (Next.js) | statik dışa aktarım |
| start at login | oturum açılınca başlamak |
| store (a package source's) | depo |
| store review | mağaza incelemesi |
| stream (data) | akış: "akış hâlinde" |
| streaming compile (wasm) | akışlı derleme (streaming compile) |
| string | string |
| struct (C, C++) | struct: "C struct'ı", "bir struct'tır"; a class is sınıf |
| sublicense | alt lisans vermek |
| submission (a store's) | gönderim |
| symlink | sembolik bağlantı |
| tarball | tarball |
| target | hedef |
| template (C++) | şablon (template) |
| template (create-crossbind) | şablon: "Şablondan başlayın" |
| tenant (Entra ID) | kiracı |
| tester | test kullanıcısı |
| third-party | üçüncü taraf |
| thread, main thread, UI thread | iş parçacığı, ana iş parçacığı, UI iş parçacığı; the module's: modülün iş parçacığı |
| tiepoint (GeoTIFF) | bağlama noktası |
| tile (an image's, a map's) | karo |
| token | belirteç |
| tool (a project's: Vite, Rsbuild, webpack…) | araç: "projenin aracı" |
| toolchain | araç zinciri |
| track (Google Play) | kanal: test kanalı, dahili test kanalı, üretim kanalı |
| track (GPS, GPX) | iz; a route is rota, a waypoint ara nokta |
| transliterate | harf çevirisiyle yazmak |
| tray (icon) | tepsi simgesi |
| Try it (the tutorial's) | Deneyin |
| Tutorial | Öğretici |
| union (C) | union: "`PJ_COORD` union'ı" |
| upload, upload key | yükleme, yükleme anahtarı |
| updater | güncelleyici |
| upstream | upstream |
| upstream (a proxy's server) | asıl sunucu |
| user activity (Apple) | kullanıcı etkinliği |
| variadic | değişken sayıda argüman alan |
| variant (a library's) | varyant |
| viewshed | görüş alanı |
| warning; problem (what a check finds) | uyarı; sorun (VS Code) |
| warranty | garanti |
| watcher | izleyici |
| webview (the system's) | webview: "sistemin webview'ı" |
| well-formed (XML) | iyi biçimli |
| work directory | çalışma dizini |
| worker, worker mode | worker, worker modu |
| workflow, job (GitHub Actions) | workflow, job |
| workspace (npm, pnpm) | workspace |
| workspace root | workspace kökü |
| wrapper | sarmalayıcı |

## Release notes

A translated note, releases/crossbind/tr/<version>.md, keeps its English block for block: the same headings,
paragraphs, list items and code blocks, and each inline code span and link target as written (test/changelog.test.mjs
checks). A bold lead-in is translated with its sentence. The headings read:

| English | Turkish |
|---|---|
| Highlights | Öne çıkanlar |
| Breaking changes | Geriye uyumsuz değişiklikler |
| Migration notes | Geçiş notları |
| Fixes | Düzeltmeler |
| Known limitations | Bilinen sınırlamalar |
| None. / None known. | Yok. / Bilinen bir sınırlama yok. |
| What is in it, Upgrading (entries before the notes) | Neler var, Yükseltme |
