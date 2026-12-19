// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Japanese, keyed by its English.
export default {
    'Menus and tray': 'メニューとトレイ',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'デスクトップアプリに、ページからメニュー、コンテキストメニュー、Dock のメニュー、トレイのアイコン、システム通知を与えます。',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'デスクトップアプリのページは、すべて `@crossbind/extension-app/page` を通じて、ウィンドウのメニューを設定し、ユーザーが右クリックした場所にメニューを開き、アプリのアイコンをメニューバーや通知領域に置きます。それらのクリックはイベントとしてページに届きます。',
    "The window's menus": 'ウィンドウのメニュー',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        '`menu.set` でメニューを設定し（標準のメニューは役割で指定します）、独自の項目のクリックを `menu` イベントとして受け取ります：',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        '項目を変更するには、メニューをもう一度設定します：呼び出すたびに前の設定が置き換えられます。macOS では、アプリが保持するアプリメニューの後に続き、Windows と Linux ではウィンドウ内のバーになります。項目の形、役割、キーボードショートカット、各プラットフォームでの表示：[メニュー](/reference/js/app/#menus)。',
    'A context menu': 'コンテキストメニュー',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` は、ユーザーが右クリックした場所（イベントの位置）にメニューを開き、クリックされた項目の ID か `null` を返します。`preventDefault()` で WebView 自身のメニューを抑止します：',
    'iOS and Android apps open no menu of this kind.': 'iOS と Android のアプリでは、この種類のメニューは開きません。',
    "The Dock's menu": 'Dock のメニュー',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'macOS では、`menu.setDock` がアプリの Dock アイコンのメニューに、システム自身の項目より上に項目を追加します。そのクリックも `menu` イベントです：',
    'Tray and notifications': 'トレイと通知',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` は、ツールチップとメニューを付けて、アプリのアイコンを macOS のメニューバー、Windows の通知領域、Linux デスクトップのシステムトレイに置き、`notification.show` はシステム通知を表示します。それらのクリックもイベントです：',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'トレイのアイコンは、`app({ icon })` で指定したアプリのアイコンです。各プラットフォームでメニューが開く場所と、macOS が最初の通知の前にユーザーに許可を求める方法：[トレイと通知](/reference/js/app/#tray-and-notifications)。',
};
