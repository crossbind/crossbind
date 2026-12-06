// The activities extension's page, its README (extensions/activities/README.md), in Chinese (China), keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'iOS 和 macOS 上的接力（Handoff），用于页面设置和继续的用户活动。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the types of the user activities the app sets and continues:":
        '这会用应用的包管理器安装它，并把它连同应用设置和继续的用户活动类型一起列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    Platforms: '平台',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.': 'iOS 和 macOS。在其他平台上，`app.setUserActivity` 会被拒绝。',
    'Its own types alone': '仅限自己的类型',
    'It declares the types its call lists and gets their activities. Another extension that declares types of its own gets theirs, and two that declare one type stop the build.':
        '它声明调用中列出的类型，并接收这些类型的活动。声明了自己类型的其他扩展会接收各自的活动，而两个扩展声明同一个类型会使构建停止。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) 介绍了类型的规则。',
};
