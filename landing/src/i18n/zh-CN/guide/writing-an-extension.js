// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Chinese (China), keyed by its English.
export default {
    'Writing an extension': '编写扩展',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        '以任何 crossbind 应用都能列出的包的形式，为应用提供其宿主缺少的原生函数：它的结构、步骤和检查。',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        '扩展为应用的宿主添加函数，应用的页面可以在扩展支持的每个平台上按名称调用这些函数。当应用需要用到设备的某种能力（例如剪贴板、传感器或系统对话框），而 Web 自己的 API 在系统 webview 中做不到或做得更差时，就编写一个扩展。',
    'What it is, and when': '扩展是什么，何时使用',
    'An extension is a package that:': '扩展是这样一个包：',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        '为应用的宿主添加函数，页面可以在它支持的每个平台上按名称调用这些函数；',
    'builds from sources it carries, with no download;': '从它自带的源码构建，无需下载；',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        '检查页面传入的每个选项，拒绝不接受的选项，并说明如何修正；',
    'has page-side checks that pass in an app on each of its platforms.': '带有页面端的检查，并在它支持的每个平台上的应用中通过。',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        '如果页面把 C 或 C++ 当作库来调用，不需要宿主的参与，请改为发布库（[发布库](/guide/publishing-a-library/)）。如果代码只属于一个应用，请把扩展放在应用的仓库中，并在应用的 `crossbind.config.js` 中列出它，把 `root` 设为它的文件夹，就像包会提供的那样。如果要支持另一个包管理器的包（项目像使用 Conan 的包一样声明并导入它们），请编写一个包来源，它不需要应用（[包来源](/reference/extension-api/libraries/#package-sources)）。',
    'The package': '包',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` 会创建一个起点：`crossbind-extension-<name>`，其中包含一个每个平台都会从 `native/<name>.cpp` 编译的函数、页面的模块和类型，以及一个以项目命名的 README。',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        '可以把它与 crossbind 的[剪贴板扩展](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard)对照：',
    "Every platform compiles `app.sources`, so a source there that calls a platform's code needs that code on every platform. An extension that takes some platforms alone gives its sources per platform, the entry among them; on a platform it gives none, the page's call rejects as the host has no such function: say so in the README.":
        '每个平台都会编译 `app.sources`，因此其中调用某个平台代码的源文件需要该代码在每个平台上都存在。只支持部分平台的扩展要按平台提供源码（包括入口源文件）；在它没有提供源码的平台上，由于宿主没有这样的函数，页面的调用会被拒绝：请在 README 中说明这一点。',
    Steps: '步骤',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[扩展 API](/reference/extension-api/descriptor/) 是完整的约定；下面的步骤是工作的顺序：',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 11`, the version of the contract it is written for, and `replaces` for each role of the host's it takes.":
        '**命名。**使用小写字母和数字，以字母开头，中间用短横线分隔。先在 npm 上搜索关键字 `crossbind-extension`，避免两个扩展使用同一个名称，否则同时列出两者的应用会停止构建：crossbind 保留了 `app`、`events`、`windows`、`crossbind` 以及以 `page-` 开头的名称，与宿主的某个角色同名的扩展会让构建停止，而与宿主的某个扩展同名的扩展会取代它。为它设置 `contract: 11`（它所针对的约定版本），并为它接管的宿主的每个角色设置 `replaces`。',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**编写共享的 C++。**入口把每个函数注册为 `<name>.<function>`（应用在启动时会检查这些注册），检查选项，并把调用交给平台的代码。需要等待的函数（例如读取文件的函数）使用 `inBackground()`；调用平台 UI 的函数使用 `onMainThread()`，它会在主线程上已排队的任务之后运行，在 Android 上则通过 Java 运行。扩展在应用运行时要启动的内容在 `onStart` 中启动，为某个页面保留的内容在 `onPage` 中释放。',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**编写各平台的代码。**每个平台都要对调用作出一次响应，可以在任何线程上进行。失败时以 `crossbind: ` 加上发生的情况拒绝；函数绝不能什么都不做。',
    "**Declare what each platform links and takes** in `crossbind.extension.js`, never by editing the app's generated projects: its folders of includes and macros, frameworks, libraries and entitlements, an Apple app's Info.plist keys, as a usage description with a reason the extension's options take from the app, an iOS app's privacy reasons, an Android app's permissions, manifest elements and resources, and in `app.licenses` the code of others it carries. An iOS app extension, as a widget, is a target the descriptor declares in `app.ios.targets`, whose own sources Xcode compiles apart from the host's.":
        '**声明每个平台链接和需要的内容**，写在 `crossbind.extension.js` 中，绝不要通过编辑应用生成的项目来实现：include 和宏所在的文件夹、框架、库和权利（entitlement），Apple 应用的 Info.plist 键（例如使用说明，其理由由扩展的选项从应用获取），iOS 应用的隐私理由，Android 应用的权限、清单元素和资源，以及在 `app.licenses` 中声明它附带的他人代码。iOS 应用扩展（例如小组件）是描述符在 `app.ios.targets` 中声明的目标，Xcode 会把它自己的源码与宿主的源码分开编译。',
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**编写页面的模块和类型。**每个函数在调用 `invoke` 之前检查参数，这样类型错误会立即失败，并带上扩展的名称。',
    "**Try it in an app.** `npm pack` it, and `crossbind add` the tarball in an app, which installs it and lists it in the app's `crossbind.config.js`; then build each platform: `crossbind app build -p macos`, `linux`, `windows`, `ios` and `android`. Linux and Windows build in crossbind's Docker images. A build sees the project's `paths.base` alone, its folder unless set, so a package linked in from beside the app, as a workspace's, takes `paths: { base: '..' }` or above both; a packed tarball installed into the app takes nothing.":
        "**在应用中试用。**用 `npm pack` 打包它，并在应用中用 `crossbind add` 添加该 tarball，这会安装它并把它列入应用的 `crossbind.config.js`；然后构建每个平台：`crossbind app build -p macos`、`linux`、`windows`、`ios` 和 `android`。Linux 和 Windows 在 crossbind 的 Docker 镜像中构建。构建只能看到项目的 `paths.base`（未设置时为项目文件夹），因此从应用旁链接进来的包（例如工作空间中的包）需要设置 `paths: { base: '..' }` 或更上级的目录；打包成 tarball 并安装到应用中的则不需要。",
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**验证。**在每个平台上，由应用的页面调用每个函数并检查其返回结果：桌面上用 `crossbind app dev`，iOS 上用 Simulator，Android 上用模拟器。crossbind 自己的扩展把检查写在 `e2e/desktop-app/src/main.js` 中，例如 `checkClipboard`。crossbind 如何检查自己的扩展：[测试](/reference/extension-api/packaging/#testing)。',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**发布。**用 `npm publish` 发布，包的许可证写成 SPDX 表达式，带上关键字 `crossbind-extension`，把 `crossbind` 作为对等依赖（peer dependency）并写上验证过的版本，再用 `crossbind.category` 指定 crossbind.dev 扩展页面把它列在哪个标题下：`geo`、`image`、`database`、`crypto`、`network`、`text`、`compression`、`system`、`links`、`webview`、`publishing`、`installers`、`integrations`、`languages` 或 `sources`。要在页面上获得 Provenance 标记，请在 CI 中用 `npm publish --provenance` 发布，或通过受信任的发布者（trusted publisher）发布。',
    'Beyond functions': '函数之外',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        '通过同一个注册表，扩展能处理的不只是调用，每一项在扩展 API 中都有对应的章节：',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        '页面加载的 URL（例如 `<img>` 和 `<video>` 加载的）：`registry.route()`，[路由](/reference/extension-api/routes/#routes)。',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        '返回结果之前的进度，以及页面的取消：`call.send()`、`call.onCancel()`，[消息、取消与字节](/reference/extension-api/messages/)。',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        '应用运行时它要启动的内容，以及应用的窗口、页面、在用户面前的状态、退出和重新打开：`onStart`、`onWindow`、`onWindowClosed`、`onPage`、`onActive`、`onClose`、`onQuitRequest`、`onQuit`、`onReopen`，[原生端](/reference/extension-api/native/)。',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        '页面监听的事件：`registry.events()`，[原生端](/reference/extension-api/native/)。',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        '启动，以及系统用来打开应用的链接、文件、用户活动和快捷操作：`onLaunch`、`onOpenUrl`、`onOpenFiles`、`onUserActivity`、`onShortcutItem`，以及描述符所声明的内容，[启动与链接](/reference/extension-api/links/#launches-and-links)。',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'iOS 和 macOS 上的通知与推送：`onNotification`、`addNotificationCategories()`、`registerForPush()`、`onPushToken`、`onPushTokenFailure`、`onPushMessage`，[通知与推送](/reference/extension-api/links/#notifications-and-push)。',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `replaces`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        '页面的导航、下载、拖放、对话框、权限和文件输入：各自角色的钩子，扩展用 `replaces` 从宿主接管这些角色，[页面的请求](/reference/extension-api/page/#the-page-s-requests)。',
    "What one of the host's own does, as its tray: `replaces`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        '宿主自带的某个扩展所做的事（例如托盘）：`replaces`，[宿主自带的扩展](/reference/extension-api/host/#the-host-s-own-extensions)。',
    'Files the app carries for it, as models: `app.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        '应用为它附带的文件（例如模型）：`app.files`、`registry.files()`，[什么是扩展](/reference/extension-api/descriptor/#what-an-extension-is)。',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        '应用上架的商店，或安装桌面应用的程序：`publisher`、`installer`，[发布器](/reference/extension-api/publishers/#publishers)、[安装程序](/reference/extension-api/publishers/#installers)。',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        '`crossbind app` 的命令：`commands`，[命令](/reference/extension-api/publishers/#commands)。',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `app.ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'iOS 应用的小组件、共享扩展或通知服务，以及它与应用共享的 App Group：`app.ios.targets`，[iOS 应用扩展](/reference/extension-api/mobile/#ios-app-extensions)。',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        '系统在启动时交给应用的内容会到达描述符所指定的所有者：一个 scheme、文件类型、网站、用户活动类型或快捷操作只有一个所有者，即应用或某一个扩展，声明了它的扩展会调用相应的钩子。宿主为自己保留的内容见[宿主保留的内容](/reference/extension-api/limits/#what-the-host-keeps)。',
    'Before you publish': '发布之前',
    "Every option the page gives is checked in C++, and in the page's module.": '页面传入的每个选项都在 C++ 和页面的模块中经过检查。',
    'Each call is answered once on every path, a failure as well.': '每个调用在每条路径上都只响应一次，失败时也是如此。',
    "Nothing holds up the module's thread.": '没有任何内容阻塞模块的线程。',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        '如果应用没有在扩展的选项中明确开启，扩展不会做超出页面自身能力范围的事。',
    'Each platform the README names has passed its page-side checks.': 'README 中列出的每个平台都已通过页面端的检查。',
    'The package carries every source it builds from, and no binary; `app.licenses` names the code of others in it.':
        '包附带了构建所需的全部源码，不含任何二进制文件；`app.licenses` 列出了其中他人的代码。',
    "The extension gives the `contract` it is written for, and `replaces` for each role of the host's it takes.":
        '扩展给出了它所针对的 `contract`，并为它接管的宿主的每个角色给出了 `replaces`。',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        '每个钩子都在其章节所指定的线程上工作，并通过 `registry.events()` 把页面应该知道的内容传下去；对于可能在页面开始监听之前到来的内容（例如启动时的内容），使用 `hold()`。',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        '扩展拥有的每个 scheme、文件类型、网站、用户活动类型和快捷操作都写在它的描述符中，并且在系统会交出它们的每个平台上，接收它们的钩子都会被调用。',
    'The files it carries are its own, inside its folder, with no link.': '它附带的文件都是它自己的，位于它的文件夹内，没有链接。',
};
