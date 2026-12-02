// The activities extension's page, its README (extensions/activities/README.md), in Chinese (China), keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'iOS 和 macOS 上的接力（Handoff），用于页面设置和继续的用户活动。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    Options: '选项',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` 列出应用设置和继续的用户活动类型，例如 `['com.example.notes.edit']`。只有列出了类型时，应用才会带有这个扩展。",
    Platforms: '平台',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.': 'iOS 和 macOS。在其他平台上，`app.setUserActivity` 会被拒绝。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `activities` 角色。带有 `replaces: 'activities'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['activities'] }` 会去掉它。在设置了 `app.activityTypes` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) 介绍了类型的规则。',
};
