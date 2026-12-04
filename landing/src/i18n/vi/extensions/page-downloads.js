// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Vietnamese, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Nơi lưu file tải về của trang, có hỏi trên macOS, iOS và Android và lưu vào Downloads trên Linux.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Một lần tải về mà trang bắt đầu, như một liên kết có thuộc tính `download`, sẽ hỏi nơi lưu: trong bảng lưu file trên macOS, trong bảng xuất của hệ thống trên iOS và trong trình chọn nơi lưu trên Android. Trên Linux, file vào thư mục Downloads của người dùng.',
    Platforms: 'Nền tảng',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android và Linux; trên Windows, WebView2 tự hiển thị các file tải về của nó.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `page-downloads`. Một extension có `replaces: 'page-downloads'` sẽ nhận vai trò đó; `app: { without: ['page-downloads'] }` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
