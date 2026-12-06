// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Chinese (China), keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": '手机应用图标的快捷操作。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the quick actions of the app's icon:":
        '这会用应用的包管理器安装它，并把它连同应用图标的快捷操作一起列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    "A TypeScript page has the event's types with `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.":
        "TypeScript 页面可以通过 `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';` 获得事件的类型。",
    Platforms: '平台',
    'iOS and Android.': 'iOS 和 Android。',
    'Its own quick actions alone': '仅限自己的快捷操作',
    'It declares the quick actions its call lists and gets their taps. Another extension that declares quick actions of its own gets theirs, and two that declare one type stop the build.':
        '它声明调用中列出的快捷操作，并接收对它们的点按。声明了自己快捷操作的其他扩展会接收各自的点按，而两个扩展声明同一个类型会使构建停止。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) 介绍了每一项可以包含什么。',
};
