// The nsis extension's page, its README (extensions/nsis/README.md), in Turkish, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Bir Windows kurulum programı; Windows uygulaması kendini ondan günceller.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Bir Windows derlemesi, klasörünün yanına uygulamanın adını taşıyan bir `-setup.exe` yazar. Bu program uygulamayı geçerli kullanıcı için; bir Başlat menüsü kısayolu, URL şemaları, dosya türleri ve bir kaldırma programıyla birlikte kurar. Ayarlar, uygulamayı yayıncısı `package.json` dosyasındaki `author` olarak listeler. Ortamda bir imzalama anahtarı varsa kurulum programı ve kaldırma programı imzalanır. `app.updater` kullanan bir Windows uygulaması kendini ondan günceller.',
    Platforms: 'Platformlar',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        "Kurulum programının içerdiği stub'ı ve eklentileri gelen NSIS 3.11'in lisansını (zlib, System eklentisi için MIT) `third_party/nsis/` içinde taşır; kökeni oradaki README'de.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Yükleyicisi olan `nsis` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['nsis'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) anlatır.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Tüm yükleyiciler [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) içinde; `app.installers` da bir derlemenin çalıştırdıklarını adlandırır, örneğin `['dmg']`.",
};
