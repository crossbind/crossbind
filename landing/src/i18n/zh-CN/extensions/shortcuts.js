// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Chinese (China), keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": '手机应用图标的快捷操作。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    Options: '选项',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` 列出应用图标的快捷操作，例如 `[{ type: 'new-note', title: 'New note' }]`。只有列出了快捷操作时，应用才会带有这个扩展。",
    Platforms: '平台',
    'iOS and Android.': 'iOS 和 Android。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `shortcuts` 角色。带有 `replaces: 'shortcuts'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['shortcuts'] }` 会去掉它。在设置了 `app.shortcutItems` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) 介绍了每一项可以包含什么。',
};
