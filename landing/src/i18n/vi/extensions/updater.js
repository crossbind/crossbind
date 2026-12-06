// The updater extension's page, its README (extensions/updater/README.md), in Vietnamese, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Cơ chế tự cập nhật của ứng dụng desktop, mỗi bản cập nhật được kiểm tra bằng chữ ký Ed25519.',
    npm: 'npm',
    Source: 'Mã nguồn',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        'Lệnh này cài nó bằng trình quản lý package của ứng dụng và khai báo nó trong `crossbind.config.js` của ứng dụng, cùng địa chỉ của manifest liệt kê bản cập nhật và khóa công khai Ed25519 dùng để kiểm tra nó:',
    Use: 'Cách dùng',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` tải về phiên bản mà `updater.check` tìm thấy, cài đặt nó khi chữ ký hợp lệ, rồi thoát ứng dụng và mở phiên bản mới.',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` tạo cặp khóa; một bản build có khóa riêng trong `CROSSBIND_UPDATER_PRIVATE_KEY` ghi bản cập nhật của từng nền tảng và manifest đã ký của nó bên cạnh ứng dụng.',
    Platforms: 'Nền tảng',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux và Windows. Ứng dụng Linux tự cập nhật từ những gì `tar-gz` tạo ra, và ứng dụng Windows từ những gì `nsis` tạo ra. Ứng dụng iOS hoặc Android cập nhật qua cửa hàng của nó, và ứng dụng Windows cài từ package MSIX cập nhật qua Windows: `updater.check()` reject ở đó.',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        'Một cửa hàng mà bản build không nhận bản cập nhật riêng của ứng dụng, như Microsoft Store và Mac App Store, sẽ bỏ trình cập nhật khỏi bản build mà nó phát hành. GitHub Releases đọc url của nó để cảnh báo khi ứng dụng sẽ không cập nhật từ bản phát hành mới nhất.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) có manifest và nơi đặt nó.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        'Extension mang theo Monocypher 4.0.3 (BSD-2-Clause hoặc CC0-1.0), thư viện có Ed25519 và SHA-512 dùng để kiểm tra bản cập nhật, trong `native/monocypher/`; nguồn gốc có trong README của thư mục đó.',
};
