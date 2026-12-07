// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.': '頁面可以使用的功能，例如相機和麥克風。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它隨 `@crossbind/extension-app` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        '頁面只能使用 `app({ permissions })` 列出的裝置（例如相機和麥克風），以及使用者操作時剪貼簿中的文字，此外什麼都不能用，所以 webview 自己永遠不會詢問應用程式的使用者任何事。每個裝置仍然會由系統詢問。',
    Options: '選項',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` 列出每個裝置，並附上系統要顯示的原因，例如 `{ camera: 'To scan barcodes' }`。",
    Platforms: '平台',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows 和 Android。',
    'Replace or leave out': '取代或移除',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `page-permissions` 角色。帶有 `replaces: 'page-permissions'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `without: ['page-permissions']` 則會移除它。在設定了 `app({ permissions })` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代者需要回應的 hook。',
};
