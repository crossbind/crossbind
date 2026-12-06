// The activities extension's page, its README (extensions/activities/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'iOS 和 macOS 上的「接力」，用於頁面設定和接續的使用者活動。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the types of the user activities the app sets and continues:":
        '這會用應用程式的套件管理工具安裝它，並把它連同應用程式設定並接續的使用者活動類型一起列在應用程式的 `crossbind.config.js` 中：',
    Use: '用法',
    Platforms: '平台',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS 和 macOS。在其他平台上，`app.setUserActivity` 會回傳被拒絕的 Promise。',
    'Its own types alone': '僅限自己的類型',
    'It declares the types its call lists and gets their activities. Another extension that declares types of its own gets theirs, and two that declare one type stop the build.':
        '它宣告呼叫中列出的類型，並接收這些類型的活動。宣告了自己類型的其他擴充功能會接收各自的活動，而兩個擴充功能宣告同一個類型會讓建置停止。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) 說明了類型的規則。',
};
