// The snap extension's page, its README (extensions/snap/README.md), in Turkish, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        "Bir Linux uygulamasının Snap Store için sıkı yalıtılmış snap'i.",
    npm: 'npm',
    Source: 'Kaynak',
    Use: 'Kullanım',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        "Ardından bir Linux derlemesi, uygulamanın klasörünün yanına uygulamanın ve mimarisinin adını taşıyan bir `.snap` yazar. İçinde yalnızca uygulama vardır: WebKitGTK ve GTK, snapd'nin onunla birlikte kurduğu GNOME çalışma zamanı snap'inden gelir.",
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        "Bir Linux makinesinde `sudo snap install --dangerous ./my-app-linux-x64.snap` ile deneyin, sonra [`snapStore()`](/guide/snap-store/) ile Snap Store'a gönderin.",
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Uygulamayı Store günceller. `1.2.3-beta.1` gibi bir ön sürümü yalnızca `edge` ve `beta` kanallarına alır.',
    Permissions: 'İzinler',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        "Bir snap yalnızca plug'larının adını verdiği şeylere erişir. Uygulama pencerelerini, sesi, ağı, oturum açmayı ve kullanıcının dosyalarını sormadan alır. `plugs`, `camera` ve `audio-record` gibi başkalarını [snapd'deki adlarıyla](https://snapcraft.io/docs/supported-interfaces) ekler. Bu ikisini kullanıcı sistem ayarlarından ya da `sudo snap connect my-app:camera` ile açar ve uygulamayı yeniden başlatır.",
    Platforms: 'Platformlar',
    'Linux, x64 and arm64.': 'Linux, x64 ve arm64.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Yükleyicisi olan `snap` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `without: ['snap']` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [referans](/reference/extension-api/publishers/#installers) anlatır.",
};
