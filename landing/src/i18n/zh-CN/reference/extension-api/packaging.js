// The reference's "Packaging and testing" page (src/reference/pages/extension-api/packaging.js) in Chinese (China), keyed by its English.
export default {
    Group: '分组',
    'Extension categories': '扩展类别',
    'Choose one `crossbind.category` ID for the feature your extension exposes. The catalog derives the group from that ID. Community packages with a missing or unknown ID appear under Other. Add search terms to npm `keywords`.':
        '根据扩展提供的功能选择一个 `crossbind.category` ID。目录根据该 ID 确定分组。没有 ID 或 ID 无法识别的社区包列在“其他”下。将搜索词添加到 npm 的 `keywords` 中。',
    'Packaging and testing': '打包与测试',
    "What an extension's package holds, and how to test it.": '扩展的包包含什么，以及如何测试它。',
    "What an extension's package holds, and how it is tested.": '扩展的包包含什么，以及它是如何被测试的。',
    'The package': '包',
    "An extension's `package.json`:": '扩展的 `package.json`：',
    'names it `@<scope>/extension-<name>`, or `crossbind-extension-<name>` without a scope;':
        '把它命名为 `@<scope>/extension-<name>`，没有作用域时为 `crossbind-extension-<name>`；',
    'exports the descriptor at the package root and the page functions through `./page`;':
        '在包的根导出描述符，并通过 `./page` 导出页面函数；',
    'lists the native sources in `files`;': '在 `files` 中列出原生源文件；',
    'names the crossbind versions it works with as a peer dependency of `crossbind`;':
        '以 `crossbind` 的对等依赖写明它适用的 crossbind 版本；',
    'has the keyword `crossbind-extension`, by which npm finds extensions;': '带有关键词 `crossbind-extension`，npm 靠它找到扩展；',
    'has the license of the code it carries, its own and any it wraps, as an SPDX expression.':
        '以 SPDX 表达式写明它所附带代码的许可证，包括它自己的代码和它封装的任何代码。',
    'Install a packed copy in a clean project to check that the package root exposes the descriptor and the page entry has its types.':
        '把打包后的副本安装到一个干净的项目中，检查包的根是否提供描述符，以及页面入口是否带有类型。',
    "Its `crossbind.extension.js` gives the extension's `contract`, as [Versions](/reference/extension-api/descriptor/#versions) says. The native code an extension builds from is in the package, pinned with it; a build downloads none.":
        '它的 `crossbind.extension.js` 给出扩展的 `contract`，参见[版本](/reference/extension-api/descriptor/#versions)。扩展构建所用的原生代码都在包中，随包一起固定版本；构建不会下载任何原生代码。',
    '`{create} -- <name> Extension` scaffolds one, `crossbind-extension-<name>`, from `examples/app-extension`.':
        '`{create} -- <name> Extension` 会从 `examples/app-extension` 创建一个名为 `crossbind-extension-<name>` 的扩展。',
    Testing: '测试',
    "Native code has its checks in an app: the page calls the extension's functions and checks what they answer, on each platform the extension takes. crossbind's own run in `e2e/desktop-app`, whose page checks the clipboard on macOS, Linux, Windows, the iOS Simulator and the Android emulator, and the page's requests through extensions of its own that take the roles `page-dialogs`, `page-permissions`, `page-downloads` and `page-navigation`, with functions of the roles' names: a download saved and one cancelled, without a dialog, and navigations of the top frame and a frame refused, each of the page that made it. Its probe extension takes every part an extension adds to an app, as its page checks: C beside C++, with folders and macros of its own, an Apple app's Info.plist key, an iOS app's privacy reasons, an Android app's permission, manifest elements and resources, `invoke()`, `onStart` before the window, `onWindow`'s window, the app's, `appId()`, `onPage` with the page each call comes from, a hook of a role it does not hold, which the host refuses, the window's `onClose`, `onActive`, `onQuitRequest`, macOS's `onReopen`, the files of its type and the https links of its site, which reach it as the app's own reach the page, its route, a body and a file in its ranges, with the page that asks, calls with messages, cancels and bytes, of its C++ and on Android of its Java, the files it carries, the Dock's menu, the user activities and quick action taps it hands the app's delegates, as the system does, the host's notification center, as a notification is shown and answered, the push token and a silent push, and its events through `registry.events()`, for every page, for the page in front, for one page and held, as a desktop page opens a second window and the probe sees each close. It serves origins of the role `project` too, whose proxy fetches the built page from the run's endpoint, as from a dev server, and the page opens one in its window: what the page gets there, the roles of its calls, the tokens, frames and navigations of each origin, the origin's end and its storage when served again, the host's `fetch()` and the proxy. `e2e/app-page-requests` keeps the host's own, whose dialogs its run answers as the app's user would, on Linux and Windows. The JavaScript is unit-tested as any package's.":
        '原生代码在应用中接受检查：页面调用扩展的函数并检查它们的应答，在扩展支持的每个平台上都是如此。crossbind 自带的扩展在 `e2e/desktop-app` 中运行，它的页面在 macOS、Linux、Windows、iOS Simulator 和 Android 模拟器上检查剪贴板，并通过它自己的、承担 `page-dialogs`、`page-permissions`、`page-downloads` 和 `page-navigation` 角色并带有以这些角色命名的函数的扩展，检查页面的请求：一次被保存的下载和一次被取消的下载（都没有对话框），以及顶层框架和某个框架被拒绝的导航，每一项都来自发起它的页面。它的 probe 扩展使用扩展能为应用添加的每个部分，并由页面逐一检查：与 C++ 并存的 C，带有自己的文件夹和宏；Apple 应用的 Info.plist 键、iOS 应用的隐私理由、Android 应用的权限、清单元素和资源；`invoke()`、窗口出现之前的 `onStart`、`onWindow` 得到的窗口（即应用的窗口）、`appId()`、带有每个调用所来自页面的 `onPage`、宿主会拒绝的、它不承担的角色的钩子、窗口的 `onClose`、`onActive`、`onQuitRequest`、macOS 的 `onReopen`；它的类型的文件和它的网站的 https 链接，它们像应用自己的文件和链接到达页面那样到达它；它的路由，在其范围内的请求体和文件，以及发出请求的页面；带有消息、取消和字节的调用，来自它的 C++ 代码以及 Android 上的 Java 代码；它附带的文件、程序坞菜单、它像系统那样交给应用 delegate 的用户活动和快捷操作点按、宿主的通知中心（显示通知并作出回应时）、推送令牌和静默推送，以及它通过 `registry.events()` 发送的事件：发给每个页面、发给前台页面、发给某个页面以及被保留的事件，桌面页面会打开第二个窗口，probe 会看到每个窗口关闭。它还提供 `project` 角色的源，其代理像从开发服务器获取那样从本次运行的端点获取构建好的页面，页面会在自己的窗口中打开这样的一个源：页面在那里得到的内容、其调用的角色、每个源的令牌、框架和导航、源的结束以及再次提供时的存储、宿主的 `fetch()` 和代理。`e2e/app-page-requests` 保留宿主自带的扩展，在 Linux 和 Windows 上，它的运行会像应用的用户那样回答宿主的对话框。JavaScript 部分则像任何包一样进行单元测试。',
};
