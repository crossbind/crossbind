// The guide's "Windows" page (src/guide/pages/windows.js) in Chinese (China), keyed by its English.
export default {
    'App windows': '应用窗口',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        '通过 crossbind.config.js 和页面设置应用第一个窗口的大小、打开更多显示其页面的窗口，以及绘制无边框窗口。',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        '应用启动时打开一个窗口，由 `app({ window })` 设置其大小。桌面页面可以通过 `@crossbind/extension-app/page` 中的 `windows` 打开更多窗口，每个窗口显示应用自己的一个页面；无边框窗口则自己绘制标题栏。',
    'The first window': '第一个窗口',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` 是窗口的标题，`app({ window })` 设置窗口的大小，以及页面绘制之前显示的颜色：',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "所有选项见[窗口](/reference/app/window/#the-window)：大小限制、用于在 macOS 标题栏下放置自己工具栏的 `titleBar: 'hidden'`，以及全屏（页面像在浏览器中一样用 `element.requestFullscreen()` 请求）。",
    'More windows': '更多窗口',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        '桌面页面用 `windows.open` 打开一个显示应用另一个页面的窗口，并通过 `window-closed` 事件得知它被关闭：',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        '再次打开同一个 `name` 会把它的窗口带到最前面。`open()` 解析后得到窗口的 `id`（`windows.set()`、`close()` 和 `focus()` 用它来修改窗口），以及 `ignored`（该平台未采用的选项）。每个窗口的页面都访问应用唯一的模块；页面之间像同源页面一样相互通信。所有选项和函数：[更多窗口](/reference/app/window/#windows)。',
    'A window without a frame': '无边框窗口',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` 会打开一个没有标题栏和按钮的窗口。窗口的页面自己绘制它们，用户通过带 `data-crossbind-drag` 的元素拖动窗口，在该元素上双击会最大化或还原窗口，与标题栏的行为一致：',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        '标题栏中的按钮、链接或输入框会自己处理点击，带 `data-crossbind-drag="false"` 的元素所在的区域不会拖动窗口。',
    'On iPad, iPhone and Android': '在 iPad、iPhone 和 Android 上',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS 会自己决定应用窗口的大小、位置和关闭。在 `app({ ios: { multipleWindows } })` 允许时，iPad 页面可以打开更多窗口（[iOS](/reference/app/ios-and-android/#ios)）；iPhone 只显示应用的一个窗口，Android 应用只显示其 activity 的那一个窗口，因此在这些平台上 `windows.open()` 会被拒绝。各函数在 iOS 上的行为：[更多窗口](/reference/app/window/#windows)。',
    Windows: 'Windows',
};
