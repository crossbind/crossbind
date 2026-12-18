// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Indonesian, keyed by its English.
export default {
    'Menus and tray': 'Menu dan baki',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Beri aplikasi desktop menu, menu konteks, menu Dock, ikon di baki, dan pemberitahuan sistem, dari halamannya.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'Halaman aplikasi desktop mengatur menu jendelanya, membuka menu di tempat pengguna mengeklik kanan, dan menempatkan ikon aplikasi di bilah menu atau area notifikasi, semuanya melalui `@crossbind/extension-app/page`. Klik pada elemen-elemen tersebut sampai ke halaman sebagai kejadian.',
    "The window's menus": 'Menu jendela',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Atur menu dengan `menu.set`, menu standar berdasarkan perannya, dan dengarkan klik pada item Anda sebagai kejadian `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Untuk mengubah item, atur menu lagi: setiap panggilan menggantikan panggilan terakhir. Di macOS, menu mengikuti menu aplikasi, yang tetap dipegang aplikasi; di Windows dan Linux, menu berupa bilah di jendela. Bentuk item, peran, pintasan, dan apa yang ditampilkan setiap platform: [Menu](/reference/js/app/#menus).',
    'A context menu': 'Menu konteks',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` membuka menu di tempat pengguna mengeklik kanan, pada titik kejadian, dan menjawab dengan id item yang diklik, atau `null`. `preventDefault()` mencegah munculnya menu milik webview sendiri:',
    'iOS and Android apps open no menu of this kind.': 'Aplikasi iOS dan Android tidak membuka menu jenis ini.',
    "The Dock's menu": 'Menu Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'Di macOS, `menu.setDock` menempatkan item di menu ikon Dock aplikasi, di atas item milik sistem sendiri. Klik pada item tersebut juga merupakan kejadian `menu`:',
    'Tray and notifications': 'Baki dan pemberitahuan',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` menempatkan ikon aplikasi di bilah menu macOS, area notifikasi Windows, atau baki status desktop Linux, dengan tipsalat (tooltip) dan menu, dan `notification.show` menampilkan pemberitahuan sistem. Klik pada elemen-elemen tersebut juga merupakan kejadian:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'Ikon baki adalah ikon aplikasi, dari `app({ icon })`. Tempat menunya terbuka di setiap platform, dan cara macOS meminta izin pengguna sebelum pemberitahuan pertama: [Baki dan pemberitahuan](/reference/js/app/#tray-and-notifications).',
};
