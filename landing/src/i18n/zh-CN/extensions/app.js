// The app extension's page, its README (extensions/app/README.md), in Chinese (China), keyed by its English.
export default {
    app: 'app',
    "The app host: a project's page in the system webview and its bindings native in Hermes, as an app for macOS, Linux, Windows, iOS and Android.":
        '应用宿主：项目的页面在系统 WebView 中运行，绑定在 Hermes 中原生运行，成为 macOS、Linux、Windows、iOS 和 Android 应用。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists `app()` in the app's `crossbind.config.js`, whose options are the app's settings; `target: { runtimeEnv: 'app' }` makes the project an app:":
        "这会用应用的包管理器安装它，并在应用的 `crossbind.config.js` 中列出 `app()`，其选项就是应用的设置；`target: { runtimeEnv: 'app' }` 让项目成为应用：",
    Use: '用法',
    "`crossbind app dev` opens the app on the tool's dev server, and `crossbind app build` makes it for this machine or the platform `-p` names: a macOS, Linux or Windows app, an Xcode project for iOS, or an Android APK. The page imports `crossbind/app` for the app's own functions and events.":
        '`crossbind app dev` 在工具的开发服务器上打开应用，`crossbind app build` 则为本机或 `-p` 指定的平台构建它：macOS、Linux 或 Windows 应用，iOS 的 Xcode 项目，或 Android APK。页面导入 `crossbind/app` 来使用应用自己的函数和事件。',
    Options: '选项',
    "`app({ … })` takes the app's settings, each optional: its name, id, icon and window, the links and files that open it, the reasons it gives for devices, its installers and its stores. [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) has each.":
        '`app({ … })` 接收应用的设置，每项都是可选的：名称、id、图标和窗口，打开它的链接和文件，它对设备说明的理由，它的安装程序和应用商店。[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md) 介绍了每一项。',
    Platforms: '平台',
    'macOS, Linux, Windows, iOS and Android. Its own extensions, as `links` and `files`, come with it.':
        'macOS、Linux、Windows、iOS 和 Android。它自己的扩展，如 `links` 和 `files`，随它一起提供。',
    "It carries webview/webview (MIT), JSI's `jsi.cpp` (MIT) and the WebView2 SDK's license (BSD-3-Clause) in `third_party/`; an app links Hermes (MIT), the release React Native publishes, built from its pinned source on Linux and Windows.":
        '它在 `third_party/` 中带有 webview/webview（MIT）、JSI 的 `jsi.cpp`（MIT）和 WebView2 SDK 的许可证（BSD-3-Clause）；应用链接 Hermes（MIT），即 React Native 发布的版本，在 Linux 和 Windows 上从固定的源码构建。',
};
