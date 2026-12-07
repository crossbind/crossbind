// The guide's "Updates" page (src/guide/pages/updates.js) in Turkish, keyed by its English.
export default {
    'Updates':
        'Güncellemeler',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Kendini güncelleyen bir masaüstü uygulaması: anahtar çifti, derlemenin yazdığı imzalı güncelleme ve güncellemeyi denetleyip kuran sayfa kodu.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Bir masaüstü uygulaması, yalnızca sizin elinizdeki bir anahtarla imzalanmış güncellemelerle kendini `updater({ url })` içindeki adresten güncelleyebilir. Derleme her güncellemeyi uygulamanın yanına yazar; birini ne zaman kuracağına sayfanız karar verir. iOS ve Android uygulamaları mağazaları üzerinden, MSIX paketinden kurulmuş bir Windows uygulaması da Windows üzerinden güncellenir: orada `updater.check()` reddedilir.',
    'The key':
        'Anahtar',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` güncelleyiciyi kurar ve listeler; `crossbind app key updater` de anahtar çiftini üretir. Açık anahtar, güncellemenin manifest adresinin yanında onun çağrısına yazılır:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Özel anahtar yalnızca uygulamanın derlendiği yerde `CROSSBIND_UPDATER_PRIVATE_KEY` değişkenine yazılır, başka hiçbir yere değil: ona sahip olan herkes uygulamanın kuracağı bir güncellemeyi imzalayabilir.',
    'What the build writes':
        'Derleme neler yazar',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Özel anahtarla `crossbind app build`, her masaüstü uygulamasının güncellemesini Ed25519 ile imzalanmış olarak uygulamanın yanına yazar:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        'Manifest olan `dist/<name>-<platform>-<arch>.update.json`: `package.json` dosyasındaki sürüm, güncellemenin dosyası ve imzası.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        "Güncelleme dosyası: macOS'ta imzalı ve notarize edilmiş uygulama olan `dist/<name>-darwin-<arch>.app.zip`; Linux'ta `tar-gz` yükleyicisinin `.tar.gz` dosyası; Windows'ta `nsis` yükleyicisinin kurulum programı. Bu yüzden `app({ installers })` bu ikisini tutmalıdır.",
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        "İkisini de `url` adresinin gösterdiği yere yükleyin, dosyayı manifest'in yanına; `{platform}` değeri `darwin`, `linux` ya da `win32`, `{arch}` değeri `x64` ya da `arm64` olur. Bir GitHub release'i olduğu gibi çalışır: [GitHub Releases](/guide/github-releases/#updates) onları yükler ve adresi verir.",
    'Checking from the page':
        'Sayfadan denetlemek',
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
    'How it installs':
        'Nasıl kurulur',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** zip içindeki bundle uygulamanın yerini alır ve açılır.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** arşivdeki klasör uygulamanın yerini alır ve programı açılır.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** kurulum programı uygulamanın kapanması için 30 saniyeye kadar bekler, güncellemeyi kurar ve açar; uygulama kapanmazsa eskisini yeniden açar.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        "macOS ve Linux'ta değiştirme, APFS ve ext4 gibi yerel dosya sistemlerinin desteklediği tek bir adımda olur; bir ağ paylaşımında güncelleme başarısız olur ve uygulama olduğu gibi kalır. Bir uygulama yalnızca kullanıcının değiştirebildiği bir yerdeyse güncellenir: disk imajından ya da indirme klasöründen çalıştırılan bir macOS uygulaması Applications'a taşındıktan sonra güncellenir; Debian paketinden kurulan bir Linux uygulaması ise paket yöneticisi üzerinden güncellenir.",
    'Who an update comes from':
        'Bir güncelleme kimden gelir',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Platformu için imzalanmış bir uygulama yalnızca kendi imzalayıcısından gelen güncellemeleri kabul eder; bu yüzden güncelleme anahtarı tek başına başka bir şey kuramaz:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** zip içindeki bundle, uygulamanın kendi imzasının belirttiği koşulu karşılamalıdır; bir Developer ID için bu koşul onun tanımlayıcısını ve ekibini adlandırır.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        "**Windows:** kurulum programı, Windows'un güvendiği ve sertifikası uygulamanınkiyle aynı common name'i taşıyan bir Authenticode imzası taşımalıdır. Common name yalnızca bir addır: Windows'un güvendiği herhangi bir otorite onu, sahibi olduğunu tespit ettiği kim olursa onun için onaylayabilir; Windows da bunun için iptal denetimi yapmaz.",
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        "Yenilenen bir sertifika ekibi ve common name'i korur; bu yüzden güncellemeleri kurulur. Ad hoc imzalanmış ya da hiç imzalanmamış bir uygulama ile bir Linux uygulaması, anahtarın imzaladığı her güncellemeyi kabul eder. Windows'un güvenmediği bir sertifikayla, örneğin kendinden imzalı bir sertifikayla imzalanmış bir Windows uygulaması hiçbir güncelleme kurmaz ve nedenini söyler.",
    'What the build checks':
        'Derleme neleri denetler',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        "`crossbind app build`; `url` https (ya da localhost'ta http) olmadıkça ve bir manifest göstermedikçe, açık anahtar geçerli olmadıkça, `package.json` sürümü semver olmadıkça ve özel anahtar açık anahtarın çifti olmadıkça derlemeden önce durur.",
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'Bunların hepsini [updater](/extensions/updater/) uzantısı yapar; bir masaüstü uygulamasında yalnızca yapılandırması onu listelediğinde bulunur. Başvuru belgesinin tamamı: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
