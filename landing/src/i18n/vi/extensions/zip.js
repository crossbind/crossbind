// The zip extension's page, its README (extensions/zip/README.md), in Vietnamese, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'File zip Windows, cho những ai không dùng chương trình cài đặt.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Một bản build Windows ghi một file `.zip` chứa ứng dụng đã ký bên cạnh thư mục của nó. File này không đăng ký gì với hệ thống.',
    Platforms: 'Nền tảng',
    'Windows, x64 and arm64.': 'Windows, x64 và arm64.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Một extension tên `zip` có trình cài đặt sẽ thế chỗ nó, và `app: { without: ['zip'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) nêu những gì một trình cài đặt cung cấp.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) có mọi trình cài đặt, và `app.installers` nêu những trình cài đặt mà một bản build chạy, như `['dmg']`.",
};
