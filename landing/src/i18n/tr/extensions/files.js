// The files extension's page, its README (extensions/files/README.md), in Turkish, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Sistemin uygulamayı onlarla açtığı dosyalar.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    Options: 'Seçenekler',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })`, uygulamanın açtığı dosya türlerini listeler, örneğin `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. Sayfa, hiçbir uzantının türünün üstlenmediği dosyaları alır. Uygulamada bu uzantı yalnızca bir tür listelendiğinde bulunur.",
    Platforms: 'Platformlar',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS ve Android.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`files` rolünü üstlenir. `replaces: 'files'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['files']` onu dışarıda bırakır. `app({ fileTypes })` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        'Her platformun kuralları [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) içinde.',
};
