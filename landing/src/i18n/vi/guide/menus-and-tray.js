// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Vietnamese, keyed by its English.
export default {
    'Menus and tray': 'Menu và khay hệ thống',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Cho ứng dụng desktop các menu, một menu ngữ cảnh, một menu Dock, một biểu tượng trong khay hệ thống và thông báo của hệ thống, từ trang của nó.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'Trang của một ứng dụng desktop đặt menu cho cửa sổ, mở một menu tại nơi người dùng nhấp chuột phải, và đặt biểu tượng của ứng dụng lên thanh menu hoặc vùng thông báo, tất cả qua `@crossbind/extension-app/page`. Các lần nhấp vào chúng đến trang dưới dạng sự kiện.',
    "The window's menus": 'Menu của cửa sổ',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Đặt menu bằng `menu.set`, các menu chuẩn theo vai trò của chúng, và lắng nghe các lần nhấp vào mục của bạn qua sự kiện `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Để thay đổi một mục, hãy đặt lại menu: mỗi lời gọi thay thế lời gọi trước. Trên macOS, chúng nằm sau menu ứng dụng, thứ ứng dụng giữ lại; trên Windows và Linux, chúng là một thanh trong cửa sổ. Dạng của mục, vai trò, phím tắt và những gì mỗi nền tảng hiển thị: [Menu](/reference/js/app/#menus).',
    'A context menu': 'Menu ngữ cảnh',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` mở một menu tại nơi người dùng nhấp chuột phải, ở vị trí của sự kiện, và trả về id của mục được nhấp, hoặc `null`. `preventDefault()` ngăn menu riêng của webview xuất hiện:',
    'iOS and Android apps open no menu of this kind.': 'Ứng dụng iOS và Android không mở loại menu này.',
    "The Dock's menu": 'Menu của Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'Trên macOS, `menu.setDock` đặt các mục vào menu của biểu tượng ứng dụng trên Dock, phía trên các mục của hệ thống. Các lần nhấp vào chúng cũng là sự kiện `menu`:',
    'Tray and notifications': 'Khay hệ thống và thông báo',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` đặt biểu tượng của ứng dụng lên thanh menu của macOS, vùng thông báo của Windows hoặc khay trạng thái của desktop Linux, kèm tooltip và menu, và `notification.show` hiển thị thông báo của hệ thống. Các lần nhấp vào chúng cũng là sự kiện:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'Biểu tượng trong khay hệ thống là biểu tượng của ứng dụng, từ `app({ icon })`. Menu của nó mở ở đâu trên mỗi nền tảng, và macOS hỏi người dùng thế nào trước thông báo đầu tiên: [Khay hệ thống và thông báo](/reference/js/app/#tray-and-notifications).',
};
