// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Vietnamese, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'Alert, confirm và prompt của trang, dưới dạng hộp thoại của hệ thống.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        '`alert()`, `confirm()` và `prompt()` của trang hiện dưới dạng hộp thoại của chính hệ thống, dưới tên ứng dụng, hoặc với trang thuộc một origin mà extension phục vụ thì dưới nhãn của origin đó, và trang chờ câu trả lời, như trong trình duyệt.',
    Platforms: 'Nền tảng',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows và Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `without: ['page-dialogs']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `page-dialogs`. Một extension có `replaces: 'page-dialogs'` sẽ nhận vai trò đó; `without: ['page-dialogs']` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/using-extensions/#replace) chỉ cách làm, và [tài liệu tham khảo](/reference/extension-api/host/#the-host-s-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Tài liệu tham khảo](/reference/extension-api/page/#the-page-s-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
