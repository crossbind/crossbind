// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Menus and tray': '選單與系統匣',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        '從頁面為桌面應用程式設定選單、內容選單、Dock 選單、系統匣圖示和系統通知。',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        '桌面應用程式的頁面可以透過 `@crossbind/extension-app/page` 設定視窗的選單、在使用者按右鍵的位置開啟選單，以及把應用程式圖示放到選單列或通知區域中。對它們的點按會以事件的形式傳給頁面。',
    "The window's menus": '視窗的選單',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        '用 `menu.set` 設定選單，標準選單依其角色（role）指定，並透過 `menu` 事件監聽你的選單項目被點按：',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        '要變更某個選單項目，請重新設定選單：每次呼叫都會取代上一次的設定。在 macOS 上，它們位於應用程式選單之後，應用程式選單由應用程式保留；在 Windows 和 Linux 上，它們是視窗中的一條選單列。選單項目的結構、角色、快速鍵以及各平台顯示的內容：[選單](/reference/js/app/#menus)。',
    'A context menu': '內容選單',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` 會在使用者按右鍵的位置（也就是事件的座標）開啟選單，並回傳被點按選單項目的 id，或 `null`。`preventDefault()` 會讓 webview 自己的選單不出現：',
    'iOS and Android apps open no menu of this kind.': 'iOS 和 Android 應用程式不會開啟這類選單。',
    "The Dock's menu": 'Dock 選單',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        '在 macOS 上，`menu.setDock` 會把選單項目放進應用程式 Dock 圖示的選單中，位於系統自帶的選單項目之上。對它們的點按同樣是 `menu` 事件：',
    'Tray and notifications': '系統匣與通知',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` 會把應用程式圖示連同工具提示和選單放到 macOS 選單列、Windows 通知區域或 Linux 桌面的系統匣中，`notification.show` 則會顯示系統通知。對它們的點按同樣是事件：',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        '系統匣圖示就是應用程式的圖示，來自 `app({ icon })`。它的選單在各平台上的開啟位置，以及 macOS 如何在第一次通知前徵求使用者同意：[系統匣與通知](/reference/js/app/#tray-and-notifications)。',
};
