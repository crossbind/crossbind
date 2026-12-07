// The links extension's page, its README (extensions/links/README.md), in Vietnamese, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'URL scheme và, trên điện thoại, các liên kết https của trang web của bạn.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Lắng nghe trước, rồi mới hỏi, thì không bỏ lỡ liên kết nào, kể cả liên kết đã khởi chạy ứng dụng.',
    Options: 'Tùy chọn',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` nêu các scheme có liên kết mở ứng dụng, như `['myapp']`, và trên iOS và Android, `app({ links })` nêu các liên kết https của trang web của bạn, như `['example.com/invite']`. Ứng dụng chỉ có extension này khi một trong hai được đặt.",
    Platforms: 'Nền tảng',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'URL scheme trên macOS, Linux, Windows, iOS và Android; liên kết https trên iOS và Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `links`. Một extension có `replaces: 'links'` sẽ nhận vai trò đó; `without: ['links']` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app({ urlSchemes })` hoặc `app({ links })` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) có các quy tắc của từng loại.',
};
