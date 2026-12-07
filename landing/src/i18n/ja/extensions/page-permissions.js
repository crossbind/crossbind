// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Japanese, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.': 'カメラやマイクなど、ページが使えるもの。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'ページが使えるのは、カメラやマイクなど `app({ permissions })` が挙げるデバイスと、ユーザーの操作があったときのクリップボードのテキストだけです。そのため、WebView 自身がアプリのユーザーに何かを尋ねることはありません。デバイスごとの確認は、引き続きシステムが行います。',
    Options: 'オプション',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` には、各デバイスを、システムが表示する理由とともに `{ camera: 'To scan barcodes' }` のように挙げます。",
    Platforms: 'プラットフォーム',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows、Android。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `page-permissions` の役割を担います。`replaces: 'page-permissions'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['page-permissions']` で除外できます。`app({ permissions })` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) にあります。',
};
