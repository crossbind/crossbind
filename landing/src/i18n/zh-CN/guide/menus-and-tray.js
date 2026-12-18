// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Chinese (China), keyed by its English.
export default {
    'Menus and tray': '菜单与托盘',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        '从页面为桌面应用设置菜单、上下文菜单、程序坞菜单、托盘图标和系统通知。',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        '桌面应用的页面可以通过 `@crossbind/extension-app/page` 设置窗口的菜单、在用户右键点击的位置打开菜单，以及把应用图标放到菜单栏或通知区域中。对它们的点击会以事件的形式传给页面。',
    "The window's menus": '窗口的菜单',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        '用 `menu.set` 设置菜单，标准菜单按其角色（role）指定，并通过 `menu` 事件监听你的菜单项的点击：',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        '要修改某个菜单项，请重新设置菜单：每次调用都会替换上一次的设置。在 macOS 上，它们位于应用菜单之后，应用菜单由应用保留；在 Windows 和 Linux 上，它们是窗口中的一个菜单栏。菜单项的结构、角色、快捷键以及各平台显示的内容：[菜单](/reference/js/app/#menus)。',
    'A context menu': '上下文菜单',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` 会在用户右键点击的位置（即事件的坐标）打开菜单，并返回被点击菜单项的 id，或 `null`。`preventDefault()` 会阻止 webview 自己的菜单出现：',
    'iOS and Android apps open no menu of this kind.': 'iOS 和 Android 应用不会打开这类菜单。',
    "The Dock's menu": '程序坞菜单',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        '在 macOS 上，`menu.setDock` 会把菜单项放进应用程序坞图标的菜单中，位于系统自带的菜单项之上。对它们的点击同样是 `menu` 事件：',
    'Tray and notifications': '托盘与通知',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` 会把应用图标连同工具提示和菜单放到 macOS 菜单栏、Windows 通知区域或 Linux 桌面的系统托盘中，`notification.show` 则显示系统通知。对它们的点击同样是事件：',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        '托盘图标就是应用的图标，来自 `app({ icon })`。它的菜单在各平台上的打开位置，以及 macOS 如何在第一次通知前征求用户同意：[托盘与通知](/reference/js/app/#tray-and-notifications)。',
};
