// The shell extension's page, its README (extensions/shell/README.md), in Vietnamese, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Mở địa chỉ và file bên ngoài ứng dụng, hiện chúng trong trình quản lý file, chuyển chúng vào thùng rác.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Nó đi kèm `@crossbind/extension-app`, gói có sẵn nó trong mọi ứng dụng. Một ứng dụng đặt tùy chọn cho nó sẽ cài nó và khai báo nó cùng các tùy chọn đó trong `crossbind.config.js`:',
    Use: 'Cách dùng',
    Options: 'Tùy chọn',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`openPath` liệt kê những nơi mà `shell.openPath` được mở file: `data`, `cache`, `logs` và `picked`. Nếu không có nó thì không ở đâu cả, vì mở một chương trình nghĩa là chạy nó. `shell.revealInFolder` và `shell.trash` truy cập được các thư mục của chính ứng dụng và những gì một hộp thoại đã chọn trong lần chạy này. Code native của ứng dụng, khi gọi các hàm này theo tên bằng `invoke()`, truy cập được mọi đường dẫn. Một trang có vai trò `project`, thuộc một origin mà extension phục vụ, chỉ truy cập được `shell.openExternal`, cho địa chỉ http, https hoặc mailto như mọi trang.',
    Platforms: 'Nền tảng',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` trên macOS, Linux, Windows và iOS; các hàm khác chỉ trên desktop.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `shell`. Một extension có `replaces: 'shell'` sẽ nhận vai trò đó; `without: ['shell']` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) có từng hàm.',
};
