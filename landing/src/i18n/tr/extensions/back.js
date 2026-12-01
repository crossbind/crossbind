// The back extension's page, its README (extensions/back/README.md), in Turkish, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        "Android'in Geri tuşu; sayfa, Geri'nin kapattığı bir şeyi gösterirken onu üstlenir.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        "`back.take(listener)`, uygulama Geri'yi sayfa için tuttuğunda, onu bırakan fonksiyonla çözümlenir. Geri üstlenildiği sürece her Geri `listener`'ı çağırır ve başka hiçbir şey yapmaz: sayfanın geçmişi olduğu yerde kalır, uygulama da önde kalır. Birden çok üstlenen varsa bir Geri'yi yalnızca en yenisi duyar; o bıraktığında sonraki Geri'yi ondan önceki duyar. Klavye açıkken Geri, hiç üstlenen yokken olduğu gibi klavyenindir: klavyeyi kapatır ve onu hiçbir listener duymaz; sonraki Geri en yeni üstlenenindir. Üstlenen yoksa Geri uygulamanın kendisinindir: önce sayfanın geçmişinde geri gider, geçmiş kalmadığında da sistemin kendi geri hareketiyle, çıkış animasyonu görünerek uygulamadan çıkar.",
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        "Bırakan fonksiyon hiçbir şey döndürmez ve yeniden çağrılabilir. Yeniden yüklenerek ya da başka bir sayfaya geçilerek giden bir sayfa, üstlendiği her şeyi bırakır. Hata fırlatan bir `listener` Geri'yi üstlenilmiş bırakır; hatası da yakalanmamış her hata gibi sayfanındır.",
    Platforms: 'Platformlar',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        "Android'de, `app` rolündeki sayfalar için: crossbind uygulamasındaki bir projenin sayfası gibi başka roldeki bir sayfa, host'un rol için kullandığı sözlerle reddedilir. macOS, iOS, Linux ve Windows'ta Geri yoktur: orada `back.take`, hiçbir şey yapmayan, uygulamadan hiçbir şey istemeyen ve `listener`'ı hiç çağırmayan bir fonksiyonla çözümlenir.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`back` rolünü üstlenir. `replaces: 'back'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['back'] }` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        'Uygulamanın diğer fonksiyonları [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) içinde.',
};
