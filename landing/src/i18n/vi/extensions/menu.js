// The menu extension's page, its README (extensions/menu/README.md), in Vietnamese, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Menu và menu ngữ cảnh của ứng dụng, biểu tượng khay hệ thống và thông báo hệ thống.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Một cú nhấp vào mục có id là sự kiện `menu`; `menu.popup` mở một menu ngữ cảnh tại điểm của trang.',
    Platforms: 'Nền tảng',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux và Windows; `menu.setDock` chỉ có trên macOS. Trên điện thoại, mọi lời gọi đều reject. Khay hệ thống Linux và các thông báo của nó đi qua D-Bus, và thông báo trên Windows hiện dưới dạng bong bóng từ biểu tượng khay.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `without: ['menu']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Extension này giữ các vai trò `menu`, `notification` và `tray`. Một extension có `replaces: 'menu'` chỉ nhận vai trò đó, và extension này giữ phần còn lại; `without: ['menu']` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/using-extensions/#replace) chỉ cách làm, và [tài liệu tham khảo](/reference/extension-api/host/#the-host-s-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    "[The reference](/reference/js/app/#menus) has the menus' items, and [Tray and notifications](/reference/js/app/#tray-and-notifications) the rest.":
        '[Tài liệu tham khảo](/reference/js/app/#menus) có các mục của menu, và [Khay hệ thống và thông báo](/reference/js/app/#tray-and-notifications) có phần còn lại.',
};
