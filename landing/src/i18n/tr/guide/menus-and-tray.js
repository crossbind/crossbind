// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Turkish, keyed by its English.
export default {
    'Menus and tray': 'Menüler ve tepsi simgesi',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Bir masaüstü uygulamasına sayfasından menülerini, bir bağlam menüsünü, bir Dock menüsünü, tepside bir simgeyi ve sistemin bildirimlerini verin.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'Bir masaüstü uygulamasının sayfası, hepsini `@crossbind/extension-app/page` üzerinden yaparak penceresinin menülerini ayarlar, kullanıcının sağ tıkladığı yerde bir menü açar ve uygulamanın simgesini menü çubuğuna ya da bildirim alanına koyar. Tıklamaları sayfaya olay olarak ulaşır.',
    "The window's menus": 'Pencerenin menüleri',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Menüleri `menu.set` ile, standart olanları rolleriyle ayarlayın; öğelerinizin tıklamalarını da `menu` olayı olarak dinleyin:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        "Bir öğeyi değiştirmek için menüleri yeniden ayarlayın: her çağrı bir öncekinin yerini alır. macOS'ta menüler, uygulamanın koruduğu uygulama menüsünden sonra gelir; Windows ve Linux'ta penceredeki bir çubuktur. Öğe biçimleri, roller, kısayollar ve her platformun gösterdikleri: [Menüler](/reference/js/app/#menus).",
    'A context menu': 'Bir bağlam menüsü',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        "`menu.popup`, kullanıcının sağ tıkladığı yerde, olayın noktasında bir menü açar ve tıklanan öğenin id'sini ya da `null` döndürür. `preventDefault()`, webview'ın kendi menüsünü uzak tutar:",
    'iOS and Android apps open no menu of this kind.': 'iOS ve Android uygulamaları bu türden bir menü açmaz.',
    "The Dock's menu": 'Dock menüsü',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        "macOS'ta `menu.setDock`, uygulamanın Dock simgesinin menüsüne, sistemin kendi öğelerinin üstüne öğeler koyar. Tıklamaları da `menu` olayıdır:",
    'Tray and notifications': 'Tepsi simgesi ve bildirimler',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set`, uygulamanın simgesini bir araç ipucu ve bir menüyle birlikte macOS menü çubuğuna, Windows bildirim alanına ya da bir Linux masaüstünün durum tepsisine koyar; `notification.show` ise sistemin bildirimlerini gösterir. Tıklamaları da birer olaydır:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        "Tepsi simgesi uygulamanınkidir ve `app({ icon })` ile verilir. Menüsünün her platformda nerede açıldığı ve macOS'un ilk bildirimden önce kullanıcıya nasıl sorduğu: [Tepsi simgesi ve bildirimler](/reference/js/app/#tray-and-notifications).",
};
