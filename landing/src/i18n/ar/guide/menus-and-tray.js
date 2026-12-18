// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Arabic, keyed by its English.
export default {
    'Menus and tray': 'القوائم وعلبة النظام',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'منح تطبيق سطح المكتب قوائمه، وقائمة سياق، وقائمة Dock، وأيقونة في علبة النظام، وإشعارات النظام، من صفحته.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'تعيّن صفحة تطبيق سطح المكتب قوائم نافذتها، وتفتح قائمة حيث ينقر المستخدم بزر الماوس الأيمن، وتضع أيقونة التطبيق في شريط القوائم أو منطقة الإعلام، وكل ذلك عبر `@crossbind/extension-app/page`. وتصل النقرات عليها إلى الصفحة كأحداث.',
    "The window's menus": 'قوائم النافذة',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'تُعيَّن القوائم عبر `menu.set`، والقوائم القياسية بدورها، ويُستمع إلى النقرات على العناصر الخاصة بك كالحدث `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'لتغيير عنصر، تُعيَّن القوائم من جديد: فكل استدعاء يستبدل السابق. وعلى macOS تأتي بعد قائمة التطبيق التي يحتفظ بها التطبيق؛ وعلى Windows و Linux تكون شريطًا في النافذة. وأشكال العناصر، والأدوار، واختصارات لوحة المفاتيح، وما تعرضه كل منصة: [القوائم](/reference/js/app/#menus).',
    'A context menu': 'قائمة السياق',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        'يفتح `menu.popup` قائمة حيث ينقر المستخدم بزر الماوس الأيمن، عند نقطة الحدث، ويُجيب بمعرّف العنصر الذي نُقر عليه، أو `null`. ويمنع `preventDefault()` ظهور قائمة عارض الويب نفسه:',
    'iOS and Android apps open no menu of this kind.': 'لا تفتح تطبيقات iOS و Android قائمة من هذا النوع.',
    "The Dock's menu": 'قائمة Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'على macOS، يضع `menu.setDock` عناصر في قائمة أيقونة التطبيق في Dock، فوق عناصر النظام نفسه. والنقرات عليها هي الحدث `menu` أيضًا:',
    'Tray and notifications': 'علبة النظام والإشعارات',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        'يضع `tray.set` أيقونة التطبيق في شريط القوائم في macOS، أو منطقة الإعلام في Windows، أو علبة الحالة في سطح مكتب Linux، مع تلميح شاشة وقائمة، ويعرض `notification.show` إشعارات النظام. والنقرات عليها أحداث كذلك:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'أيقونة علبة النظام هي أيقونة التطبيق، من `app({ icon })`. وأين تُفتح قائمتها على كل منصة، وكيف يسأل macOS المستخدم قبل أول إشعار: [علبة النظام والإشعارات](/reference/js/app/#tray-and-notifications).',
};
