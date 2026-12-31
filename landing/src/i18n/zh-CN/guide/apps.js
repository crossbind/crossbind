// The guide's "Apps" page (src/guide/pages/apps.js) in Chinese (China), keyed by its English.
export default {
    Overview: '概览',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        '把页面构建成适用于 macOS、Linux、Windows、iOS 和 Android 的应用，无论是否包含原生代码，其中都不含 Node.js，也不含浏览器引擎。',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind 会把页面构建成适用于 macOS、Linux、Windows、iOS 和 Android 的应用，无论是否包含原生代码。页面在系统的 WebView 中运行；页面导入的 C++ 或 Rust 在应用自身的进程中以原生方式运行，不含 Node.js，也不自带浏览器引擎。',
    Setup: '设置',
    'Start from the template:': '从模板开始：',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        '或者，在已有的项目中安装应用宿主，在 `extensions` 中以 `app()` 列出它，并把运行环境设置为 `app`：',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "在工具的配置中保留 `crossbind()`。直接运行 `vite build` 会构建网站。`crossbind build` 会先向工具请求页面，再构建应用。把自定义命令放在 `page` 中，例如 `page: ['node', 'build.mjs']`。页面和应用请使用不同的文件夹。启动打包工具之前的任何清理都由你的脚本控制。",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        '与浏览器中的 [worker](/guide/threads/) 一样，每次调用、`new` 和属性读取都会返回 Promise。只要页面还持有对象的句柄，该对象就一直存在于应用的进程中；错误也会保留它自己的字段，例如 `code`。',
    'Develop and build': '开发与构建',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        '在工具的开发服务器上打开本机的应用；Rollup、Rolldown 和自定义的 `page` 命令没有开发服务器，则使用 crossbind 自己的。编辑页面会刷新页面；编辑原生代码会重新构建应用并再次打开它。页面的控制台输出会显示在终端中。',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        '生成应用及其安装包：在 macOS 上是 `release/<name>.app`（默认同时支持 Apple 芯片和 Intel，以 ad hoc 方式或用 [Developer ID](/reference/app/installers/#signing-a-macos-app) 签名）及其 `.dmg`；在 Linux 上是一个文件夹及其 `.tar.gz` 和 `.deb`。',
    'The Linux app for x64 and arm64, from a Mac too.': '适用于 x64 和 arm64 的 Linux 应用，在 Mac 上也能构建。',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        '适用于 x64 和 arm64 的 Windows 应用，各附带 `.zip` 和 `-setup.exe`，在 Mac 或 Linux 上也能构建。',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        '在 iOS Simulator 中打开应用并连接开发服务器：使用已启动的模拟器，否则使用最新 iOS 版本的 iPhone。',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        '在已连接的 iPhone 或 iPad 上打开应用，由 Xcode 以应用所属团队的身份签名（免费的 Personal Team 也可以）。连接了多台设备时，`--device <name>` 按名称或 UDID 选择其中一台。手机通过数据线访问开发服务器；如果是通过本地网络配对的，则通过本地网络访问。',
    "Writes the app's Xcode project, `release/<name>-ios/`.": '生成应用的 Xcode 项目 `release/<name>-ios/`。',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        '把应用安装到已连接的 Android 设备或模拟器上，并连接开发服务器打开它。crossbind 不会启动模拟器：请自己启动一个，或连接一部开启了 USB 调试的手机；连接了多台设备时，请设置 `ANDROID_SERIAL`。在搭载 Apple 芯片的 Mac 上，它的 amd64 构建镜像以模拟方式运行，因此修改原生代码后，应用需要一段时间才能重新打开。',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        '生成应用的 Gradle 项目及其面向 arm64-v8a 和 x86_64 的发布版 `.apk`；有上传密钥时还会生成 `.aab`。',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        '当扩展中包含 [Android TV 扩展](/reference/config/crossbind-config/#android-tv)的 `androidTV({ banner })` 时，生成应用的 Android TV 安装包。',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        '构建 `crossbind build -p ios` 或 `-p android` 生成的项目，然后在 iOS Simulator、iPhone 或 iPad（使用 `-a device`）或已连接的 Android 设备上打开应用，使用应用自带的页面，不启动开发服务器。页面的控制台输出会显示在终端中。',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        '模板为每一项都准备了 npm 脚本：`npm run dev`、`npm run build:windows`、`npm run dev:android` 等。macOS 应用用 Xcode 命令行工具构建，iOS 应用用 Xcode 构建。Linux、Windows 和 Android 应用在本机上的 crossbind Docker 镜像中构建，使用默认运行器或 `RUNNER=docker-exec`；[远程](/guide/remote-builds/)运行器或本地运行器无法构建它们。',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Android 应用通过这台机器上的 `adb` 访问设备，crossbind 不会安装它：在 macOS 上用 `brew install --cask android-platform-tools`，在 Debian 和 Ubuntu 上用 `sudo apt install adb`，或使用 Android Studio 自带的。设备上已经用另一个密钥安装的应用（例如从 Google Play 安装的）无法更新：crossbind 会给出卸载它（连同其数据）的 `adb uninstall` 命令，是否运行由你决定。',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        '如果还要发布网站，请让打包工具使用同一个入口。用 `vite` 提供网站服务，用 `vite build` 构建它，用 `crossbind app dev` 运行原生应用。工具参数放在 `--` 之后，例如 `crossbind build -- --mode staging`。',
    'What the app does for the page': '应用为页面提供什么',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        '页面从 `@crossbind/extension-app/page` 导入应用自身的函数，应用的 C++ 则通过 `<crossbind/extension.h>` 中的 `invoke()` 按名称调用它们：',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**文件：**所有平台上的打开对话框和消息对话框，桌面端的保存对话框，拖放到桌面端窗口上的文件的路径（通过 `drop` 事件），以及应用自己的数据、缓存和日志文件夹。',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**运行环境：**页面启动时，`device` 会告诉页面它的平台、架构、设备是手机、平板、电视还是桌面电脑（`device.formFactor`），以及系统版本。',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**系统 shell：**在默认浏览器中打开链接，在 `shell({ openPath })` 允许的位置用默认应用打开文件，在文件夹中显示文件，把文件移到回收站。',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '桌面端的**菜单、托盘图标和通知**。对它们的点击会以事件的形式传给页面，应用的 C++ 发出的事件也是如此。',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**链接与单实例：**`app({ urlSchemes })` 让应用可以通过自己的链接打开，`instance({ single: true })` 会把第二次启动交给正在运行的应用。',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**设备：**只要 `app({ permissions })` 为每一项说明了理由，页面就可以通过 Web 自身的 API 使用摄像头、麦克风和位置信息。',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '[参考文档](/reference/js/app/#the-app-s-functions)列出了各平台分别支持哪些功能。',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        '扩展是一个为页面提供更多应用功能的包。`crossbind add <package>` 会安装扩展并在 `crossbind.config.js` 中列出它；应用宿主会把它的原生代码构建进去。',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        '每个扩展（包括 crossbind 自己的）都带有 npm 关键字 [crossbind-extension]({search})，而他人发布的扩展未经 crossbind 审核。`{create} -- my-extension Extension` 可以创建你自己的扩展。[扩展](/guide/using-extensions/)介绍了如何使用和编写扩展，[目录]({catalog})列出了 crossbind 自己的扩展。',
    Configuration: '配置',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        '`crossbind.config.js` 中 `app()` 的选项描述应用。每个选项都是可选的：',
    "The name the app shows: its window's title, its menus, the label under its icon.": '应用显示的名称：窗口标题、菜单，以及图标下方的标签。',
    'The bundle id on Apple platforms, the application id on Android.':
        '在 Apple 平台上是 Bundle ID，在 Android 上是 application id。',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.": '一张正方形 PNG，最好是 1024 × 1024，用于生成各平台的图标。',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        '第一个桌面窗口的尺寸及其限制、`resizable`、`fullscreen` 和 `titleBar`（它让 macOS 上的页面延伸到标题栏按钮下方），以及每个窗口的 `backgroundColor`。',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'macOS 和 Linux 菜单中列出该应用时所用的类别，以及其“关于”面板中显示的那一行文字。',
    'The schemes whose links open the app.': '其链接可以打开该应用的 URL scheme。',
    'The reason the app gives for the camera, the microphone and the location.': '应用为使用摄像头、麦克风和位置信息给出的理由。',
    'The Apple team that signs an iOS app.': '为 iOS 应用签名的 Apple 团队。',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "扩展的选项写在 `extensions` 中它的调用里：`instance({ single: true })` 让桌面应用只保持一个实例，`shell({ openPath: ['data', 'picked'] })` 指定页面的 `shell.openPath` 可以在哪里打开文件，`updater({ url, publicKey })` 指定桌面应用在哪里查找更新。",
    Distribute: '分发',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` 会在桌面应用旁写出用于安装它的文件，`crossbind upload <store>` 会构建应用并发送给商店的测试人员：`app-store` 发送到 App Store Connect 和 TestFlight，`google-play` 发送到 Google Play 测试轨道，`github` 把桌面应用的安装程序和更新发送到 GitHub Release 草稿；之后 `crossbind release <store>` 把它发布给所有人。`crossbind add @crossbind/extension-<store>` 为应用添加一个商店。每个商店都有自己的页面：',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[安装程序与签名](/guide/installers/)：磁盘映像、Debian 软件包和安装程序，以及为 macOS 或 Windows 应用签名的密钥。',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[更新](/guide/updates/)：能自我更新的桌面应用，以及能更新自身页面的商店应用，且更新只由你的密钥签名。',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/)、[Google Play](/guide/google-play/) 和 [GitHub Releases](/guide/github-releases/)：各只需一条命令，可在你的机器上或 CI 中执行。',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/)：Linux 应用，先提供给测试人员，再面向所有人。',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/)：把 Quest 应用先送到非公开测试渠道，再交给 Meta 审核。',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget 和 Microsoft Store](/guide/winget-microsoft-store/)：两者都从 GitHub release 获取 Windows 安装程序。',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        '每个商店都是由某个[扩展](/guide/using-extensions/)添加的发布器；你自己的同名扩展会替换 crossbind 的扩展。',
    Size: '体积',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        '应用中不附带浏览器引擎，因此体积很小：参见[示例应用的体积](/guide/performance/#size)。',
    Limits: '限制',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**来自构建工具的页面：**Vite、Rsbuild、Rspack、webpack、Next.js 的静态导出、Rollup、Rolldown、esbuild 或 Bun。应用自带页面且不运行服务器，因此每次请求时渲染的页面（例如 Next.js 的动态路由）不能作为应用的页面：请改为客户端渲染，从 API 获取数据。若要原样显示一个已部署的网站，请添加 `@crossbind/extension-page-navigation`，在 `pageNavigation({ load })` 中列出该网站的源（origin），并用 `location.href` 打开它；它无法访问应用的任何函数，而且应用商店可能会拒绝只显示网站的应用（[安全](/reference/app/security/)）。',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11、iOS 15.1 和 Android 13** 或更高版本：iOS 仅支持 arm64，Android 支持 arm64-v8a 和 x86_64，且需要 Android System WebView 116 或更高版本。Android TV 应用可在 Android 12 及更高版本上运行，也支持 32 位的 armeabi-v7a。',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** 需要带有 WebKitGTK 4.1（2.40 或更高版本）的 glibc 系统。**Windows** 需要 WebView2 Runtime，Windows 11 已自带。',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**还没有在所有平台上验证所有功能：**使用真实的 Developer ID 签名和公证、使用云端密钥服务进行 Windows 签名、在 Windows 机器上构建，以及 Linux 和 Windows 上的若干桌面功能。[参考文档](/reference/app/limits/)列出了各平台上仍未验证的内容。',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) 就是该模板：一个页面、C++ 代码和一个预编译库，并为每个平台提供了脚本。完整参考：[标识与窗口](/reference/app/window/)及其后的页面。',
    Apps: '应用',
    Extensions: '扩展',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name})：{summary}',
};
