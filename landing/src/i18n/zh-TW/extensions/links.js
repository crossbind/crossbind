// The links extension's page, its README (extensions/links/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.': 'URL scheme，以及手機上你網站的 https 連結。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它隨 `@crossbind/extension-app` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        '先監聽、再詢問，就不會漏掉任何連結，包括啟動應用程式的那一個。',
    Options: '選項',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` 指定哪些 scheme 的連結會開啟應用程式，例如 `['myapp']`；在 iOS 和 Android 上，`app({ links })` 則指定你網站的 https 連結，例如 `['example.com/invite']`。只有設定了其中之一時，應用程式才會帶有這個擴充功能。",
    Platforms: '平台',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'URL scheme 適用於 macOS、Linux、Windows、iOS 和 Android；https 連結適用於 iOS 和 Android。',
    'Replace or leave out': '取代或移除',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `links` 角色。帶有 `replaces: 'links'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `without: ['links']` 則會移除它。在設定了 `app({ urlSchemes })` 或 `app({ links })` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) 說明了各自的規則。',
};
