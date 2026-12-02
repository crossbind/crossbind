// The power extension's page, its README (extensions/power/README.md), in Chinese (China), keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.': '在系统睡眠和唤醒时通知桌面页面。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    Platforms: '平台',
    "macOS, Linux and Windows, from the time the app's first window opens.": 'macOS、Linux 和 Windows，从应用的第一个窗口打开时开始。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `power` 角色。带有 `replaces: 'power'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['power'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) 介绍了应用的其他事件。',
};
