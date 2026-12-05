// The page-feel extension's page, its README (extensions/page-feel/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.": '讓頁面表現得像應用程式自己的畫面，而不是網頁。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    'The page': '頁面',
    Phones: '手機',
    Desktop: '桌面',
    'Zoom, by a pinch, a double tap or focusing a small input': '縮放（兩指開合、點兩下，或聚焦在小型輸入欄位時）',
    Off: '關閉',
    'Off on Windows, where Ctrl and the wheel zoom the page': '在 Windows 上關閉，因為在那裡 Ctrl 加滾輪會縮放頁面',
    'The window moving past its edges': '視窗被拉過邊緣',
    'Only where the page scrolls': '只在頁面可捲動的地方',
    'Selecting text, and the I-beam over it': '選取文字，以及文字上方的 I 形游標',
    'Only in what its user edits': '只在使用者編輯的內容中',
    'The menu of a long press or a right click': '長按或按右鍵出現的選單',
    'Only on what its user edits': '只在使用者編輯的內容上',
    'Dragging an image or a link out': '把圖片或連結拖出去',
    'The grey flash of a tap': '點一下時的灰色閃爍',
    'A tapped element staying `:hover`': '點過的元素停留在 `:hover`',
    'Its `:hover` styles show as pressed, while the finger is down': '手指按住時，它的 `:hover` 樣式會顯示為按下狀態',
    "Windows' status bar, autofill, swipe navigation and browser keys": 'Windows 的狀態列、自動填入、滑動瀏覽和瀏覽器快速鍵',
    'Off in a build for its users': '在給使用者的建置中關閉',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        '開發用的建置會保留右鍵選單（用於「Inspect Element」），在 Windows 上還會保留瀏覽器的快速鍵。',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        '它加入的每個樣式都會輸給應用程式的任何規則，所以應用程式可以在需要的地方復原它：',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        '在自己的 viewport 中指定了 `maximum-scale` 或 `user-scalable` 的應用程式，會保留它的縮放設定。',
    Platforms: '平台',
    'macOS, iOS, Android, Linux and Windows.': 'macOS、iOS、Android、Linux 和 Windows。',
    'Replace or leave out': '取代或移除',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "它擔任 `page-feel` 角色。帶有 `replaces: 'page-feel'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['page-feel'] }` 則會移除它，頁面會表現得和在瀏覽器中一樣。",
};
