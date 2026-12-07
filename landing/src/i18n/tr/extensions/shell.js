// The shell extension's page, its README (extensions/shell/README.md), in Turkish, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Uygulamanın dışındaki adresleri ve dosyaları açar, onları dosya yöneticisinde gösterir, çöp kutusuna taşır.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Her uygulamada bulunduran `@crossbind/extension-app` ile gelir. Seçeneklerini ayarlayan bir uygulama onu kurar ve `crossbind.config.js` içinde bu seçeneklerle birlikte listeler:',
    Use: 'Kullanım',
    Options: 'Seçenekler',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`openPath`, `shell.openPath` fonksiyonunun dosya açabileceği yerleri listeler: `data`, `cache`, `logs` ve `picked`. O olmadan hiçbir yerde açamaz, çünkü bir programı açmak onu çalıştırmak demektir. `shell.revealInFolder` ve `shell.trash`, uygulamanın kendi klasörlerine ve bir diyalogun bu çalışma süresince seçtiklerine ulaşır. Bunları `invoke()` ile adlarıyla çağıran uygulamanın native kodu her yola ulaşır. Bir uzantının sunduğu kaynaktan (origin) gelen `project` rolündeki bir sayfa, her sayfa gibi yalnızca bir http, https ya da mailto adresi için `shell.openExternal` fonksiyonuna ulaşır.',
    Platforms: 'Platformlar',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        "`shell.openExternal` macOS, Linux, Windows ve iOS'ta; diğerleri yalnızca masaüstünde.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`shell` rolünü üstlenir. `replaces: 'shell'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['shell']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        'Her fonksiyon [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) içinde.',
};
