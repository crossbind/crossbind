// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Vietnamese, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'File lưu trữ Linux, nguồn mà ứng dụng Linux tự cập nhật từ đó.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Một bản build Linux ghi một file `.tar.gz` mang tên ứng dụng bên cạnh thư mục của nó: chính ứng dụng, giải nén được ở bất kỳ đâu người dùng có quyền ghi và không đăng ký gì với hệ thống. Ứng dụng Linux có `app.updater` tự cập nhật từ file này.',
    Platforms: 'Nền tảng',
    'Linux, x64 and arm64.': 'Linux, x64 và arm64.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Một extension tên `tar-gz` có trình cài đặt sẽ thế chỗ nó, và `app: { without: ['tar-gz'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) nêu những gì một trình cài đặt cung cấp.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) có mọi trình cài đặt, và `app.installers` nêu những trình cài đặt mà một bản build chạy, như `['dmg']`.",
};
