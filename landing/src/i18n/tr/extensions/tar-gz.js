// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Turkish, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Bir Linux arşivi; Linux uygulaması kendini ondan günceller.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app that lists `updater()` updates itself from it.':
        'Bir Linux derlemesi, klasörünün yanına uygulamanın adını taşıyan bir `.tar.gz` yazar: içinde, kullanıcının yazabildiği her yere açılan ve hiçbir şey kaydetmeyen uygulama vardır. `updater()` listeleyen bir Linux uygulaması kendini ondan günceller.',
    Platforms: 'Platformlar',
    'Linux, x64 and arm64.': 'Linux, x64 ve arm64.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `tar-gz` with an installer takes its place, and `without: ['tar-gz']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Yükleyicisi olan `tar-gz` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `without: ['tar-gz']` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [referans](/reference/extension-api/publishers/#installers) anlatır.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "Tüm yükleyiciler [referansta](/reference/app/installers/#installers); `app({ installers })` da bir derlemenin çalıştırdıklarını adlandırır, örneğin `['dmg']`.",
};
