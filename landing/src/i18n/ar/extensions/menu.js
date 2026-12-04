// The menu extension's page, its README (extensions/menu/README.md), in Arabic, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'قوائم التطبيق وقوائم السياق، وأيقونة علبة النظام، وإشعارات النظام.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'النقر على عنصر له معرّف هو الحدث `menu`؛ ويفتح `menu.popup` قائمة سياق عند نقطة في الصفحة.',
    Platforms: 'المنصات',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS و Linux و Windows؛ و `menu.setDock` خاص بنظام macOS وحده. وعلى الهاتف يفشل كل استدعاء. وتمر علبة النظام في Linux وإشعاراتها عبر D-Bus، ويظهر إشعار Windows كفقاعة من أيقونة علبة النظام.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "يشغل الأدوار `menu` و `notification` و `tray`. ويأخذ ملحق فيه `replaces: 'menu'` ذلك الدور وحده، ويحتفظ هذا الملحق بالبقية؛ ويستبعده `app: { without: ['menu'] }` في `crossbind.config.js`. ويوضح [الدليل](/guide/extensions/#replace) الطريقة، و [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ما يجيب عنه البديل.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) عناصر القوائم، ويضم قسم [علبة النظام والإشعارات](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) البقية.',
};
