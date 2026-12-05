// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": '手機應用程式圖示的快速動作。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    Options: '選項',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` 列出應用程式圖示的快速動作，例如 `[{ type: 'new-note', title: 'New note' }]`。只有列出了至少一個時，應用程式才會帶有這個擴充功能。",
    Platforms: '平台',
    'iOS and Android.': 'iOS 和 Android。',
    'Replace or leave out': '取代或移除',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `shortcuts` 角色。帶有 `replaces: 'shortcuts'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['shortcuts'] }` 則會移除它。在設定了 `app.shortcutItems` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) 說明了每個項目可接受的內容。',
};
