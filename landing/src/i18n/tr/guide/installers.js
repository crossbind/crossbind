// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Turkish, keyed by its English.
export default {
    'Installers and signing': 'Yükleyiciler ve imzalama',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'Bir masaüstü uygulaması derlemesinin yazdığı disk imajı, Debian paketi, kurulum programı ve arşivler ile bir macOS ya da Windows uygulamasını imzalayan anahtarlar.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        "`crossbind build`, bir masaüstü uygulamasının yükleyicilerini onun yanına yazar: macOS'ta bir disk imajı, Linux'ta bir Debian paketi, bir tar.gz ve istenirse bir snap, Windows'ta bir kurulum programı, bir zip ve istenirse bir MSIX paketi. Ortamdaki anahtarlar macOS ve Windows uygulamalarını imzalar; anahtar yoksa uygulama yine derlenir ve derleme, kullanıcılarının ne göreceği konusunda uyarır.",
    'What each platform gets': 'Her platform ne alır',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        "`release/<name>.dmg`: kullanıcının uygulamayı oraya sürükleyebilmesi için Applications'a giden bir bağlantının yanında uygulamayı taşıyan bir disk imajı.",
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: uygulamayı `/usr/lib/<package>` içine, komutunu `/usr/bin` içine, girdisini ve simgesini de menüye koyan bir Debian paketi.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: kullanıcının yazabildiği her yere açılabilen uygulama klasörü.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: Snap Store için bir snap; yalnızca `extensions` [`snap()`](/extensions/snap/) uzantısını listelediğinde üretilir.',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: uygulamayı yönetici yetkisi olmadan, geçerli kullanıcı için `%LOCALAPPDATA%\\Programs\\<app name>` içine kuran bir kurulum programı.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: imzalı uygulama klasörü.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        "`release/<name>-win32-<arch>.msix`: yalnızca istendiğinde üretilen bir MSIX paketi. `msix({ name, publisher, publisherDisplayName })` ile [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store)'un uygulamaya verdiği kimliği taşır ve imzasız kalır, çünkü onu Store imzalar; `extensions` içinde `msix()` ile ise dağıtmak içindir ve uygulamanın anahtarıyla imzalanır.",
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        "**Debian paketi**; WebKitGTK 4.1'e (2.40 ya da sonrası), GTK 3'e ve uzantılarının `linux.depends` içinde andığı paketlere bağlıdır; `apt install ./<name>-linux-<arch>.deb` bunları onunla birlikte kurar. Adı, alt çizgilerin yerine tire konmuş küçük harfli `name` değeridir; bakımcısı ve açıklaması `package.json` dosyasındaki `author` ve `description` alanlarından gelir. İmzalı değildir: apt paketleri değil depoları denetler.",
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        "**Kurulum programı** uygulamayı Başlat menüsüne ve Ayarlar'daki uygulama listesine ekler; oradaki Kaldır seçeneği uygulamayı kaldırır ve verilerini korur. WebView2 Runtime eksikse Microsoft'un yükleyicisini indirir ve Microsoft'un imzasını denetledikten sonra çalıştırır. Uygulama çalışırken bir güncelleme ya da kaldırma, önce onu kapatmayı ister. `/S` pencere açmadan kurar.",
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz ve zip**, ne uygulamanın bağlantı şemalarını ne de bir menü girdisini kaydeder.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Paket, kısayol ve klasör uygulamanın adını alır; bu yüzden `crossbind build`, geçerli bir Debian adı vermeyen bir `name` değerinde ya da `< > : / | ? *` karakterlerinden birini içeren veya sonunda boşluk ya da nokta olan bir uygulama adında derlemeden önce durur.',
    'Choosing installers': 'Yükleyicileri seçmek',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Derleme, platformunun bütün yükleyicilerini çalıştırır; atlanacak olanları `without` listeler.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Bu yalnızca bir disk imajı ve bir Debian paketi gönderir. Güncelleyici listelendiyse Linux için `tar-gz`, Windows için `nsis` yükleyicisini tutun: uygulamanın [güncellemelerini](/guide/updates/) onlar taşır. Her yükleyici bir [uzantıdır](/guide/using-extensions/); böylece sizin bir uzantınız AppImage gibi bir biçim ekleyebilir.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        "Kurulum programı ve MSIX paketi, yukarıdaki gibi `app({ id })` ile belirlenen uygulama id'sini gerektirir; şablondan oluşturulan yeni bir uygulamanın id'si vardır. Id olmadan derleme kurulum programını dışarıda bırakır ve bunu söyler; `extensions` `msix()` uzantısını listelediğinde ise durur.",
    'Signing a macOS app': 'Bir macOS uygulamasını imzalamak',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        "Anahtar yoksa derleme bir macOS uygulamasını ad hoc imzalar ve uygulama yalnızca onu derleyen Mac'te açılır. Bir Developer ID kimliğiyle derleme uygulamayı onunla, hardened runtime içinde imzalar. Bir App Store Connect API anahtarı da varsa Apple uygulamayı notarize eder ve derleme disk imajını üretmeden önce bileti uygulamaya iliştirir; böylece uygulama çevrimdışı da dahil her Mac'te açılır. Disk imajının kendisi imzasız kalır.",
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        "Anahtar zincirindeki bir kod imzalama kimliği; adıyla ya da hash'iyle, örneğin `Developer ID Application: <name> (<team>)`.",
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        "App Store Connect'in bir kez verdiği API anahtarının `.p8` dosyası ya da bir CI secret'ında tutulduğu gibi metni.",
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        "Anahtarın kimliği. Dosya, App Store Connect'in verdiği `AuthKey_<key id>.p8` adını koruduğu sürece gerekmez.",
    "The issuer ID of the key's team.": "Anahtarın ekibinin issuer ID'si.",
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        "Kendi Mac'inizde `crossbind config set APPLE_API_KEY <its .p8 file>` ve `crossbind config set APPLE_API_ISSUER <its issuer ID>` anahtarı `~/.crossbind/config.json` içinde tutar; bu dosya anahtarın kendi metnini değil, yalnızca dosyanın yolunu alır. Ortamın belirlediği bir değişken her birinin önüne geçer.",
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'API anahtarı tek başına hiçbir şey imzalamaz, çünkü [App Store](/guide/app-store/) yüklemelerine de hizmet eder: kimlik yoksa uygulama ad hoc imzalanır. Anahtar zincirinde kimlik yoksa ya da bir yenilemeden sonra olduğu gibi iki kimlik aynı adı taşıyorsa derleme, derlemeden önce durur.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        "Notarize etmek birkaç dakika sürer; derleme iki saat sonra vazgeçer, bir ret ise derlemeyi Apple'ın günlüğüyle durdurur. İmzalı ama notarize edilmemiş bir uygulama, başka bir Mac'te ancak kullanıcı Sistem Ayarları'nda izin verdikten sonra açılır.",
    'Signing a Windows app': 'Bir Windows uygulamasını imzalamak',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Anahtar yoksa bir Windows uygulaması ve kurulum programı imzasız kalır; bu yüzden SmartScreen indirildikten sonra onlar hakkında uyarır. Ortamda bir anahtar varsa derleme jsign ile uygulamayı, kurulum programını ve kaldırıcısını Authenticode ve bir zaman damgasıyla imzalar.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        "Anahtar, jsign'ın kabul ettiği herhangi biri olabilir: bir bulut anahtar hizmeti (eski adıyla Trusted Signing olan Azure Artifact Signing; Azure Key Vault; AWS ya da Google Cloud KMS; SSL.com eSigner) ya da bir PKCS#12 dosyası. Anahtar dosyaları container'a salt okunur ulaşır, parolalar da asla bir komut satırında görünmez:",
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        "jsign'ın depo türü; örneğin `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` ya da `PKCS12`.",
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Anahtar deposu: hizmetin uç noktası ya da adı veya PKCS#12 dosyası.',
    "The key's name in it.": 'Anahtarın oradaki adı.',
    "Its password, or the service's access token.": 'Parolası ya da hizmetin erişim belirteci.',
    "The key's password, where it is not the store's.": 'Deponunkinden farklıysa anahtarın parolası.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'Sertifika zinciri olmadan gelen bir bulut anahtarı için `.p7b` dosyası olarak sertifika zinciri.',
    'The timestamp server.': 'Zaman damgası sunucusu.',
    'With Azure Artifact Signing, for example:': 'Örneğin Azure Artifact Signing ile:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Bir donanım anahtarı imzalayamaz: container ona ulaşamaz. SmartScreen bir sertifikaya, indirmeleri bir itibar oluşturdukça güvenir; bu yüzden yeni bir sertifikanın ilk indirmeleri yine de uyarı verebilir.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Tam referans: [Yükleyiciler ve imzalama](/reference/app/installers/).',
};
