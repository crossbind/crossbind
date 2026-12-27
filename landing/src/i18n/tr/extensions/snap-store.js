// The snap-store extension's page, its README (extensions/snap-store/README.md), in Turkish, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        "Bir Linux uygulamasının snap'lerini Snap Store'un bir test kanalına gönderir, test kullanıcılarındakini herkese yayınlar ve uygulamanın sayfasını gönderir.",
    npm: 'npm',
    Source: 'Kaynak',
    Install: 'Kurulum',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Bu, ikisini de uygulamanın paket yöneticisiyle kurar ve uygulamanın `crossbind.config.js` dosyasında listeler:',
    Use: 'Kullanım',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        "Bir yükleme, her mimari için bir snap derler ve onu bir test kanalına koyar: `--channel`, `beta` ya da `candidate` demedikçe `edge`. Bir yayın, derleme yapmadan test kanallarındaki en yeni snap'leri `stable` kanalına koyar; `--rollout` onları önce cihazların bir yüzdesine verir. `store/snap-store` içindeki sayfa bir yayınla ya da `crossbind store snap-store --send` ile tek başına gider.",
    Platforms: 'Platformlar',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        '[`snap()`](/extensions/snap/) ile paketlenen bir Linux uygulaması.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        'Neye ihtiyaç duyduğu, nasıl oturum açtığı ve sayfanın dosyaları [rehberde](/guide/snap-store/).',
};
