// The instance extension's page, its README (extensions/instance/README.md), in Vietnamese, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Giữ ứng dụng desktop ở một instance duy nhất, chuyển các lần khởi chạy sau cho instance đang chạy.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Một lần khởi chạy sau sẽ đưa cửa sổ của ứng dụng đang chạy lên phía trước và trao cho nó các đối số.',
    Options: 'Tùy chọn',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` giữ ứng dụng ở một instance duy nhất. Trên Windows và Linux, ứng dụng có URL scheme hoặc loại file sẽ có sẵn điều này mà không cần khai báo, vì ở đó một liên kết hoặc một file sẽ khởi động lại ứng dụng; `false` tắt nó đi.',
    Platforms: 'Nền tảng',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux và Windows. Điện thoại tự giữ mọi ứng dụng ở một instance duy nhất.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `instance`. Một extension có `replaces: 'instance'` sẽ nhận vai trò đó; `app: { without: ['instance'] }` trong `crossbind.config.js` bỏ nó đi. Bỏ nó đi trong khi `app.singleInstance` là true sẽ làm bản build dừng lại. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) nêu cách một lần khởi chạy được chuyển giao.',
};
