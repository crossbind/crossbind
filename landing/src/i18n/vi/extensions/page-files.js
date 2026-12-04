// The page-files extension's page, its README (extensions/page-files/README.md), in Vietnamese, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Trình chọn file của hệ thống cho thẻ input file của trang, trên macOS và Android.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Thẻ input file của trang mở trình chọn file của hệ thống, với các loại file và lựa chọn nhiều file mà thẻ input yêu cầu. Trình chọn đóng lại nếu trang của nó rời đi trước khi người dùng chọn: khi một trang khác thay thế nó, origin của nó kết thúc hoặc cửa sổ của nó đóng lại.',
    Platforms: 'Nền tảng',
    'macOS and Android; the other webviews show their own picker.':
        'macOS và Android; các webview khác hiển thị trình chọn riêng của chúng.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `page-files`. Một extension có `replaces: 'page-files'` sẽ nhận vai trò đó; `app: { without: ['page-files'] }` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
