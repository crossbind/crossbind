// The updater extension's page, its README (extensions/updater/README.md), in Turkish, keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'Bir uygulamanın kendi güncellemeleri, bütünüyle ya da yalnızca sayfası için; her biri Ed25519 imzasıyla denetlenir.',
    npm: 'npm',
    Source: 'Kaynak',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        "Bu, onu uygulamanın paket yöneticisiyle kurar ve uygulamanın `crossbind.config.js` dosyasında, bir güncellemenin listelendiği manifest'in adresi ve onu denetleyen Ed25519 açık anahtarıyla birlikte listeler:",
    Use: 'Kullanım',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install`, `updater.check` fonksiyonunun bulduğu sürümü indirir, imzası doğrulanınca kurar, sonra uygulamayı kapatıp yenisini açar.',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        "`publicKey` yanında `pageUrl` ile, mağazadan kurulan bir uygulama orada yeni bir sürüm olmadan yeni bir sayfa alır. Bu güncellemeyi `npx crossbind updater build` yapar, `npx crossbind updater upload` onu `uploadTo` ile belirtilen Cloudflare R2 bucket'ına yükler, sayfa da `updater.ready()` ile kalıcı kılar. Adımlar [rehberdedir](/guide/updates/#page-updates).",
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        "`npx crossbind key create updater` anahtar çiftini oluşturur; özel anahtar `CROSSBIND_UPDATER_PRIVATE_KEY` içindeyken yapılan bir derleme, her platformun güncellemesini ve imzalı manifest'ini uygulamanın yanına yazar.",
    Platforms: 'Platformlar',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS, Linux ve Windows. Bir Linux uygulaması kendini `tar-gz` uzantısının ürettiğinden, bir Windows uygulaması da `nsis` uzantısının ürettiğinden günceller. Bir iOS ya da Android uygulaması mağazası üzerinden, MSIX paketinden kurulan bir Windows uygulaması da Windows üzerinden güncellenir: uygulama, sayfasının güncellemelerini almıyorsa orada `updater.check()` reddedilir.',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        "Mac App Store, Microsoft Store ve Snap Store uygulamalarını kendileri günceller: onlara giden derlemelerde updater yalnızca sayfanın güncellemelerini alır. GitHub Releases, uygulamanın en yeni release'ten güncellenmeyeceği durumlarda uyarmak için onun url değerini okur.",
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        'Manifest ve onun nereye konacağı [referansta](/reference/app/updates/).',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        "Bir güncellemeyi Ed25519 ve SHA-512'siyle denetleyen Monocypher 4.0.3'ü (BSD-2-Clause ya da CC0-1.0) `native/monocypher/` içinde taşır; kökeni oradaki README'de.",
};
