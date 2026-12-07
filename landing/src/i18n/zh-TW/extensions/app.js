// The app extension's page, its README (extensions/app/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        '應用程式宿主：專案的頁面在系統 WebView 中執行，繫結在 Hermes 中以原生方式執行，成為 macOS、Linux、Windows、iOS 和 Android 應用程式。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "這會用應用程式的套件管理工具安裝它，並在應用程式的 `crossbind.config.js` 中列出 `app()`，其選項就是應用程式的設定；`target: { runtimeEnv: 'app' }` 讓專案成為應用程式：",
    Use: '用法',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` 在工具的開發伺服器上開啟應用程式，`crossbind app build` 則為本機或 `-p` 指定的平台建置它：macOS、Linux 或 Windows 應用程式，iOS 的 Xcode 專案，或 Android APK。頁面匯入 `crossbind/app` 來使用應用程式自己的函式和事件。',
    Options: '選項',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` 接收應用程式的設定，每項都是選用的：名稱、id、圖示和視窗，開啟它的連結和檔案，它對裝置說明的理由，它的安裝程式和商店。[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) 介紹了每一項。',
    Platforms: '平台',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS、Linux、Windows、iOS 和 Android。它自己的擴充功能，如 `links` 和 `files`，隨它一起提供。',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        '它在 `third_party/` 中帶有 webview/webview（MIT）、JSI 的 `jsi.cpp`（MIT）和 WebView2 SDK 的授權條款（BSD-3-Clause）；應用程式連結 Hermes（MIT），即 React Native 發布的版本，在 Linux 和 Windows 上從固定的原始碼建置。',
};
