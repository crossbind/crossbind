// The github extension's page, its README (extensions/github/README.md), in Vietnamese, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Đưa trình cài đặt và bản cập nhật của ứng dụng desktop lên một bản phát hành trên GitHub.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Một lần tải lên build ứng dụng desktop và đưa các trình cài đặt của nó, cùng với bản cập nhật và manifest của bản cập nhật khi có `app.updater`, lên bản phát hành nháp trên GitHub của phiên bản mà `package.json` nêu. Một lần phát hành công bố bản nháp đó, không kèm bản build.',
    Platforms: 'Nền tảng',
    'macOS, Linux and Windows apps.': 'Ứng dụng macOS, Linux và Windows.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Một extension tên `github` có publisher sẽ thế chỗ nó, và `app: { without: ['github'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) nêu những gì một publisher cung cấp.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) có token mà nó cần và địa chỉ mà `app.updater.url` trỏ tới.',
};
