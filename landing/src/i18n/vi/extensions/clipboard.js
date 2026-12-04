// The clipboard extension's page, its README (extensions/clipboard/README.md), in Vietnamese, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Văn bản trong clipboard của hệ thống, đọc và ghi từ trang của ứng dụng trên macOS, iOS, Android, Windows và Linux. Trang cũng có `navigator.clipboard` của web, vốn chỉ đọc khi người dùng thao tác; extension này đọc và ghi bất cứ lúc nào hệ thống cho phép ứng dụng.',
    npm: 'npm',
    Source: 'Mã nguồn',
    Install: 'Cài đặt',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Lệnh đó cài extension bằng trình quản lý package của ứng dụng và khai báo nó trong `crossbind.config.js` của ứng dụng, nơi host build code native của nó vào:',
    Use: 'Cách dùng',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Một trang có vai trò `project`, thuộc một origin mà extension phục vụ, ghi được clipboard trên mọi nền tảng, và chỉ đọc được trên iOS và Android, hai nền tảng báo cho người dùng mỗi lần đọc: ở nơi khác, host từ chối cho trang đọc, giống như nó từ chối mọi hàm không nêu vai trò của trang (xem [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Nền tảng',
    'iOS asks its user before an app reads what another app copied.':
        'iOS hỏi người dùng trước khi một ứng dụng đọc những gì ứng dụng khác đã sao chép.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android chỉ cho ứng dụng đang ở phía trước đọc clipboard, và từ Android 13 sẽ báo cho người dùng khi có ứng dụng đọc.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows chờ một lúc nếu ứng dụng khác đang giữ clipboard, rồi reject.',
};
