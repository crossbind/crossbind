// The deb extension's page, its README (extensions/deb/README.md), in Vietnamese, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Package Debian cho Linux, có dependency kéo theo WebKitGTK.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Một bản build Linux ghi một file `.deb` mang tên ứng dụng bên cạnh thư mục của nó. Các dependency của nó kéo theo WebKitGTK và GTK mà ứng dụng chạy trên đó, cùng mọi thứ các extension của nó khai báo.',
    Platforms: 'Nền tảng',
    'Linux, x64 and arm64.': 'Linux, x64 và arm64.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Một extension tên `deb` có trình cài đặt sẽ thế chỗ nó, và `app: { without: ['deb'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) nêu những gì một trình cài đặt cung cấp.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) có mọi trình cài đặt, và `app.installers` nêu những trình cài đặt mà một bản build chạy, như `['dmg']`.",
};
