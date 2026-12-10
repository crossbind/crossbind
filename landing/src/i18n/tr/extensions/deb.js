// The deb extension's page, its README (extensions/deb/README.md), in Turkish, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        "Bağımlılıkları WebKitGTK'yı getiren, Linux için bir Debian paketi.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        "Bir Linux derlemesi, klasörünün yanına uygulamanın adını taşıyan bir `.deb` yazar. Bağımlılıkları, uygulamanın üzerinde çalıştığı WebKitGTK ve GTK'yı ve uzantılarının listelediği her şeyi getirir.",
    Platforms: 'Platformlar',
    'Linux, x64 and arm64.': 'Linux, x64 ve arm64.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `deb` with an installer takes its place, and `without: ['deb']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Yükleyicisi olan `deb` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `without: ['deb']` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [referans](/reference/extension-api/publishers/#installers) anlatır.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "Tüm yükleyiciler [referansta](/reference/app/installers/#installers); `app({ installers })` da bir derlemenin çalıştırdıklarını adlandırır, örneğin `['dmg']`.",
};
