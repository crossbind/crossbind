// The dialog extension's page, its README (extensions/dialog/README.md), in Vietnamese, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Hộp thoại mở file và thông báo ở mọi nơi, hộp thoại lưu file trên desktop.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` và `dialog.save` resolve với những gì người dùng đã chọn, hoặc `null` khi họ hủy; `dialog.message` resolve với chỉ số của nút được nhấn. Một file được chọn qua hộp thoại là file mà các hàm `shell` của trang được truy cập trong lần chạy này. Mỗi lúc chỉ hiện một hộp thoại, và hộp thoại khác sẽ reject trong lúc đó, nhưng một hộp thoại được yêu cầu khi một hộp thoại thông báo có lời gọi đã bị hủy vẫn đang đóng sẽ chờ nó đóng xong rồi mới hiện.',
    Platforms: 'Nền tảng',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` và `dialog.message` trên macOS, Linux, Windows, iOS và Android; `dialog.save` trên macOS, Linux và Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Trên điện thoại, `dialog.open` hiện trình chọn tài liệu của hệ thống, không có tiêu đề, và trả về bản sao của các file đã chọn trong một thư mục tạm mà hệ thống có thể dọn sạch. Với `directory: true`, ứng dụng iOS nhận chính thư mục đó, truy cập được trong khi ứng dụng chạy; Android chỉ chọn được file. Android lọc theo loại khi nó biết loại của một phần mở rộng file, và nếu không thì cho chọn mọi file. Điện thoại lưu file của trang dưới dạng file tải về: bảng xuất trên iOS, trình chọn nơi lưu trên Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Extension này giữ vai trò `dialog`. Một extension có `replaces: 'dialog'` sẽ nhận vai trò đó; `app: { without: ['dialog'] }` trong `crossbind.config.js` bỏ nó đi. [Hướng dẫn](/guide/extensions/#replace) chỉ cách làm, và [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) nêu những gì một extension thay thế phải đáp ứng.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) có mọi tùy chọn.',
};
