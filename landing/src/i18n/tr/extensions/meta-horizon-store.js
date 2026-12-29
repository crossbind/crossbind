// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Turkish, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        "Bir Android uygulamasını Meta Horizon Store'un bir test kanalına gönderir ve test kullanıcılarındakini herkese yayınlar.",
    npm: 'npm',
    Source: 'Kaynak',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Bu, onu uygulamanın paket yöneticisiyle kurar ve uygulamanın `crossbind.config.js` dosyasında listeler:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        "`appId`, Meta'nın panelinin Development › API altında gösterdiği App ID'dir. `ageGroup`; `TEENS_AND_ADULTS`, `MIXED_AGES` ya da `CHILDREN` olur.",
    Use: 'Kullanım',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        "Bir yükleme APK'yı derler, uygulamanın yayın anahtarıyla imzalar ve bir test kanalına koyar: `--channel` başka birini adlandırmadıkça `alpha`. `store/meta-horizon-store/release_notes.txt` içindeki metin, sürüm notları olarak onunla gider. Bir yayın, derleme yapmadan test kanallarındaki en yeni derlemeyi mağazaya kopyalar. Panelde kendi hesabınızı da test kanalına davet edin: Meta, kanalın derlemelerini yalnızca üyelerine gösterir ve bir yayının onları görmesi gerekir.",
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        "Yeni bir uygulama, panelde Submit for Review düğmesine bastığınızda Meta'nın incelemesine gider. Meta onayladıktan sonra bir yayın herkese aynı anda çıkar. Uygulamanın sayfası, görselleri ve kademeli yayın yalnızca panelde ayarlanır. [Kılavuz](/guide/meta-horizon-store/), kuruluşunuzun doğrulanmasından incelemeye kadar bunların hepsini adım adım anlatır.",
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        "Bir yükleme [Meta'nın `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/) programını PATH'ten ya da `crossbind config set OVR_PLATFORM_UTIL` ile belirtilen yerden çalıştırır. Terminalde, panelin Account › Account settings altında oluşturduğu hesap belirtecinizi sorar ve sistemin anahtar zincirinde saklar. CI, `CROSSBIND_META_HORIZON_STORE_TOKEN` değişkenini ayarlar. Meta'nın programı belirteci komut satırından alır; program çalışırken makinenin diğer kullanıcıları onu orada görebilir.",
    Platforms: 'Platformlar',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        '[`quest()`](/extensions/quest/) ile bir pencerede açılan ya da VR sahnesi olan bir Android uygulaması.',
};
