// The files extension's page, its README (extensions/files/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': '系統用這個應用程式開啟的檔案。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它隨 `@crossbind/extension-app` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    Options: '選項',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` 列出應用程式會開啟的檔案類型，例如 `[{ name: 'GeoJSON', extensions: ['geojson'] }]`。沒有被任何擴充功能的類型接手的檔案，會交給頁面。只有列出了類型時，應用程式才會帶有這個擴充功能。",
    Platforms: '平台',
    'macOS, Linux, Windows, iOS and Android.': 'macOS、Linux、Windows、iOS 和 Android。',
    'Replace or leave out': '取代或移除',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `files` 角色。帶有 `replaces: 'files'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `without: ['files']` 則會移除它。在設定了 `app({ fileTypes })` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) 說明了各平台的規則。',
};
