// The page-drops extension's page, its README (extensions/page-drops/README.md), in Vietnamese, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Đường dẫn của các file được thả vào trang desktop, thứ mà trang web không bao giờ nhận được.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Khi người dùng thả file vào một trang desktop, trang nhận sự kiện `drop`, `{ paths, x, y }`: đường dẫn tuyệt đối của chúng, thứ mà trang web không bao giờ nhận được, và vị trí chúng được thả. Sự kiện `drop` riêng của trang vẫn xảy ra, kèm các `File` của nó.',
    Platforms: 'Nền tảng',
    'macOS, Linux and Windows.': 'macOS, Linux và Windows.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `page-drops`. Một extension có `replaces: 'page-drops'` sẽ nhận vai trò đó; `app: { without: ['page-drops'] }` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
