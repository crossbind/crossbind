// The msix extension's page, its README (extensions/msix/README.md), in Vietnamese, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Package MSIX của ứng dụng Windows: cho Microsoft Store, nơi ký, lưu trữ và cập nhật nó, hoặc phân phối trực tiếp, được ký bằng khóa của ứng dụng.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Với Store, `app.windows.msix` trong `crossbind.config.js` nêu danh tính mà trang Product identity của Partner Center hiển thị sau khi tên ứng dụng được đăng ký trước dưới dạng "MSIX or PWA app":',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Sau đó, một bản build Windows ghi một file `.msix` mang tên ứng dụng và kiến trúc của nó bên cạnh thư mục của ứng dụng, chưa ký, file mà Partner Center nhận và Store ký.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Còn package để phân phối trực tiếp, với `msix` trong `app.installers` và không có `app.windows.msix`, lấy id của ứng dụng làm tên và lấy publisher từ chứng chỉ của khóa ký ứng dụng (`CROSSBIND_WINDOWS_SIGNING_*`), khóa này cũng ký nó. Windows cài nó ở nơi chứng chỉ đó được tin cậy.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'Phiên bản là của `package.json`, dưới dạng `1.2.3.0`. Một bản prerelease như `1.2.3-beta.1` sẽ làm bản build dừng lại, vì Store không phân biệt được nó với bản phát hành.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Logo lấy từ `app.icon`, còn URL scheme và loại file lấy từ `app.urlSchemes` và `app.fileTypes`. Ứng dụng cũng mở được bằng tên file thực thi của nó, dưới dạng alias.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Ứng dụng cài từ package không tự cập nhật: `updater.check()` reject ở đó, và Store, hoặc một package mới hơn, sẽ cập nhật nó.',
    Platforms: 'Nền tảng',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 trở lên, x64 và arm64.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Một extension tên `msix` có trình cài đặt sẽ thế chỗ nó, và `app: { without: ['msix'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) nêu những gì một trình cài đặt cung cấp.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) có mọi trình cài đặt.',
};
