// The nsis extension's page, its README (extensions/nsis/README.md), in Vietnamese, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Chương trình cài đặt Windows, nguồn mà ứng dụng Windows tự cập nhật từ đó.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/extension-app`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app that lists `updater()` updates itself from it.":
        'Một bản build Windows ghi bên cạnh thư mục của nó một file `-setup.exe` mang tên ứng dụng. File này cài ứng dụng cho người dùng hiện tại, với lối tắt trong menu Start, các URL scheme và loại file của ứng dụng, và một trình gỡ cài đặt; Settings liệt kê ứng dụng với `author` trong `package.json` là nhà phát hành. Khi có khóa ký trong môi trường, chương trình cài đặt và trình gỡ cài đặt được ký. Một ứng dụng Windows khai báo `updater()` tự cập nhật từ file này.',
    Platforms: 'Nền tảng',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Extension mang giấy phép của NSIS 3.11 (zlib, và MIT cho plugin System của nó), thứ có stub và plugin nằm trong chương trình cài đặt, trong `third_party/nsis/`; nguồn gốc có trong README của thư mục đó.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `nsis` with an installer takes its place, and `without: ['nsis']` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Một extension tên `nsis` có trình cài đặt sẽ thế chỗ nó, và `without: ['nsis']` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) nêu những gì một trình cài đặt cung cấp.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) có mọi trình cài đặt, và `app({ installers })` nêu những trình cài đặt mà một bản build chạy, như `['dmg']`.",
};
