// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Vietnamese, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Tải các trang của ứng dụng và những origin nó liệt kê, và mở các liên kết khác mà người dùng nhấp vào trong trình duyệt.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    'What it does': 'Chức năng',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Các trang của chính ứng dụng được tải, và các trang của những origin mà `app.navigation.load` liệt kê cũng vậy. Một liên kết tới origin khác mà người dùng nhấp vào sẽ mở trong trình duyệt mặc định; mọi điều hướng khác không tải gì cả. Extension này cũng giữ `page-authentication` và không trả lời gì ở đó, nên host hủy các lần đăng nhập HTTP và lỗi chứng chỉ; một extension nhận `page-authentication` có thể trả lời chúng.',
    Options: 'Tùy chọn',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` liệt kê các origin được tải trong ứng dụng, như `['https://login.example.com']`.",
    Platforms: 'Nền tảng',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows và Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ các vai trò `page-authentication` và `page-navigation`. Một extension có `replaces: 'page-authentication'` chỉ nhận vai trò đó, và extension này giữ phần còn lại; `app: { without: ['page-navigation'] }` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app.navigation` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) có các hook mà một extension thay thế phải đáp ứng.',
};
