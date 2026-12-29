// The guide's "Updates" page (src/guide/pages/updates.js) in Turkish, keyed by its English.
export default {
    Updates: 'Güncellemeler',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Bir masaüstü uygulamasını bütünüyle, mağazadan kurulan bir uygulamanın ise sayfasını, yalnızca sizin anahtarınızın imzaladığı güncellemelerle güncelleyin.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Bir masaüstü uygulaması, yalnızca sizin elinizdeki bir anahtarla imzalanmış güncellemelerle kendini `updater({ url })` içindeki adresten güncelleyebilir. Derleme her güncellemeyi uygulamanın yanına yazar; birini ne zaman kuracağına sayfanız karar verir. Mağazadan kurulan bir uygulama mağazası üzerinden güncellenir, ama arada sunucunuzdan [yeni bir sayfa alabilir](/guide/updates/#page-updates).',
    'The key': 'Anahtar',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` güncelleyiciyi kurar ve listeler; `crossbind key create updater` de anahtar çiftini üretir. Açık anahtar, güncellemenin manifest adresinin yanında onun çağrısına yazılır:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Özel anahtar yalnızca uygulamanın derlendiği yerde `CROSSBIND_UPDATER_PRIVATE_KEY` değişkenine yazılır, başka hiçbir yere değil: ona sahip olan herkes uygulamanın kuracağı bir güncellemeyi imzalayabilir.',
    'What the build writes': 'Derleme neler yazar',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Özel anahtarla `crossbind build`, her masaüstü uygulamasının güncellemesini Ed25519 ile imzalanmış olarak uygulamanın yanına yazar:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        'Manifest olan `release/<name>-<platform>-<arch>.update.json`: `package.json` dosyasındaki sürüm, güncellemenin dosyası ve imzası.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        "Güncelleme dosyası: macOS'ta imzalanmış ve notarize edilmiş uygulama olan `release/<name>-darwin-<arch>.app.zip`; Linux'ta `tar-gz` yükleyicisinin `.tar.gz` dosyası; Windows'ta `nsis` yükleyicisinin kurulum programı. Bu paket oluşturucuları `without` dışında tutun.",
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        "İkisini de `url` adresinin gösterdiği yere yükleyin, dosyayı manifest'in yanına; `{platform}` değeri `darwin`, `linux` ya da `win32`, `{arch}` değeri `x64` ya da `arm64` olur. Bir GitHub release'i olduğu gibi çalışır: [GitHub Releases](/guide/github-releases/#updates) onları yükler ve adresi verir.",
    'Checking from the page': 'Sayfadan denetlemek',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Sayfa bir güncellemeyi denetler ve karar verdiğinde, örneğin kullanıcı onay verdikten sonra kurar; uygulama asla kendi başına sormaz:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        "`updater.check()`, manifest'teki sürüm (semver'e göre) uygulamanınkinden yeniyse `{ version }`, değilse `null` döndürür.",
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        "`updater.install()` dosyayı indirir ve yalnızca imza uygulamanın kimliğini, platformunu, mimarisini, sürümünü ve dosyanın SHA-512'sini kapsıyorsa kurar. Ardından uygulama kapanır ve yeni sürümü açar; bu yüzden önce gerekenleri kaydedin. Kurulum başarısız olursa promise reddedilir.",
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        "Aynı anda yalnızca bir denetim ya da kurulum çalışır; bu sırada bir diğeri reddedilir. 64 KiB'ı aşan bir manifest ya da 2 GiB'ı aşan bir dosya başarısız olur.",
    'In development, `check()` works but `install()` replaces nothing.':
        'Geliştirmede `check()` çalışır, ama `install()` hiçbir şeyi değiştirmez.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Uygulamanın C++ kodu aynısını `<crossbind/extension.h>` içindeki `invoke("updater.check", …)` ile adıyla çağırır.',
    'How it installs': 'Nasıl kurulur',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** zip içindeki bundle uygulamanın yerini alır ve açılır.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** arşivdeki klasör uygulamanın yerini alır ve programı açılır.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** kurulum programı uygulamanın kapanması için 30 saniyeye kadar bekler, güncellemeyi kurar ve açar; uygulama kapanmazsa eskisini yeniden açar.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        "macOS ve Linux'ta değiştirme, APFS ve ext4 gibi yerel dosya sistemlerinin desteklediği tek bir adımda olur; bir ağ paylaşımında güncelleme başarısız olur ve uygulama olduğu gibi kalır. Bir uygulama yalnızca kullanıcının değiştirebildiği bir yerdeyse güncellenir: disk imajından ya da indirme klasöründen çalıştırılan bir macOS uygulaması Applications'a taşındıktan sonra güncellenir; Debian paketinden kurulan bir Linux uygulaması ise paket yöneticisi üzerinden güncellenir.",
    'Who an update comes from': 'Bir güncelleme kimden gelir',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Platformu için imzalanmış bir uygulama yalnızca kendi imzalayıcısından gelen güncellemeleri kabul eder; bu yüzden güncelleme anahtarı tek başına başka bir şey kuramaz:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** zip içindeki bundle, uygulamanın kendi imzasının belirttiği koşulu karşılamalıdır; bir Developer ID için bu koşul onun tanımlayıcısını ve ekibini adlandırır.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        "**Windows:** kurulum programı, Windows'un güvendiği ve sertifikası uygulamanınkiyle aynı common name'i taşıyan bir Authenticode imzası taşımalıdır. Common name yalnızca bir addır: Windows'un güvendiği herhangi bir otorite onu, sahibi olduğunu tespit ettiği kim olursa onun için onaylayabilir; Windows da bunun için iptal denetimi yapmaz.",
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        "Yenilenen bir sertifika ekibi ve common name'i korur; bu yüzden güncellemeleri kurulur. Ad hoc imzalanmış ya da hiç imzalanmamış bir uygulama ile bir Linux uygulaması, anahtarın imzaladığı her güncellemeyi kabul eder. Windows'un güvenmediği bir sertifikayla, örneğin kendinden imzalı bir sertifikayla imzalanmış bir Windows uygulaması hiçbir güncelleme kurmaz ve nedenini söyler.",
    'Updating the page of a store app': 'Mağaza uygulamasının sayfasını güncelleme',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        "App Store'dan, Google Play'den ya da başka bir mağazadan kurulan bir uygulama, mağazada yeni bir sürüm olmadan sunucunuzdan yeni bir sayfa alabilir: HTML, CSS, JavaScript ve yanlarındaki dosyalar. C++ kodu, uzantıları ve uzantılarının seçenekleri mağazanın kurduğu gibi kalır. `pageUrl` ayarını, uygulamayı mağazaya göndermeden önce çağrıya ekleyin; onsuz bir uygulama hiç güncelleme aramaz:",
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Mağazalar dışında masaüstü sürümü olmayan bir uygulamanın `url` ayarına ihtiyacı yoktur. Sayfada, sayfa çizildikten ve C++ çağrıları yanıt verdikten sonra `updater.ready()` çağırın, ardından güncelleme arayın:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` güncellemeyi kalıcı yapar. Güncellemenin sayfası bunu kullanıcının önündeyken 10 saniye içinde ya da üç açılışta çağırmazsa uygulama önceki sayfaya döner ve o sürümü bir daha kurmaz.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` yeni sayfayı uygulamanın bir sonraki açılışından itibaren gösterir. O olmadan her pencere yeni sayfayı hemen gösterir, bu yüzden önce gerekenleri kaydedin.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Güncelleme göndermek için `package.json` içindeki sürümü yükseltin, özel anahtar ayarlıyken sayfayı her platform için derleyin ve `release/updates/` içindekileri `pageUrl` adresinin gösterdiği yere yükleyin; `.page-update` dosyasını en son yükleyin:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "`pageUrl` bir Cloudflare R2 bucket'ının içeriğini gösteriyorsa yüklemeyi `crossbind updater upload` yapar. Bucket'ı `updater()` içinde `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'` olarak belirtin ve erişim anahtarını `crossbind config set UPDATER_ACCESS_KEY_ID` ile `crossbind config set UPDATER_SECRET_ACCESS_KEY` komutlarıyla kaydedin.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Mağazaya gönderdiğiniz her sürüm için de aynısını yapın ki adresi ilk günden yanıt versin. C++ kodu, bir uzantı ya da crossbind değiştikten sonra kullanıcılardaki uygulamalar bu güncellemeyi almaz ve komut bunu söyler: o değişikliği mağaza üzerinden gönderin.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        "Bunu düzeltmeler, metinler ve küçük değişiklikler için kullanın. Apple'ın App Review Guideline 2.5.2 kuralı, bir uygulamanın özelliklerini artıran ya da değiştiren kod indirmesine izin vermez; bu yüzden yeni bir özellik mağaza üzerinden gider. Dosyalar, sınırlar ve bir güncellemenin hangi uygulamalara uyduğu [Sayfa güncellemeleri](/reference/app/updates/#page-updates) bölümündedir.",
    'What the build checks': 'Derleme neleri denetler',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        "`crossbind build`; `url` https (ya da localhost'ta http) olmadıkça ve bir manifest göstermedikçe, açık anahtar geçerli olmadıkça, `package.json` sürümü semver olmadıkça ve özel anahtar açık anahtarın çifti olmadıkça derlemeden önce durur.",
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'Bunların hepsini [updater](/extensions/updater/) uzantısı yapar; bir uygulamada yalnızca yapılandırması onu listelediğinde bulunur. Tam referans: [Güncellemeler](/reference/app/updates/).',
};
