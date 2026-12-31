// The guide's "Apps" page (src/guide/pages/apps.js) in Vietnamese, keyed by its English.
export default {
    Overview: 'Tổng quan',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Build một trang thành một ứng dụng cho macOS, Linux, Windows, iOS và Android, có hoặc không có code native, và không có Node.js lẫn engine trình duyệt bên trong.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind build một trang thành một ứng dụng cho macOS, Linux, Windows, iOS và Android, có hoặc không có code native. Trang chạy trong webview của hệ thống; code C++ hoặc Rust mà trang import chạy native trong chính process của ứng dụng, không có Node.js và không có engine trình duyệt riêng.',
    Setup: 'Thiết lập',
    'Start from the template:': 'Bắt đầu từ template:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Hoặc, trong một dự án có sẵn, cài app host, liệt kê nó là `app()` trong `extensions` và đặt môi trường runtime thành `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Giữ `crossbind()` trong cấu hình của công cụ. Lệnh `vite build` trực tiếp build website. `crossbind build` trước tiên yêu cầu công cụ cung cấp trang, rồi build ứng dụng. Đặt lệnh tùy chỉnh trong `page`, ví dụ `page: ['node', 'build.mjs']`. Dùng thư mục riêng cho trang và ứng dụng. Script của bạn tự kiểm soát việc dọn dẹp trước khi khởi động bundler.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Mọi lời gọi, `new` và lần đọc property đều trả về promise, như trong một [worker](/guide/threads/) trên trình duyệt. Một object nằm trong process của ứng dụng chừng nào trang còn giữ handle của nó, và một lỗi giữ nguyên các trường riêng của nó, như `code`.',
    'Develop and build': 'Phát triển và build',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Mở ứng dụng của máy này trên dev server của công cụ, hoặc trên máy chủ riêng của crossbind cho Rollup, Rolldown và lệnh `page` tùy chỉnh, vốn không có dev server. Sửa trang sẽ tải lại trang; sửa code native sẽ build lại ứng dụng và mở lại. Console của trang hiển thị trong terminal.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Ghi ra ứng dụng và những gì cài đặt nó: `release/<name>.app`, mặc định cho cả Apple silicon và Intel, được ký ad hoc hoặc bằng [Developer ID](/reference/app/installers/#signing-a-macos-app), và `.dmg` của nó trên macOS; một thư mục, `.tar.gz` và `.deb` của nó trên Linux.',
    'The Linux app for x64 and arm64, from a Mac too.': 'Ứng dụng Linux cho x64 và arm64, kể cả từ máy Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'Ứng dụng Windows cho x64 và arm64, mỗi bản kèm file `.zip` và `-setup.exe`, kể cả từ máy Mac hoặc Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Mở ứng dụng trong iOS Simulator trên dev server: simulator đang chạy, nếu không thì một iPhone chạy iOS mới nhất.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Mở ứng dụng trên iPhone hoặc iPad đang kết nối, được Xcode ký cho team của ứng dụng (một Personal Team miễn phí cũng được). Khi có nhiều thiết bị kết nối, `--device <name>` chọn một thiết bị theo tên hoặc UDID. Điện thoại truy cập dev server qua cáp, hoặc qua mạng cục bộ khi nó được ghép nối theo cách đó.',
    "Writes the app's Xcode project, `release/<name>-ios/`.": 'Ghi dự án Xcode của ứng dụng, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Cài ứng dụng lên thiết bị Android hoặc trình mô phỏng đang kết nối và mở nó trên dev server. crossbind không khởi động trình mô phỏng nào: hãy tự khởi động một trình mô phỏng, hoặc kết nối một điện thoại đã bật gỡ lỗi USB; khi có nhiều thiết bị, hãy đặt `ANDROID_SERIAL`. Trên máy Mac Apple silicon, image build amd64 của nó chạy giả lập, nên ứng dụng mất một lúc để mở lại sau khi sửa code native.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Ghi dự án Gradle của ứng dụng và file `.apk` bản release của nó, cho arm64-v8a và x86_64, và một file `.aab` khi có khóa tải lên.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Ghi gói Android TV của ứng dụng, khi `androidTV({ banner })` của [tiện ích Android TV](/reference/config/crossbind-config/#android-tv) có trong danh sách extension.',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Build dự án mà `crossbind build -p ios` hoặc `-p android` đã ghi rồi mở ứng dụng trong iOS Simulator, trên iPhone hoặc iPad với `-a device`, hoặc trên thiết bị Android đang kết nối, với trang riêng của nó và không có dev server. Console của trang hiển thị trong terminal.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Template có một script npm cho mỗi lệnh: `npm run dev`, `npm run build:windows`, `npm run dev:android` và tương tự. Ứng dụng macOS được build bằng công cụ dòng lệnh của Xcode, ứng dụng iOS bằng Xcode. Ứng dụng Linux, Windows và Android được build trong các image Docker của crossbind trên máy này, dưới runner mặc định hoặc `RUNNER=docker-exec`; một runner [từ xa](/guide/remote-builds/) hoặc runner cục bộ không build được chúng.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Ứng dụng Android đến được thiết bị qua `adb` của máy này, thứ crossbind không cài: `brew install --cask android-platform-tools` trên macOS, `sudo apt install adb` trên Debian và Ubuntu, hoặc bản đi kèm Android Studio. Một ứng dụng mà thiết bị đã có dưới một khóa khác, như bản Google Play đã cài, không thể được cập nhật: crossbind nêu lệnh `adb uninstall` để gỡ nó, cùng dữ liệu của nó, và để bạn tự chạy lệnh đó.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Để phát hành cả website, hãy dùng cùng entry point với bundler. Dùng `vite` để phục vụ website, `vite build` để build nó và `crossbind app dev` cho ứng dụng native. Truyền đối số của công cụ sau `--`, như trong `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Ứng dụng làm gì cho trang',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Trang import các hàm riêng của ứng dụng từ `@crossbind/extension-app/page`, và code C++ của ứng dụng gọi chúng theo tên bằng `invoke()` từ `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**File:** hộp thoại mở file và thông báo ở mọi nơi, hộp thoại lưu file trên desktop, đường dẫn của các file được thả vào một cửa sổ desktop, qua sự kiện `drop`, và các thư mục dữ liệu, cache và log riêng của ứng dụng.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Nơi nó chạy:** `device` cho trang biết nền tảng, kiến trúc, thiết bị là điện thoại, máy tính bảng, TV hay desktop (`device.formFactor`), và phiên bản của hệ thống, ngay khi trang khởi động.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Shell:** mở một liên kết trong trình duyệt mặc định, mở một file trong ứng dụng mặc định của nó ở nơi `shell({ openPath })` cho phép, hiện một file trong thư mục của nó, chuyển một file vào thùng rác.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menu, biểu tượng khay hệ thống và thông báo** trên desktop. Các cú nhấp của chúng đến trang dưới dạng sự kiện, và các sự kiện mà code C++ của ứng dụng phát ra cũng vậy.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Liên kết và một instance:** `app({ urlSchemes })` mở ứng dụng từ các liên kết riêng của nó, và `instance({ single: true })` chuyển lần khởi chạy thứ hai cho ứng dụng đang chạy.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Thiết bị:** camera, micro và vị trí đến được trang qua chính các API của web, khi `app({ permissions })` nêu lý do cho từng thứ.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '[Tài liệu tham khảo](/reference/js/app/#the-app-s-functions) liệt kê nền tảng nào có hàm nào.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Một extension là một package cung cấp cho trang thêm các hàm của ứng dụng. `crossbind add <package>` cài một extension và khai báo nó trong `crossbind.config.js`; host của ứng dụng build code native của nó vào.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Mọi extension đều mang từ khóa npm [crossbind-extension]({search}), kể cả các extension của crossbind, và crossbind chưa xét duyệt các extension do người khác phát hành. `{create} -- my-extension Extension` khởi tạo một extension của riêng bạn. [Extension](/guide/using-extensions/) chỉ cách dùng và viết một extension, và [danh mục]({catalog}) liệt kê các extension của crossbind.',
    Configuration: 'Cấu hình',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Các tùy chọn của `app()` trong `crossbind.config.js` mô tả ứng dụng. Mọi tùy chọn đều không bắt buộc:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Tên mà ứng dụng hiển thị: tiêu đề cửa sổ, các menu, nhãn bên dưới biểu tượng của nó.',
    'The bundle id on Apple platforms, the application id on Android.':
        'Bundle id trên các nền tảng Apple, application id trên Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Một ảnh PNG vuông, tốt nhất là 1024 × 1024, được chuyển thành biểu tượng của từng nền tảng.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'Kích thước và giới hạn của cửa sổ desktop đầu tiên, `resizable`, `fullscreen` và `titleBar` (đặt trang macOS bên dưới các nút của thanh tiêu đề), và `backgroundColor` của mọi cửa sổ.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'Danh mục mà menu của macOS và Linux xếp ứng dụng vào, và dòng mà bảng About của nó hiển thị.',
    'The schemes whose links open the app.': 'Các scheme có liên kết mở ứng dụng.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Lý do mà ứng dụng đưa ra cho camera, micro và vị trí.',
    'The Apple team that signs an iOS app.': 'Team Apple ký ứng dụng iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Tùy chọn của một extension nằm trong lời gọi của nó trong `extensions`: `instance({ single: true })` giữ một ứng dụng desktop ở một instance duy nhất, `shell({ openPath: ['data', 'picked'] })` cho biết `shell.openPath` của trang được mở file ở đâu, và `updater({ url, publicKey })` cho biết ứng dụng desktop tìm bản cập nhật ở đâu.",
    Distribute: 'Phân phối',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` ghi những gì cài đặt một ứng dụng desktop bên cạnh nó, còn `crossbind upload <store>` build ứng dụng và gửi nó cho người kiểm thử của một cửa hàng: `app-store` tới App Store Connect và TestFlight, `google-play` tới một kênh kiểm thử của Google Play, và `github` gửi trình cài đặt và bản cập nhật của ứng dụng desktop tới một bản nháp phát hành trên GitHub; sau đó `crossbind release <store>` phát hành nó cho mọi người. `crossbind add @crossbind/extension-<store>` thêm một cửa hàng vào ứng dụng. Mỗi cửa hàng có trang riêng:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Trình cài đặt và ký số](/guide/installers/): ảnh đĩa, package Debian và chương trình cài đặt, và các khóa ký ứng dụng macOS hoặc Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Cập nhật](/guide/updates/): một ứng dụng desktop tự cập nhật và một ứng dụng từ cửa hàng tự cập nhật trang của nó, với các bản cập nhật chỉ do khóa của bạn ký.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) và [GitHub Releases](/guide/github-releases/): mỗi nơi một lệnh, từ máy của bạn hoặc từ CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): một ứng dụng Linux, tới người kiểm thử rồi tới mọi người.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): ứng dụng Quest, đến một kênh thử nghiệm riêng tư rồi đến khâu xét duyệt của Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget và Microsoft Store](/guide/winget-microsoft-store/): cả hai đều lấy chương trình cài đặt Windows từ một bản phát hành trên GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Mỗi cửa hàng là một publisher do một [extension](/guide/using-extensions/) thêm vào; một extension của bạn có cùng tên sẽ thay thế extension của crossbind.',
    Size: 'Kích thước',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'Không có engine trình duyệt nào bên trong, nên ứng dụng vẫn nhỏ: xem [kích thước của ứng dụng mẫu](/guide/performance/#size).',
    Limits: 'Giới hạn',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Một trang từ công cụ build:** Vite, Rsbuild, Rspack, webpack, static export của Next.js, Rollup, Rolldown, esbuild hoặc Bun. Ứng dụng mang theo trang của nó và không chạy máy chủ nào, nên một trang được render ở mỗi request, như dynamic route của Next.js, không thể là trang đó: hãy render nó phía client, với dữ liệu lấy từ một API. Để hiển thị nguyên một trang web đã triển khai, hãy thêm `@crossbind/extension-page-navigation`, khai báo origin của trang web trong `pageNavigation({ load })` và mở nó bằng `location.href`; trang đó không đến được hàm nào của ứng dụng, và một cửa hàng có thể từ chối một ứng dụng chỉ hiển thị một trang web ([Bảo mật](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 và Android 13** trở lên: iOS chỉ trên arm64, Android trên arm64-v8a và x86_64 với Android System WebView 116 trở lên. Một ứng dụng Android TV chạy từ Android 12 trở lên, cả trên armeabi-v7a 32 bit.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** cần một hệ thống glibc có WebKitGTK 4.1, bản phát hành 2.40 trở lên. **Windows** cần WebView2 Runtime, thứ có sẵn trong Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Chưa phải mọi thứ đều đã được kiểm tra ở mọi nơi:** ký bằng một Developer ID thật và notarize, ký trên Windows bằng dịch vụ khóa trên cloud, build trên máy Windows và một số hàm desktop trên Linux và Windows. [Tài liệu tham khảo](/reference/app/limits/) liệt kê những gì vẫn chưa được kiểm tra trên từng nền tảng.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) là template: một trang, code C++ và một thư viện build sẵn, với một script cho mọi nền tảng. Tài liệu tham khảo đầy đủ: [Danh tính và cửa sổ](/reference/app/window/) và các trang sau nó.',
    Apps: 'Ứng dụng',
    Extensions: 'Extension',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
