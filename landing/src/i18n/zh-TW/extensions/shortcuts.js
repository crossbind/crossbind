// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": '手機應用程式圖示的快速動作。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the quick actions of the app's icon:":
        '這會用應用程式的套件管理工具安裝它，並把它連同應用程式圖示的快速動作一起列在應用程式的 `crossbind.config.js` 中：',
    Use: '用法',
    "A TypeScript page has the event's types with `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.":
        "TypeScript 頁面可以透過 `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';` 取得事件的型別。",
    Platforms: '平台',
    'iOS and Android.': 'iOS 和 Android。',
    'Its own quick actions alone': '僅限自己的快速動作',
    'It declares the quick actions its call lists and gets their taps. Another extension that declares quick actions of its own gets theirs, and two that declare one type stop the build.':
        '它宣告呼叫中列出的快速動作，並接收對它們的點按。宣告了自己快速動作的其他擴充功能會接收各自的點按，而兩個擴充功能宣告同一個類型會讓建置停止。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) 說明了每個項目可接受的內容。',
};
