// The app-store extension's page, its README (extensions/app-store/README.md), in Vietnamese, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Tải ứng dụng iOS hoặc macOS lên App Store Connect, cho TestFlight và App Review.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Một lần tải lên gửi ứng dụng iOS, rồi đến ứng dụng macOS; `-p` chỉ gửi một ứng dụng, và `crossbind app upload -p ios` không kèm tên cửa hàng sẽ đến đây. `crossbind app store` liệt kê những gì chỉ các trang của Apple nhận, và `crossbind app store app-store --send` chỉ gửi trang ứng dụng trong `store/app-store`, không kèm bản build, vào phiên bản mang số của `package.json`, qua khóa API App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** lần tải lên build ứng dụng với số build tiếp theo, archive nó và tải lên App Store Connect, nơi TestFlight trao nó cho người kiểm thử.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** lần tải lên build ứng dụng trong App Sandbox, không kèm trình cập nhật và cho macOS 13 trở lên, và Xcode xuất nó vào bản ghi của ứng dụng iOS, dưới dạng universal purchase. Tài khoản của Xcode hoặc một khóa Admin ký ứng dụng và package cài đặt của nó trên cloud, nên bạn không phải tạo chứng chỉ bằng tay.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Một lần phát hành trao phiên bản cho App Review, không kèm bản build, với bản build mới nhất của phiên bản đó mà người kiểm thử TestFlight có và trang ứng dụng trong `store/app-store`: ảnh chụp màn hình `APP_DESKTOP` đi với phiên bản macOS, các ảnh khác đi với phiên bản iOS. `--rollout` phát hành những gì App Review phê duyệt theo từng giai đoạn trong 7 ngày.',
    Platforms: 'Nền tảng',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Ứng dụng iOS, build trên máy Mac có Xcode, và ứng dụng macOS, build và tải lên trên macOS.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Một extension tên `app-store` có publisher sẽ thế chỗ nó, và `app: { without: ['app-store'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) nêu những gì một publisher cung cấp.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) có những gì nó cần trước khi build và cách nó hỏi những gì còn thiếu, và mục [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) của nó có những gì App Sandbox thay đổi.',
};
