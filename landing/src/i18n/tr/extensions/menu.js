// The menu extension's page, its README (extensions/menu/README.md), in Turkish, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Uygulamanın menüleri ve bağlam menüleri, tepsi simgesi ve sistem bildirimleri.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Kimliği olan bir öğeye tıklamak `menu` olayıdır; `menu.popup` sayfanın bir noktasında bağlam menüsü açar.',
    Platforms: 'Platformlar',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        "macOS, Linux ve Windows; `menu.setDock` yalnızca macOS'ta. Telefonda her çağrı reddedilir. Linux'ta tepsi ve bildirimleri D-Bus üzerinden gider; Windows'ta bir bildirim, tepsi simgesinin balonu olarak görünür.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `without: ['menu']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "`menu`, `notification` ve `tray` rollerini üstlenir. `replaces: 'menu'` taşıyan bir uzantı yalnızca o rolü alır, gerisi bu uzantıda kalır; `crossbind.config.js` içindeki `without: ['menu']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/using-extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [referans](/reference/extension-api/host/#the-host-s-own-extensions) gösterir.",
    "[The reference](/reference/js/app/#menus) has the menus' items, and [Tray and notifications](/reference/js/app/#tray-and-notifications) the rest.":
        'Menülerin öğeleri [referansta](/reference/js/app/#menus), gerisi de [Tepsi simgesi ve bildirimler](/reference/js/app/#tray-and-notifications) bölümünde.',
};
