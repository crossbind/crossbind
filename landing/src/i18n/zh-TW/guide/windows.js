// The guide's "Windows" page (src/guide/pages/windows.js) in Chinese (Taiwan), keyed by its English.
export default {
    'App windows': '應用程式視窗',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        '透過 crossbind.config.js 和頁面設定應用程式第一個視窗的大小、開啟更多顯示其頁面的視窗，以及繪製無邊框視窗。',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        '應用程式啟動時會開啟一個視窗，由 `app({ window })` 設定其大小。桌面頁面可以透過 `@crossbind/extension-app/page` 中的 `windows` 開啟更多視窗，每個視窗顯示應用程式自己的一個頁面；無邊框視窗則自行繪製標題列。',
    'The first window': '第一個視窗',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` 是視窗的標題，`app({ window })` 設定視窗的大小，以及頁面繪製之前顯示的顏色：',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "所有選項請見[視窗](/reference/app/window/#the-window)：大小限制、用於在 macOS 標題列下放置自己工具列的 `titleBar: 'hidden'`，以及全螢幕（頁面像在瀏覽器中一樣用 `element.requestFullscreen()` 要求）。",
    'More windows': '更多視窗',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        '桌面頁面用 `windows.open` 開啟一個顯示應用程式另一個頁面的視窗，並透過 `window-closed` 事件得知它被關閉：',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        '再次開啟同一個 `name` 會把它的視窗帶到最前面。`open()` 解析後會得到視窗的 `id`（`windows.set()`、`close()` 和 `focus()` 用它來變更視窗），以及 `ignored`（該平台未採用的選項）。每個視窗的頁面都存取應用程式唯一的模組；頁面之間像同一個來源的頁面一樣互相溝通。所有選項和函式：[更多視窗](/reference/app/window/#windows)。',
    'A window without a frame': '無邊框視窗',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` 會開啟一個沒有標題列和按鈕的視窗。視窗的頁面自行繪製它們，使用者透過帶有 `data-crossbind-drag` 的元素拖曳視窗，在該元素上按兩下會將視窗最大化或還原，與標題列的行為一致：',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        '標題列中的按鈕、連結或輸入欄位會自行處理按下的動作，帶有 `data-crossbind-drag="false"` 的元素所在的區域不會拖曳視窗。',
    'On iPad, iPhone and Android': '在 iPad、iPhone 和 Android 上',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS 會自行決定應用程式視窗的大小、位置和關閉。在 `app({ ios: { multipleWindows } })` 允許時，iPad 頁面可以開啟更多視窗（[iOS](/reference/app/ios-and-android/#ios)）；iPhone 只顯示應用程式的一個視窗，Android 應用程式只顯示其 activity 的那一個視窗，因此在這些平台上 `windows.open()` 會被拒絕。各函式在 iOS 上的行為：[更多視窗](/reference/app/window/#windows)。',
    Windows: 'Windows',
};
