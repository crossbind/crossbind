// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Korean, keyed by its English.
export default {
    'Menus and tray': '메뉴와 트레이',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        '페이지에서 데스크톱 앱의 메뉴, 상황에 맞는 메뉴, Dock 메뉴, 트레이 아이콘, 시스템 알림을 설정합니다.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        '데스크톱 앱의 페이지는 모두 `@crossbind/extension-app/page`을 통해 창의 메뉴를 설정하고, 사용자가 마우스 오른쪽 버튼을 클릭한 곳에 메뉴를 열고, 메뉴 막대나 알림 영역에 앱 아이콘을 둡니다. 이들의 클릭은 이벤트로 페이지에 전달됩니다.',
    "The window's menus": '창의 메뉴',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        '`menu.set`으로 메뉴를 설정하고(표준 메뉴는 역할로 지정), 직접 만든 항목의 클릭은 `menu` 이벤트로 받으세요.',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        '항목을 바꾸려면 메뉴를 다시 설정하세요. 호출할 때마다 이전 메뉴를 대체합니다. macOS에서는 앱이 유지하는 앱 메뉴 뒤에 오고, Windows와 Linux에서는 창 안의 막대가 됩니다. 항목의 형태, 역할, 바로 가기 키, 플랫폼별 표시: [메뉴](/reference/js/app/#menus).',
    'A context menu': '상황에 맞는 메뉴',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup`은 사용자가 마우스 오른쪽 버튼을 클릭한 곳, 즉 이벤트의 위치에 메뉴를 열고, 클릭된 항목의 ID 또는 `null`을 반환합니다. `preventDefault()`는 웹뷰 자체의 메뉴가 뜨지 않게 합니다.',
    'iOS and Android apps open no menu of this kind.': 'iOS와 Android 앱은 이런 메뉴를 열지 않습니다.',
    "The Dock's menu": 'Dock 메뉴',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'macOS에서 `menu.setDock`은 앱의 Dock 아이콘 메뉴에서 시스템 자체 항목 위에 항목을 넣습니다. 이 항목의 클릭도 `menu` 이벤트입니다.',
    'Tray and notifications': '트레이와 알림',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set`은 앱 아이콘을 툴팁, 메뉴와 함께 macOS 메뉴 막대, Windows 알림 영역, Linux 데스크톱의 시스템 트레이에 두고, `notification.show`는 시스템 알림을 표시합니다. 이들의 클릭도 이벤트입니다.',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        '트레이 아이콘은 `app({ icon })`에서 온 앱 아이콘입니다. 플랫폼별로 메뉴가 열리는 위치와 첫 알림 전에 macOS가 사용자에게 묻는 방식: [트레이와 알림](/reference/js/app/#tray-and-notifications).',
};
