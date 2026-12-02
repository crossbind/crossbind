// The page-feel extension's page, its README (extensions/page-feel/README.md), in Chinese (China), keyed by its English.
export default {
    'page-feel': 'page-feel',
    "A page that behaves as an app's own view, not as a web page.": '让页面表现得像应用自己的视图，而不是网页。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    'The page': '页面',
    Phones: '手机',
    Desktop: '桌面端',
    'Zoom, by a pinch, a double tap or focusing a small input': '缩放（双指捏合、双击或聚焦较小的输入框时）',
    Off: '关闭',
    'Off on Windows, where Ctrl and the wheel zoom the page': '在 Windows 上关闭，因为 Ctrl 加滚轮会缩放页面',
    'The window moving past its edges': '窗口内容越过边缘时的回弹',
    'Only where the page scrolls': '仅在页面可滚动的区域',
    'Selecting text, and the I-beam over it': '选择文本，以及文本上方的 I 形光标',
    'Only in what its user edits': '仅在用户编辑的内容中',
    'The menu of a long press or a right click': '长按或右键单击弹出的菜单',
    'Only on what its user edits': '仅在用户编辑的内容上',
    'Dragging an image or a link out': '把图片或链接拖出去',
    'The grey flash of a tap': '点按时的灰色闪烁',
    'A tapped element staying `:hover`': '被点按的元素保持 `:hover` 状态',
    'Its `:hover` styles show as pressed, while the finger is down': '手指按下期间，它的 `:hover` 样式显示为按下状态',
    "Windows' status bar, autofill, swipe navigation and browser keys": 'Windows 的状态栏、自动填充、滑动导航和浏览器快捷键',
    'Off in a build for its users': '在面向用户的构建中关闭',
    "A build for development keeps the right-click menu, for Inspect Element, and on Windows the browser's keys.":
        '开发构建会保留右键菜单（用于“检查元素”），在 Windows 上还会保留浏览器快捷键。',
    "Every style it adds loses to any rule of the app's, so the app can undo it where it wants:":
        '它添加的每条样式的优先级都低于应用自己的任何规则，因此应用可以在需要的地方撤销它：',
    'An app that names `maximum-scale` or `user-scalable` in its own viewport keeps its zoom.':
        '如果应用在自己的 viewport 中写了 `maximum-scale` 或 `user-scalable`，就会保留它自己的缩放设置。',
    Platforms: '平台',
    'macOS, iOS, Android, Linux and Windows.': 'macOS、iOS、Android、Linux 和 Windows。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-feel`. An extension with `replaces: 'page-feel'` takes it; `app: { without: ['page-feel'] }` in `crossbind.config.js` leaves it out, and the page behaves as in a browser.":
        "它承担 `page-feel` 角色。带有 `replaces: 'page-feel'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['page-feel'] }` 会去掉它，页面就会表现得和在浏览器中一样。",
};
