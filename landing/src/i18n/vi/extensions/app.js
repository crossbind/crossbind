// The app extension's page, its README (extensions/app/README.md), in Vietnamese, keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        'App host: trang của một dự án trong webview của hệ thống và các binding của nó chạy native trong Hermes, thành ứng dụng cho macOS, Linux, Windows, iOS và Android.',
    npm: 'npm',
    Source: 'Mã nguồn',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "Lệnh đó cài nó bằng trình quản lý gói của ứng dụng và liệt kê `app()` trong `crossbind.config.js` của ứng dụng, với các tùy chọn là thiết lập của ứng dụng; `target: { runtimeEnv: 'app' }` biến dự án thành một ứng dụng:",
    Use: 'Cách dùng',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` mở ứng dụng trên dev server của công cụ, còn `crossbind app build` build nó cho máy này hoặc cho nền tảng mà `-p` chỉ định: một ứng dụng macOS, Linux hoặc Windows, một dự án Xcode cho iOS, hoặc một APK Android. Trang import `crossbind/app` để dùng các hàm và sự kiện riêng của ứng dụng.',
    Options: 'Tùy chọn',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` nhận các thiết lập của ứng dụng, cái nào cũng không bắt buộc: tên, id, biểu tượng và cửa sổ, các liên kết và tệp mở nó, lý do nó đưa ra cho các thiết bị, các trình cài đặt và các store của nó. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) mô tả từng cái.',
    Platforms: 'Nền tảng',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS, Linux, Windows, iOS và Android. Các extension riêng của nó, như `links` và `files`, đi kèm với nó.',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        'Nó mang theo webview/webview (MIT), `jsi.cpp` của JSI (MIT) và giấy phép của WebView2 SDK (BSD-3-Clause) trong `third_party/`; ứng dụng liên kết Hermes (MIT), bản phát hành mà React Native công bố, được build từ mã nguồn đã ghim trên Linux và Windows.',
};
