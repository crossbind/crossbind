// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Vietnamese, keyed by its English.
export default {
    'Process bytes on a worker':
        'Xử lý byte trên luồng nền',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Đặt các giới hạn chung trong cấu hình rồi dựng lại ứng dụng. Tiện ích mở rộng kiểm tra yêu cầu hủy giữa các khối.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Tác vụ gốc](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Viết extension',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'Cung cấp cho ứng dụng một hàm native mà host của nó không có, dưới dạng một package mà ứng dụng crossbind nào cũng khai báo được: cấu trúc, các bước và các bước kiểm tra.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'Một extension thêm hàm vào host của ứng dụng, những hàm mà trang gọi theo tên trên mọi nền tảng extension hỗ trợ. Hãy viết một extension khi ứng dụng cần thứ gì đó của thiết bị, như clipboard, một cảm biến hoặc một hộp thoại hệ thống, mà API của chính web không làm được trong webview của hệ thống, hoặc làm kém hơn.',
    'What it is, and when': 'Extension là gì, và khi nào cần',
    'An extension is a package that:': 'Một extension là một package:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'thêm hàm vào host của ứng dụng, những hàm mà trang gọi theo tên, trên mọi nền tảng nó hỗ trợ;',
    'builds from sources it carries, with no download;': 'build từ mã nguồn nó mang theo, không tải gì về;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'kiểm tra mọi tùy chọn mà trang đưa vào, và reject những gì nó từ chối kèm cách khắc phục;',
    'has page-side checks that pass in an app on each of its platforms.':
        'có các bước kiểm tra phía trang chạy đạt trong một ứng dụng trên từng nền tảng của nó.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'Với code C hoặc C++ mà trang gọi như một thư viện, không cần host riêng, hãy phát hành thư viện thay vào đó ([Phát hành package](/guide/publishing-a-library/)). Với code chỉ dành cho một ứng dụng, hãy giữ extension trong repository của ứng dụng và khai báo nó trong `crossbind.config.js` với `root` là thư mục của nó, như một package sẽ cung cấp. Với các package của một trình quản lý package khác, mà dự án khai báo và import như với package của Conan, hãy viết một nguồn package, thứ không cần ứng dụng ([Nguồn package](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'Package',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` tạo điểm khởi đầu: `crossbind-extension-<name>`, với một hàm mà mọi nền tảng biên dịch từ `native/<name>.cpp`, module cùng các kiểu cho trang và một README, đều được đặt tên theo dự án.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'So sánh nó với [extension clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) của crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Đặt mã nguồn dùng chung trong `gives['app:part'].sources` và code của nền tảng dưới tên nền tảng, ví dụ `macos: { sources: ['native/darwin.mm'] }`. Trên các nền tảng mà phần đó không có mã nguồn, host bỏ qua nó và các lời gọi từ trang bị từ chối. Liệt kê các nền tảng được hỗ trợ trong README.",
    Steps: 'Các bước',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[API của extension](/reference/extension-api/descriptor/) là toàn bộ hợp đồng; các bước là thứ tự công việc:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**Đặt tên.** Chữ thường và chữ số, bắt đầu bằng một chữ cái, các phần nối bằng dấu gạch ngang. Tìm trên npm từ khóa `crossbind-extension` trước, để hai extension không dùng chung một tên, điều sẽ làm dừng một ứng dụng khai báo cả hai: crossbind giữ riêng `app`, `events`, `windows`, `crossbind` và các tên bắt đầu bằng `page-`, một extension có tên trùng một vai trò của host sẽ làm dừng bản build, và một extension có tên trùng một extension của host sẽ thay thế nó. Đặt `contract: 13`, phiên bản hợp đồng mà nó được viết cho, và `roles` cho mỗi vai trò của host mà nó đảm nhận.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**Viết phần C++ dùng chung.** File entry đăng ký mỗi hàm dưới dạng `<name>.<function>` (ứng dụng kiểm tra tên này khi khởi động), kiểm tra các tùy chọn và chuyển lời gọi cho code của nền tảng. Một hàm phải chờ, như hàm đọc file, chạy qua `inBackground()`; hàm gọi UI của nền tảng chạy qua `onMainThread()`, thứ chạy nó sau những gì đang chờ ở đó, hoặc qua Java trên Android. Những gì extension khởi động khi ứng dụng chạy thì được khởi động trong `onStart`, và những gì nó giữ cho một trang thì được buông ra trong `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Viết từng nền tảng.** Mỗi nền tảng trả lời lời gọi đúng một lần, từ thread bất kỳ. Một lỗi sẽ reject với `crossbind: ` kèm điều đã xảy ra; một hàm không bao giờ im lặng không làm gì.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Khai báo yêu cầu của nền tảng.** Trong `crossbind.extension.js`, đặt thư mục include, define và cài đặt nền tảng trong `gives['app:part']`. Trong `ios`, khai báo framework, entitlement, mô tả mục đích sử dụng, lý do quyền riêng tư và mọi target riêng như widget. Trong `android`, liệt kê quyền, mục manifest và tài nguyên. Quá trình build tạo các dự án native từ những cài đặt này.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Viết module và các kiểu cho trang.** Mỗi hàm kiểm tra tham số trước khi gọi `invoke`, để một kiểu sai thất bại ngay lập tức, kèm tên của extension.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**Thử trong một ứng dụng.** Chạy `npm pack` trong thư mục extension. Từ ứng dụng, chạy `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` với đường dẫn tới tarball của bạn, rồi `crossbind build -o app -p macos`. Lặp lại cho mỗi nền tảng bạn hỗ trợ. Nếu bạn liên kết extension trong lúc phát triển, hãy giữ cả hai package trong cùng một workspace.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**Kiểm tra.** Trang của ứng dụng gọi từng hàm và kiểm tra câu trả lời, trên từng nền tảng: trên desktop với `crossbind app dev`, trên iOS trong iOS Simulator và trên Android trong trình mô phỏng. Các extension của chính crossbind có các bước kiểm tra trong `e2e/desktop-app/src/main.js`, như `checkClipboard`. Cách crossbind kiểm tra extension của chính nó: [Kiểm thử](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**Phát hành.** Chạy `npm publish` với giấy phép của package là biểu thức SPDX của nó, từ khóa `crossbind-extension`, `crossbind` là peer dependency với các phiên bản đã được kiểm tra cùng, và `crossbind.category` nêu mục mà trang Extension của crossbind.dev xếp nó vào: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` hoặc `sources`. Hãy phát hành từ CI bằng `npm publish --provenance`, hoặc qua một trusted publisher, để có dấu “Nguồn gốc” trên trang.',
    'Beyond functions': 'Ngoài hàm',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'Một extension nhận nhiều hơn các lời gọi, qua cùng registry, mỗi thứ có mục riêng trong API của extension:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'URL mà trang tải, như `<img>` và `<video>` tải: `registry.route()`, [Route](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'Tiến độ trước câu trả lời, và việc trang hủy: `call.send()`, `call.onCancel()`, [Thông điệp, lệnh hủy và byte](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'Những gì nó khởi động khi ứng dụng chạy, các cửa sổ và trang của ứng dụng, trạng thái hiển thị với người dùng, việc thoát và mở lại: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [Phía native](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'Sự kiện mà trang lắng nghe: `registry.events()`, [Phía native](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Các lần khởi chạy, và các liên kết, file, user activity và thao tác nhanh mà hệ thống dùng để mở ứng dụng: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, cùng những gì descriptor khai báo, [Khởi chạy và liên kết](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'Thông báo và push trên iOS và macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Thông báo và push](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'Các lần điều hướng, tải về, thả, hộp thoại, quyền và ô chọn file của trang: các hook thuộc vai trò của từng thứ, mà một extension nhận lại từ host bằng `roles`, [Các yêu cầu của trang](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'Những gì một extension riêng của host làm, như khay hệ thống: `roles`, [Các extension riêng của host](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'Các file mà ứng dụng mang theo cho nó, như model: `app:part.files`, `registry.files()`, [Extension là gì](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Một cửa hàng mà ứng dụng được phát hành lên, hoặc thứ cài đặt một ứng dụng desktop: `publisher`, `installer`, [Publisher](/reference/extension-api/publishers/#publishers), [Trình cài đặt](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Một lệnh của `crossbind app`: `commands`, [Lệnh](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'Một widget, một share extension hoặc một notification service của ứng dụng iOS, và App Group mà nó dùng chung với ứng dụng: `ios.targets`, [App extension iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'Những gì hệ thống trao cho ứng dụng lúc khởi chạy sẽ đến chủ sở hữu mà descriptor nêu tên: một scheme, một loại file, một trang web, một loại user activity hoặc một thao tác nhanh chỉ có một chủ sở hữu, là ứng dụng hoặc một extension, và extension khai báo nó sẽ gọi hook của mình. Những gì host giữ cho riêng nó được liệt kê trong [Những gì host giữ lại](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'Trước khi phát hành',
    "Every option the page gives is checked in C++, and in the page's module.":
        'Mọi tùy chọn mà trang đưa vào đều được kiểm tra trong C++, và trong module của trang.',
    'Each call is answered once on every path, a failure as well.':
        'Mỗi lời gọi được trả lời đúng một lần trên mọi nhánh xử lý, kể cả khi thất bại.',
    "Nothing holds up the module's thread.": 'Không có gì chặn thread của module.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Không có gì vượt quá những gì trang tự làm được, trừ khi ứng dụng cho phép trong tùy chọn của extension.',
    'Each platform the README names has passed its page-side checks.':
        'Mỗi nền tảng mà README nêu tên đều đã vượt qua các bước kiểm tra phía trang.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'Package mang theo mã nguồn của nó. Trường `bundled` của `app:part` liệt kê code bên thứ ba được phân phối cùng phần đó.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'Extension nêu `contract` mà nó được viết cho, và `roles` cho mỗi vai trò của host mà nó đảm nhận.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Mỗi hook làm việc trên thread mà mục của nó nêu, và chuyển những gì trang cần biết qua `registry.events()`, với `hold()` khi sự kiện có thể đến trước khi trang lắng nghe, như sự kiện của một lần khởi chạy.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Mỗi scheme, loại file, trang web, loại user activity và thao tác nhanh mà extension sở hữu đều có trong descriptor của nó, và hook nhận chúng được gọi trên mỗi nền tảng mà hệ thống trao chúng.',
    'The files it carries are its own, inside its folder, with no link.':
        'Các file nó mang theo là của chính nó, nằm trong thư mục của nó, không có liên kết nào.',
};
