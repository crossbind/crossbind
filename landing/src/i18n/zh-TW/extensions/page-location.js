// The page-location extension's page, its README (extensions/page-location/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.': 'macOS 上的 navigator.geolocation，WKWebView 沒有提供它。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它隨 `@crossbind/extension-app` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        '當 `app({ permissions })` 列出位置權限時，macOS 頁面就能使用 WKWebView 原本不提供的 `navigator.geolocation`。系統會先詢問使用者。',
    Options: '選項',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` 會開啟它，並附上系統要顯示的原因，例如 `{ location: 'To show where you are' }`。",
    Platforms: '平台',
    'macOS alone.': '只有 macOS。',
    'Replace or leave out': '取代或移除',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `page-location` 角色。帶有 `replaces: 'page-location'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `without: ['page-location']` 則會移除它。在設定了 `app({ permissions: { location } })` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代者需要回應的 hook。',
};
