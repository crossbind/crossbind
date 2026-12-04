// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Vietnamese, keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        'Gửi các package MSIX và trang ứng dụng của một ứng dụng Windows lên Microsoft Store qua API gửi xét duyệt của Partner Center, và nộp chúng để chứng nhận.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` liệt kê những gì chỉ Partner Center làm: đăng ký trước tên ứng dụng dưới dạng "MSIX or PWA app", có danh tính được ghi vào `app.windows.msix`; ứng dụng Entra ID mà API của nó cần, có tenant mà chủ tài khoản liên kết trước; và những gì lần gửi đầu tiên của ứng dụng vẫn cần ở đó, trước hết là phân loại độ tuổi. Một lần tải lên build các package MSIX, x64 và arm64, và để chúng cùng trang ứng dụng trong `store/microsoft-store` trong một lần gửi của ứng dụng, chưa nộp; lần gửi đầu tiên của ứng dụng cũng lên theo cách đó và được hoàn tất trong Partner Center. Một lần phát hành đưa lại trang ứng dụng vào lần gửi đó và nộp nó để chứng nhận, không kèm bản build, và `--rollout` trao các package cho một tỉ lệ người dùng của ứng dụng trước. `crossbind app store microsoft-store --send` chỉ gửi trang ứng dụng, không kèm bản build, trong một lần gửi gồm các package mà Partner Center đang có, và dừng lại ở lần gửi mà một lần tải lên để lại, kèm tên bản phát hành.',
    Platforms: 'Nền tảng',
    'A Windows app.': 'Ứng dụng Windows.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Một extension tên `microsoft-store` có publisher sẽ thế chỗ nó, và `app: { without: ['microsoft-store'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) nêu những gì một publisher cung cấp.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) có những gì nó cần, các file của trang ứng dụng và cách một lần tải lên hỏi những gì còn thiếu.',
};
