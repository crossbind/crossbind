// The power extension's page, its README (extensions/power/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.': '在系統進入睡眠和喚醒時通知桌面頁面。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    Platforms: '平台',
    "macOS, Linux and Windows, from the time the app's first window opens.": 'macOS、Linux 和 Windows，從應用程式的第一個視窗開啟時開始。',
    'Replace or leave out': '取代或移除',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `power` 角色。帶有 `replaces: 'power'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['power'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) 列出了應用程式的其他事件。',
};
