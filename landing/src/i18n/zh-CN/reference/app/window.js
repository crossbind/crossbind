// The reference's "Identity and window" page (src/reference/pages/app/window.js) in Chinese (China), keyed by its English.
export default {
    'Identity and window': '标识与窗口',
    "The app's name, identity, window, windows, icon and what the app holds.": '应用的名称、标识、窗口、更多窗口、图标，以及应用附带的内容。',
    'The settings of `app()` that name an app and shape its window: its identity, its window and other windows, its icon, and what it carries.':
        '`app()` 中为应用命名并设定其窗口的设置：它的标识、窗口和其他窗口、图标，以及它附带的内容。',
    'Every setting': '全部设置',
    'The bundle id of a macOS or iOS app and the application id of an Android app, which takes no hyphens.':
        'macOS 或 iOS 应用的 Bundle ID，以及 Android 应用的应用 ID（不能含有连字符）。',
    '`dev.crossbind.<general.name>`, on Android with an underscore for each hyphen':
        '`dev.crossbind.<general.name>`，在 Android 上每个连字符换成下划线',
    'The Apple team that signs an iOS app ([iOS](/reference/app/ios-and-android/#ios)).':
        '为 iOS 应用签名的 Apple 团队（[iOS](/reference/app/ios-and-android/#ios)）。',
    '`XCODE_DEVELOPMENT_TEAM` of `~/.crossbind/config.json`': '`~/.crossbind/config.json` 中的 `XCODE_DEVELOPMENT_TEAM`',
    "The name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android. Text without a quotation mark, a backslash or a control character ([The window](#the-window)).":
        '应用显示的名称：窗口标题、macOS 菜单、Windows 文件说明，以及 iOS 和 Android 上图标下方的标签。文本中不能含有引号、反斜杠或控制字符（[窗口](#the-window)）。',
    "The line a macOS app's About panel and a Windows executable's details show, text as `name` is.":
        'macOS 应用的“关于”面板和 Windows 可执行文件的详细信息中显示的那一行文字，规则与 `name` 相同。',
    none: '无',
    "One of Apple's app categories, as `public.app-category.<category>` names them: macOS shows the app under it, and a Linux menu under the freedesktop category closest to it ([The window](#the-window)).":
        'Apple 的应用类别之一，名称同 `public.app-category.<category>` 中的写法：macOS 会把应用列在该类别下，Linux 菜单则把它列在最接近的 freedesktop 类别下（[窗口](#the-window)）。',
    'The desktop window: the size of its page, its limits, whether it resizes and opens full screen, and its background color ([The window](#the-window)).':
        '桌面窗口：页面的大小、大小限制、是否可以调整大小和以全屏打开，以及背景颜色（[窗口](#the-window)）。',
    "The program and its arguments that build the page where no integration finds the tool by its config file, as `['node', 'build.mjs']` or `['bun', 'build.bun.mjs']`. It comes before any tool's config ([The tool](/reference/cli/app/#tool)).":
        "在没有任何集成能通过配置文件找到工具时，用来构建页面的程序及其参数，例如 `['node', 'build.mjs']` 或 `['bun', 'build.bun.mjs']`。它优先于任何工具的配置（[工具](/reference/cli/app/#tool)）。",
    'The schemes whose links open the app, as `myapp://…` ([Links](/reference/app/links/#links)).':
        '其链接会打开应用的 scheme，例如 `myapp://…`（[链接](/reference/app/links/#links)）。',
    'The types of files the app opens ([Files](/reference/app/links/#files)).':
        '应用能打开的文件类型（[文件](/reference/app/links/#files)）。',
    "The https links of the app's sites that open it on iOS and Android ([The app's sites](/reference/app/links/#the-app-s-sites)).":
        '在 iOS 和 Android 上会打开应用的应用网站 https 链接（[应用的网站](/reference/app/links/#the-app-s-sites)）。',
    'The user activities an iOS or macOS app continues, as Handoff does ([User activities](/reference/app/links/#user-activities)).':
        'iOS 或 macOS 应用可以接续的用户活动，就像接力（Handoff）那样（[用户活动](/reference/app/links/#user-activities)）。',
    "The quick actions a long press of an iOS or Android app's icon shows ([Quick actions](/reference/app/links/#quick-actions)).":
        '长按 iOS 或 Android 应用的图标时显示的快捷操作（[快捷操作](/reference/app/links/#quick-actions)）。',
    'The devices the page may use through `getUserMedia()` and `navigator.geolocation`, each with the reason iOS shows when it asks ([Devices](/reference/app/page/#devices)).':
        '页面可以通过 `getUserMedia()` 和 `navigator.geolocation` 使用的设备，每一项都附有 iOS 询问时显示的理由（[设备](/reference/app/page/#devices)）。',
    "The origins beyond the app's own whose pages load in the app, as `{ load: ['https://docs.example.com'] }`; any other link opens in the browser ([Security](/reference/app/security/)).":
        "除应用自己的源之外，其页面可以在应用中加载的源，例如 `{ load: ['https://docs.example.com'] }`；其他任何链接都在浏览器中打开（[安全](/reference/app/security/)）。",
    "Whether an iOS app uses encryption that export rules do not exempt: `false` for none or only the system's, as HTTPS, and `true` for its own. A legal statement, so it has no default ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS 应用是否使用了出口管制规则未予豁免的加密：不使用加密或只使用系统的加密（例如 HTTPS）时为 `false`，使用自己的加密时为 `true`。这是一项法律声明，因此没有默认值（[iOS](/reference/app/ios-and-android/#ios)）。',
    "Apple's reasons for the required reason API an iOS app calls, by category: `fileTimestamp`, `systemBootTime`, `diskSpace`, `activeKeyboards` and `userDefaults` ([iOS](/reference/app/ios-and-android/#ios)).":
        'iOS 应用调用的需要说明理由的 API 的 Apple 理由，按类别给出：`fileTimestamp`、`systemBootTime`、`diskSpace`、`activeKeyboards` 和 `userDefaults`（[iOS](/reference/app/ios-and-android/#ios)）。',
    "`multipleWindows`, whether an iPad's user and the page open more windows, and `appGroup`, the App Group the app shares with the app extensions its extensions add ([iOS](/reference/app/ios-and-android/#ios)).":
        '`multipleWindows`：iPad 用户和页面能否打开更多窗口；`appGroup`：应用与其扩展所添加的应用扩展共享的 App Group（[iOS](/reference/app/ios-and-android/#ios)）。',
    '`{ multipleWindows: false }`, and the App Group `group.<id>`':
        '`{ multipleWindows: false }`，以及 App Group `group.<id>`',
    '`sandbox`, whether a macOS app runs in the App Sandbox, which the Mac App Store takes alone ([The App Sandbox](/reference/app/installers/#the-app-sandbox)).':
        '`sandbox`：macOS 应用是否在 App Sandbox 中运行，Mac App Store 只接受这样的应用（[App Sandbox](/reference/app/installers/#the-app-sandbox)）。',
    "The project's files and folders the app carries for its own native code, read-only ([What the app holds](#what-the-app-holds)).":
        '应用为自己的原生代码附带的项目文件和文件夹，只读（[应用附带的内容](#what-the-app-holds)）。',
    "A square PNG, at best 1024 × 1024, from which the build makes each platform's icon ([The icon](#the-icon)).":
        '一张正方形 PNG，最好是 1024 × 1024，构建会用它生成各平台的图标（[图标](#the-icon)）。',
    "the system's": '系统默认的',
    "The installers a desktop build makes: of crossbind's, `dmg`, `deb`, `tar-gz`, `nsis`, `zip` and `msix`, and of its extensions'. A name that is no installer stops the build ([Installers](/reference/app/installers/#installers)).":
        '桌面构建生成的安装程序：crossbind 自带的 `dmg`、`deb`、`tar-gz`、`nsis`、`zip` 和 `msix`，以及其扩展提供的安装程序。不是安装程序的名称会让构建停止（[安装程序](/reference/app/installers/#installers)）。',
    "each of the platform's, but `msix`": '该平台的所有安装程序，`msix` 除外',
    'The stores `crossbind app upload`, `release` and `store` go to, in order ([Stores](/reference/app/stores/)).':
        '`crossbind app upload`、`release` 和 `store` 按顺序作用的商店（[应用商店](/reference/app/stores/)）。',
    'the store that goes first for the platform': '该平台排在第一位的商店',
    "An extension's settings are its call's, as `updater({ url, publicKey })`, `msix({ name, publisher, publisherDisplayName })`, `shell({ openPath })` and `instance({ single })`. A setting given to `app()` that neither crossbind nor an extension the config lists reads stops the build.":
        '扩展的设置写在它自己的调用中，例如 `updater({ url, publicKey })`、`msix({ name, publisher, publisherDisplayName })`、`shell({ openPath })` 和 `instance({ single })`。传给 `app()` 的设置如果 crossbind 和配置中列出的扩展都不读取，构建就会停止。',
    'The window': '窗口',
    "`app({ name })` in `crossbind.config.js` is the name the app shows: its window's title, its macOS menus, its Windows file description and the label under its icon on iOS and Android; without it, the app shows `general.name`. A Windows app's executable also carries `package.json`'s version, which Windows takes as up to four numbers from 0 to 65535 and a prerelease part, as 1.2.3-beta.1. `app({ copyright })` is the line a macOS app's About panel and a Windows executable's details show. `app({ category })`, one of Apple's app categories (`developer-tools`, `games`, `puzzle-games` and the rest of `public.app-category.*`), is the one macOS shows the app under, and a Linux menu shows it under the freedesktop main category closest to it: Development for `developer-tools`, Game for any of the games, Utility for those with none of their own. `app({ window })` sizes the desktop window, and colors what the app shows behind its page:":
        '`crossbind.config.js` 中的 `app({ name })` 是应用显示的名称：窗口标题、macOS 菜单、Windows 文件说明，以及 iOS 和 Android 上图标下方的标签；没有它时，应用显示 `general.name`。Windows 应用的可执行文件还带有 `package.json` 中的版本，Windows 会把它读作最多四个 0 到 65535 之间的数字加上预发布部分，例如 1.2.3-beta.1。`app({ copyright })` 是 macOS 应用的“关于”面板和 Windows 可执行文件的详细信息中显示的那一行文字。`app({ category })` 是 Apple 的应用类别之一（`developer-tools`、`games`、`puzzle-games` 以及 `public.app-category.*` 中的其他类别），macOS 会把应用列在该类别下，Linux 菜单则把它列在最接近的 freedesktop 主类别下：`developer-tools` 对应 Development，各种游戏类别对应 Game，没有对应类别的则归入 Utility。`app({ window })` 设定桌面窗口的大小，并为应用在页面后面显示的内容设定颜色：',
    "The sizes are the page's, in whole pixels up to 16384, whatever frame the window adds around it; a display too small for the window holds it to its own size. The window opens in the middle of the screen, at 1024 × 768 without `width` and `height`, resizes unless `resizable` is false, and shrinks and grows to any size without `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, which need a window that resizes. `fullscreen: true` opens it full screen, which macOS's View menu leaves; on Windows and Linux the app gives no way out of it. An option the build cannot honour stops it, naming the option.":
        '这些尺寸是页面的尺寸，以整数像素为单位，最大 16384，不包括窗口在其周围添加的边框；如果显示器太小，放不下窗口，窗口会被限制在显示器的大小之内。窗口在屏幕中央打开，没有 `width` 和 `height` 时为 1024 × 768；除非 `resizable` 为 false，否则窗口可以调整大小；没有 `minWidth`、`minHeight`、`maxWidth` 和 `maxHeight` 时，窗口可以缩放到任意大小，这些选项要求窗口可以调整大小。`fullscreen: true` 会以全屏打开窗口，可以通过 macOS 的 View 菜单退出；在 Windows 和 Linux 上，应用不提供退出全屏的方法。构建无法满足的选项会让构建停止，并指出该选项。',
    "`titleBar: 'hidden'` lays a macOS app's page under its title bar: the title and the bar's background go, and its buttons stay at the window's top left, over the page, which draws its own toolbar there and leaves them room. The page moves the window by an element of `data-crossbind-drag`, as a window without a frame does. Windows and Linux keep their title bar; `'visible'`, the default, keeps it on macOS as well.":
        "`titleBar: 'hidden'` 会把 macOS 应用的页面铺到标题栏下面：标题和标题栏的背景消失，按钮留在窗口左上角、覆盖在页面之上，页面在那里绘制自己的工具栏，并为这些按钮留出空间。页面通过带有 `data-crossbind-drag` 的元素移动窗口，与无边框窗口相同。Windows 和 Linux 保留它们的标题栏；默认值 `'visible'` 在 macOS 上也会保留标题栏。",
    "`backgroundColor`, as `#rrggbb`, is what the app shows until its page paints, and behind a page without a background of its own: in the window on the desktop, and from the launch screen on iOS and Android, where the system bars' icons turn light on a dark color and dark on a light one. Without it, each platform shows its own. A page that follows the system's light and dark appearance gives two, `{ light: '#f2f2f2', dark: '#1e1e1e' }`: an iOS or Android app shows the one of the appearance the system has, from its launch screen on and as the system switches, and a desktop the light one.":
        "`backgroundColor`（形如 `#rrggbb`）是应用在页面绘制之前，以及在没有自己背景的页面后面显示的颜色：桌面上显示在窗口中，iOS 和 Android 上从启动屏幕开始显示，系统栏的图标在深色上变为浅色，在浅色上变为深色。没有它时，各平台显示自己的默认颜色。跟随系统浅色和深色外观的页面可以给出两个值 `{ light: '#f2f2f2', dark: '#1e1e1e' }`：iOS 或 Android 应用从启动屏幕开始显示与系统当前外观对应的颜色，并随系统切换而切换，桌面则显示浅色的那个。",
    'On the desktop the page shows an element full screen with `element.requestFullscreen()`, as in a browser: the window fills the screen until the page leaves it. On Windows and Linux a menu bar the page set stays above the element.':
        '在桌面上，页面可以像在浏览器中一样，用 `element.requestFullscreen()` 全屏显示某个元素：窗口会填满屏幕，直到页面退出全屏。在 Windows 和 Linux 上，页面设置的菜单栏会保留在该元素上方。',
    "A macOS app opens with the app, Edit, View and Window menus every Mac app has, so ⌘C, ⌘V, ⌘Z, ⌘A, ⌘W and ⌘Q reach it, and the page may set its own ([Menus](/reference/js/app/#menus)). The host's extensions answer the page's requests, and an extension may take their roles:":
        'macOS 应用打开时带有每个 Mac 应用都有的应用菜单以及 Edit、View 和 Window 菜单，因此 ⌘C、⌘V、⌘Z、⌘A、⌘W 和 ⌘Q 都能生效，页面也可以设置自己的菜单（[菜单](/reference/js/app/#menus)）。宿主的扩展负责答复页面的请求，扩展可以接管它们的角色：',
    "`alert()`, `confirm()` and `prompt()` show as the system's own dialogs, titled with the app's name, and the page waits for their answer, as in a browser; a page of an origin an extension serves gets them titled with that origin's label, as a project's name, and they close as the origin ends; `beforeunload` never asks, and the page leaves at once. A file input shows the system's picker. The host's `page-dialogs` and `page-files` show them ([The page's requests](/reference/extension-api/page/#the-page-s-requests)).":
        '`alert()`、`confirm()` 和 `prompt()` 会显示为系统自己的对话框，标题为应用的名称，页面会像在浏览器中一样等待对话框的答复；对于来自扩展所提供的源的页面，标题则为该源的标签（例如项目的名称），并且对话框会在该源结束时关闭；`beforeunload` 从不询问，页面会立即离开。文件输入会显示系统的选择器。宿主的 `page-dialogs` 和 `page-files` 负责显示它们（[页面的请求](/reference/extension-api/page/#the-page-s-requests)）。',
    "A download the page starts, such as an `<a download>` link, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder, and on Windows WebView2 shows its own downloads. The host's `page-downloads` saves them ([Downloads](/reference/extension-api/page/#downloads)).":
        '页面发起的下载（例如 `<a download>` 链接）会询问保存位置：macOS 上使用存储面板，iOS 上使用系统的导出面板，Android 上使用系统的保存选择器。在 Linux 上，下载会保存到用户的“下载”文件夹；在 Windows 上，WebView2 会显示自己的下载界面。宿主的 `page-downloads` 负责保存它们（[下载](/reference/extension-api/page/#downloads)）。',
    "On Android, while the keyboard shows, Back takes it down first. Otherwise Back goes to the newest listener of the page's `back.take()` while one holds it ([The app's functions](/reference/js/app/#the-app-s-functions)); with none, it goes back in the page's history first, and leaves the app when there is none. Once an origin an extension served has ended, the app's page that shows holds none of that origin's history, behind or ahead of it, so Back on it leaves the app ([Origins](/reference/extension-api/routes/#origins)).":
        '在 Android 上，键盘显示时，返回键会先收起键盘。否则，只要页面的 `back.take()` 有监听者，返回键就会交给最新的监听者（[应用的函数](/reference/js/app/#the-app-s-functions)）；没有监听者时，先在页面的历史记录中后退，没有历史记录时退出应用。扩展所提供的源结束后，显示出来的应用页面不再保留该源的任何历史记录（无论之前还是之后），因此在这个页面上按返回键会退出应用（[源](/reference/extension-api/routes/#origins)）。',
    'An app that cannot start, for want of the WebView2 Runtime or of a file it carries, writes why to its output; a desktop app its user opened says so in a message box as well.':
        '因缺少 WebView2 Runtime 或它附带的某个文件而无法启动的应用，会把原因写到它的输出中；由用户打开的桌面应用还会用消息框说明。',
    'More windows': '更多窗口',
    "A desktop page opens more windows of the app's own pages with `crossbind/app`'s `windows`, as an iPad page does where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)), as [More windows](/guide/windows/#more) shows.":
        '桌面页面可以用 `crossbind/app` 的 `windows` 为应用自己的页面打开更多窗口，在 `app({ ios: { multipleWindows } })` 允许的情况下，iPad 页面也可以（[iOS](/reference/app/ios-and-android/#ios)），见[更多窗口](/guide/windows/#more)。',
    "A window opens in front with the page at its `path`, `/` by default, which may carry a query and a hash, and with these options beside it, its own, as `app({ window })`'s are the first window's:":
        '窗口会在最前面打开，显示位于其 `path`（默认为 `/`，可以带有查询和哈希）的页面，并带有以下属于它自己的选项，就像 `app({ window })` 的选项属于第一个窗口一样：',
    '`title`, `app({ name })` by default.': '`title`，默认为 `app({ name })`。',
    "`width` and `height`, 1024 × 768 by default, `minWidth`, `minHeight`, `maxWidth` and `maxHeight`, the page's, in whole pixels, with `resizable` and `fullscreen`, as `app({ window })` takes them; and `backgroundColor`, `app({ window })`'s by default.":
        '`width` 和 `height`（默认为 1024 × 768）、`minWidth`、`minHeight`、`maxWidth` 和 `maxHeight`，均为页面的尺寸，以整数像素为单位，以及 `resizable` 和 `fullscreen`，与 `app({ window })` 的写法相同；还有 `backgroundColor`，默认为 `app({ window })` 的值。',
    "`x` and `y` together, the place of the window's frame from the top left of the main screen, without which it opens in the middle of the screen.":
        '`x` 和 `y` 要一起使用，表示窗口边框相对于主屏幕左上角的位置；没有它们时，窗口在屏幕中央打开。',
    "`alwaysOnTop`, which keeps it above the other apps' windows.": '`alwaysOnTop`，让窗口保持在其他应用的窗口之上。',
    '`frame: false`, which takes its title bar and its buttons away.': '`frame: false`，去掉标题栏和按钮。',
    "`titleBar: 'hidden'`, as `app({ window })` takes it: a macOS page under the title bar, whose buttons stay. Windows and Linux keep their title bar and list it in `ignored`, and a window without a frame, which has none, refuses it.":
        "`titleBar: 'hidden'`，与 `app({ window })` 的写法相同：macOS 页面铺到标题栏下面，标题栏的按钮保留。Windows 和 Linux 保留它们的标题栏，并把该选项列入 `ignored`；无边框窗口本来就没有标题栏，会拒绝该选项。",
    "`parent`, the id of a window it stays above, and minimizes and closes with; and `modal`, which with a parent makes it a sheet of the parent's on macOS, and on Windows and Linux a window its parent takes no input under until it closes.":
        '`parent`：一个窗口的 id，新窗口保持在该窗口之上，并随它一起最小化和关闭；`modal`：与 parent 一起使用时，在 macOS 上使新窗口成为父窗口的表单（sheet），在 Windows 和 Linux 上则使父窗口在新窗口关闭之前不接受任何输入。',
    "`name`, of the app's own: a name already open brings that window to the front, and opens no other.":
        '`name`：由应用自己命名；如果同名窗口已经打开，就把那个窗口带到前台，不再打开新窗口。',
    "`open()` resolves with the window's `id` and the options its platform went without, `ignored`, as the window opens without them all the same: a Wayland compositor places a window and keeps it among the others itself, so `x`, `y` and `alwaysOnTop` go there; a macOS sheet stays where its parent shows it; and an iPad window takes its path, its title and its name alone. A path of another origin, an option it does not know, limits `app({ window })` would refuse and a modal window without a parent reject.":
        '`open()` 解析为窗口的 `id`，以及其平台未能采用的选项 `ignored`，因为即使没有这些选项，窗口照样会打开：Wayland 合成器会自己放置窗口并安排它与其他窗口的层叠，因此 `x`、`y` 和 `alwaysOnTop` 在那里会被忽略；macOS 的表单停留在父窗口显示它的位置；iPad 窗口只采用路径、标题和名称。其他源的路径、它不认识的选项、`app({ window })` 会拒绝的大小限制，以及没有父窗口的模态窗口，都会使调用被拒绝。',
    "`windows.set()` changes the page's own window, or the window of an id given first, and resolves with what it went without, as `open()` does, a Wayland window's `center` among them. It takes `title`, the sizes and limits, `x` and `y` or `center`, which moves the window to the middle of its screen, `resizable`, `alwaysOnTop` and `fullscreen`. The others take the id of a window, or none for the page's own:":
        '`windows.set()` 修改页面自己的窗口，或者第一个参数给出的 id 对应的窗口，并像 `open()` 一样解析为未能采用的选项，其中包括 Wayland 窗口的 `center`。它接受 `title`、尺寸和大小限制、`x` 和 `y` 或 `center`（把窗口移到所在屏幕的中央）、`resizable`、`alwaysOnTop` 和 `fullscreen`。其他函数接受窗口的 id，不传时作用于页面自己的窗口：',
    '`close()` closes a window as its user does, which an extension may keep open;': '`close()` 像用户那样关闭窗口，扩展可以让窗口保持打开；',
    '`focus()` brings one to the front, restored if it was minimized; a Wayland compositor without the xdg-activation protocol, as Weston, does this for no window;':
        '`focus()` 把窗口带到前台，如果已最小化则先还原；没有 xdg-activation 协议的 Wayland 合成器（例如 Weston）不会为任何窗口这样做；',
    '`minimize()` and `toggleMaximize()` do what they say.': '`minimize()` 和 `toggleMaximize()` 的作用如其名称所示。',
    '`windows.list()` gives the open windows, the oldest first, and `windows.current()` the page\'s own, each as `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`. Every page hears of each window that opens and closes, as the events `window-opened` and `window-closed` of `{ id, name }`. The app\'s native code reaches each function by name with an extension\'s `invoke`, as `invoke("windows.open", ...)`, and names a window by its id, as its own call comes from no page\'s window.':
        '`windows.list()` 返回所有打开的窗口（最早打开的在前），`windows.current()` 返回页面自己的窗口，每个窗口的形式都是 `{ id, name, title, x, y, width, height, isMaximized, isMinimized, isFullscreen, isFocused }`。每个页面都会通过 `window-opened` 和 `window-closed` 事件（`{ id, name }`）得知每个窗口的打开和关闭。应用的原生代码可以用扩展的 `invoke` 按名称调用每个函数，例如 `invoke("windows.open", ...)`，并按 id 指定窗口，因为它自己的调用不来自任何页面的窗口。',
    'A window without a frame moves as its page lets it: its user drags it by an element of `data-crossbind-drag`, and a double click there maximizes or restores it, as on a title bar, but for a press on what takes one, as a button, a link or a field, or within an element of `data-crossbind-drag="false"`. `windows.startDrag()` moves it from the page\'s own mousedown of the primary button, while that is down. [A window without a frame](/guide/windows/#frameless) draws one.':
        '无边框窗口按页面允许的方式移动：用户通过带有 `data-crossbind-drag` 的元素拖动窗口，在那里双击会最大化或还原窗口，与标题栏的行为一致；但按在本身会响应按压的元素上（例如按钮、链接或输入框），或按在带有 `data-crossbind-drag="false"` 的元素内时除外。`windows.startDrag()` 会在页面自己的主键 mousedown 事件中、在按键按下期间移动窗口。[无边框窗口](/guide/windows/#frameless)中有一个示例。',
    'Every window\'s page reaches the app\'s one module and its C++ state, but holds its objects alone: another page\'s handle reaches none of them, and a page that goes, as its window closes or it reloads, frees what it held. The pages talk to each other as pages of one origin do, through `BroadcastChannel` and the `storage` event of `localStorage`. `window.open()` and a link of `target="_blank"` open no window of the app\'s: one of the app\'s own pages opens nowhere, but on Android, whose WebView loads it in the page\'s place, and one of another origin goes to `page-navigation`, as [Security](/reference/app/security/) tells.':
        '每个窗口的页面都能访问应用唯一的模块及其 C++ 状态，但各自持有自己的对象：其他页面的句柄访问不到它们；页面离开时（例如窗口关闭或重新加载），会释放它所持有的内容。页面之间像同源页面一样，通过 `BroadcastChannel` 和 `localStorage` 的 `storage` 事件通信。`window.open()` 和 `target="_blank"` 的链接不会打开应用的窗口：指向应用自己页面的链接不会在任何地方打开，但在 Android 上，WebView 会用它替换当前页面；指向其他源的则交给 `page-navigation`，见[安全](/reference/app/security/)。',
    "The app quits as its last window closes, on every desktop. iOS sizes, places and closes an app's windows itself: an iPhone shows one window of an app, so `windows.open()` rejects there; `set()` takes the title alone; `close()` of the last window rejects, asking no extension, one of a window in the background brings it to the front as it closes, as iOS lets a window in front alone go, and the app's window used last takes the front from one that closes, where iOS would show the Home Screen; and `minimize()`, `toggleMaximize()` and `startDrag()` reject. From iOS 17 the page of a window in the background runs on while the app does, as a desktop window's hidden page does. An Android app shows its activity's one, and rejects every function of `windows`.":
        '在所有桌面平台上，最后一个窗口关闭时应用就会退出。iOS 会自己决定应用窗口的大小、位置和关闭：iPhone 只显示应用的一个窗口，因此 `windows.open()` 在那里会被拒绝；`set()` 只接受标题；对最后一个窗口调用 `close()` 会被拒绝，且不询问任何扩展；对后台窗口调用时，会先把它带到前台再关闭，因为 iOS 只允许关闭前台的窗口；关闭窗口后，由应用最近使用的窗口来到前台，否则 iOS 会显示主屏幕；`minimize()`、`toggleMaximize()` 和 `startDrag()` 会被拒绝。从 iOS 17 开始，只要应用在运行，后台窗口的页面就会继续运行，就像桌面窗口被隐藏的页面那样。Android 应用只显示其 activity 的那一个窗口，并拒绝 `windows` 的所有函数。',
    'The icon': '图标',
    "`app({ icon })` names a square PNG, at best 1024 × 1024, and the build makes each platform's icon from it:":
        '`app({ icon })` 指定一张正方形 PNG，最好是 1024 × 1024，构建会用它生成各平台的图标：',
    'macOS: `icon.icns` in the bundle, 16 to 1024 pixels, which the Dock and Finder show as the PNG is: a Mac icon keeps a transparent margin of its own.':
        'macOS：bundle 中的 `icon.icns`，16 到 1024 像素，程序坞和访达会按 PNG 的原样显示它：Mac 图标自己会保留透明的边距。',
    "Windows: the executable's icon, 16 to 256 pixels, which Explorer, the taskbar and the window show.":
        'Windows：可执行文件的图标，16 到 256 像素，显示在文件资源管理器、任务栏和窗口中。',
    "Linux: the window's icon, 512 pixels, and the menu's, which the Debian package installs. GNOME on Wayland shows the menu's for the window too.":
        'Linux：窗口的图标（512 像素），以及由 Debian 软件包安装的菜单图标。Wayland 上的 GNOME 也会用菜单图标作为窗口图标。',
    'iOS: one 1024 × 1024 image, its transparent parts white, from which Xcode makes every size and whose corners iOS rounds: the App Store takes no transparent icon.':
        'iOS：一张 1024 × 1024 的图片，透明部分变为白色，Xcode 会用它生成所有尺寸，iOS 会给它加上圆角：App Store 不接受透明的图标。',
    'Android: an adaptive icon, the whole PNG, its margin too, in the middle two thirds of a white square, which the launcher shapes.':
        'Android：一个自适应图标，整张 PNG（包括其边距）放在白色正方形中间三分之二的区域内，由启动器决定其形状。',
    "Without `app({ icon })` an app has the system's default icon. A path that names no square PNG stops the build. Each size is resampled from the PNG, so a small one blurs when enlarged.":
        '没有 `app({ icon })` 时，应用使用系统的默认图标。路径指向的不是正方形 PNG 时，构建会停止。每个尺寸都从该 PNG 重新采样，因此较小的 PNG 放大后会变模糊。',
    'What the app holds': '应用附带的内容',
    "A Linux app links Hermes into its executable and runs on the system's WebKitGTK; a Windows app links it in too and runs on the system's WebView2. An Android release APK carries the libraries of both ABIs, of which Google Play delivers one, and a Java side that R8, off by default, would shrink. What a sample app weighs on each platform is on [Performance and size](/guide/performance/#size).":
        'Linux 应用把 Hermes 链接进它的可执行文件，并运行在系统的 WebKitGTK 上；Windows 应用同样把它链接进来，并运行在系统的 WebView2 上。Android 发布版 APK 附带两种 ABI 的库，Google Play 只分发其中一种；它还有一个 Java 端，R8 可以压缩它，但默认关闭。示例应用在各平台上的体积见[性能与体积](/guide/performance/#size)。',
    Windows: 'Windows',
};
