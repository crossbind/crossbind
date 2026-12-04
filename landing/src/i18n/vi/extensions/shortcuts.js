// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Vietnamese, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Thao tác nhanh trên biểu tượng của ứng dụng điện thoại.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    Options: 'Tùy chọn',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` liệt kê các thao tác nhanh trên biểu tượng của ứng dụng, như `[{ type: 'new-note', title: 'New note' }]`. Ứng dụng chỉ có extension này khi có mục được liệt kê.",
    Platforms: 'Nền tảng',
    'iOS and Android.': 'iOS và Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `shortcuts`. Một extension có `replaces: 'shortcuts'` sẽ nhận vai trò đó; `app: { without: ['shortcuts'] }` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app.shortcutItems` được đặt sẽ làm bản build dừng lại. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) có những gì một mục nhận.',
};
