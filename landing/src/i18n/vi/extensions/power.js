// The power extension's page, its README (extensions/power/README.md), in Vietnamese, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Báo cho trang desktop biết khi hệ thống ngủ và thức dậy.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    Platforms: 'Nền tảng',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux và Windows, kể từ lúc cửa sổ đầu tiên của ứng dụng mở ra.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `power`. Một extension có `replaces: 'power'` sẽ nhận vai trò đó; `app: { without: ['power'] }` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) có các sự kiện khác của ứng dụng.',
};
