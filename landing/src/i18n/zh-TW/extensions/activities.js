// The activities extension's page, its README (extensions/activities/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'iOS 和 macOS 上的「接力」，用於頁面設定和接續的使用者活動。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    Options: '選項',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` 列出應用程式設定和接續的使用者活動類型，例如 `['com.example.notes.edit']`。只有列出了類型時，應用程式才會帶有這個擴充功能。",
    Platforms: '平台',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS 和 macOS。在其他平台上，`app.setUserActivity` 會回傳被拒絕的 Promise。',
    'Replace or leave out': '取代或移除',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `activities` 角色。帶有 `replaces: 'activities'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['activities'] }` 則會移除它。在設定了 `app.activityTypes` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) 說明了類型的規則。',
};
