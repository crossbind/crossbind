// The dmg extension's page, its README (extensions/dmg/README.md), in Vietnamese, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Ảnh đĩa macOS, cũng là thứ Apple notarize.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Một bản build macOS ghi một file `.dmg` mang tên ứng dụng bên cạnh nó: một cửa sổ chứa ứng dụng và một liên kết tới thư mục Ứng dụng, nơi người dùng kéo ứng dụng vào. Với Developer ID và một khóa App Store Connect, ảnh đĩa này là thứ Apple notarize.',
    Platforms: 'Nền tảng',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Một extension tên `dmg` có trình cài đặt sẽ thế chỗ nó, và `app: { without: ['dmg'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) nêu những gì một trình cài đặt cung cấp.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) có mọi trình cài đặt, và `app.installers` nêu những trình cài đặt mà một bản build chạy, như `['dmg']`.",
};
