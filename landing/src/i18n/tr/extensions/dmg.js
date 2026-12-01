// The dmg extension's page, its README (extensions/dmg/README.md), in Turkish, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.':
        "Bir macOS disk imajı; Apple'ın notarize ettiği de budur.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        "Bir macOS derlemesi, uygulamanın yanına onun adını taşıyan bir `.dmg` yazar: içinde uygulama ve Applications bağlantısı olan bir pencere; kullanıcı uygulamayı oraya sürükler. Bir Developer ID ve bir App Store Connect anahtarıyla Apple'ın notarize ettiği şey bu disk imajıdır.",
    Platforms: 'Platformlar',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Yükleyicisi olan `dmg` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['dmg'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) anlatır.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Tüm yükleyiciler [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) içinde; `app.installers` da bir derlemenin çalıştırdıklarını adlandırır, örneğin `['dmg']`.",
};
