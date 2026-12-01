// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Turkish, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Bir Linux arşivi; Linux uygulaması kendini ondan günceller.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Bir Linux derlemesi, klasörünün yanına uygulamanın adını taşıyan bir `.tar.gz` yazar: içinde, kullanıcının yazabildiği her yere açılan ve hiçbir şey kaydetmeyen uygulama vardır. `app.updater` kullanan bir Linux uygulaması kendini ondan günceller.',
    Platforms: 'Platformlar',
    'Linux, x64 and arm64.': 'Linux, x64 ve arm64.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Yükleyicisi olan `tar-gz` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['tar-gz'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) anlatır.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Tüm yükleyiciler [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) içinde; `app.installers` da bir derlemenin çalıştırdıklarını adlandırır, örneğin `['dmg']`.",
};
