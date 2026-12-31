// The guide's "App languages" page (src/guide/pages/app-languages.js) in Vietnamese, keyed by its English.
export default {
    'App languages': 'Ngôn ngữ của ứng dụng',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Hiện ứng dụng crossbind bằng ngôn ngữ của người dùng và cho họ chọn ngôn ngữ khác ngay trong ứng dụng.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Liệt kê các ngôn ngữ mà trang của bạn có. Ứng dụng mở bằng ngôn ngữ mà hệ thống của người dùng ưu tiên, và trang của bạn có thể cho chọn các ngôn ngữ còn lại.',
    'List the languages': 'Liệt kê các ngôn ngữ',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Thêm `languages` vào `app()`, ngôn ngữ mặc định đứng đầu. Nêu lý do dùng mỗi thiết bị bằng tất cả các ngôn ngữ đó.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Giờ đây hệ thống liệt kê các ngôn ngữ này cho ứng dụng của bạn, đồng thời hiện hộp thoại của chính nó và menu của ứng dụng macOS bằng ngôn ngữ đang dùng.',
    'Show the page in it': 'Hiện trang bằng ngôn ngữ đó',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` trả về ngôn ngữ cần hiện. Lời văn của trang là của bạn: hãy tải bằng bất kỳ thư viện i18n nào, hoặc từ một tệp cho mỗi ngôn ngữ.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'Sự kiện `active` đến khi ứng dụng trở lại phía trước; trong lúc đó, người dùng có thể đã đổi ngôn ngữ trong phần cài đặt của hệ thống.',
    'Let the user choose': 'Cho người dùng chọn',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` giữ một ngôn ngữ cho ứng dụng này, còn `null` lại theo hệ thống. Kết quả trả về giống như `read()`, nên trang đổi ngay lập tức.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'Trên iOS, macOS và Android 13 trở lên, lựa chọn này là cài đặt của chính hệ thống dành cho ứng dụng, nên ứng dụng và phần cài đặt của hệ thống luôn khớp nhau. Android 12, Windows và Linux không có cài đặt như vậy, nên ứng dụng tự giữ lựa chọn.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Những gì hệ thống vẽ, như menu của ứng dụng macOS, chuyển sang ngôn ngữ mới vào lần mở ứng dụng tiếp theo. Xem [các hàm](/reference/js/app/#language) và [các cài đặt](/reference/app/window/#settings).',
    'Right-to-left languages': 'Ngôn ngữ viết từ phải sang trái',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Đặt `dir="rtl"` trên trang cho tiếng Ả Rập, tiếng Do Thái hoặc tiếng Ba Tư, và viết style bằng các thuộc tính logic, chẳng hạn `margin-inline-start`.',
};
