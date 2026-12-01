// The zip extension's page, its README (extensions/zip/README.md), in Turkish, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.': "Kurulum programı istemeyenler için bir Windows zip'i.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Bir Windows derlemesi, klasörünün yanına imzalı uygulamanın bir `.zip` dosyasını yazar. Sistemde hiçbir şey kaydetmez.',
    Platforms: 'Platformlar',
    'Windows, x64 and arm64.': 'Windows, x64 ve arm64.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Yükleyicisi olan `zip` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['zip'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) anlatır.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Tüm yükleyiciler [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) içinde; `app.installers` da bir derlemenin çalıştırdıklarını adlandırır, örneğin `['dmg']`.",
};
