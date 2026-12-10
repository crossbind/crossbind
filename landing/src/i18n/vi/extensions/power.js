// The power extension's page, its README (extensions/power/README.md), in Vietnamese, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Báo cho trang desktop biết khi hệ thống ngủ và thức dậy.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    Platforms: 'Nền tảng',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux và Windows, kể từ lúc cửa sổ đầu tiên của ứng dụng mở ra.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `without: ['power']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `power`. Một extension có `replaces: 'power'` sẽ nhận vai trò đó; `without: ['power']` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/using-extensions/#replace) chỉ cách làm, và [tài liệu tham khảo](/reference/extension-api/host/#the-host-s-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    "[The reference](/reference/js/app/#events-and-callbacks) has the app's other events.":
        '[Tài liệu tham khảo](/reference/js/app/#events-and-callbacks) có các sự kiện khác của ứng dụng.',
};
