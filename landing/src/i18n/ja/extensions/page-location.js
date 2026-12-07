// The page-location extension's page, its README (extensions/page-location/README.md), in Japanese, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.': 'WKWebView が省いている、macOS の navigator.geolocation。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        '`app({ permissions })` に位置情報が挙げられていると、macOS のページは、WKWebView が提供しない `navigator.geolocation` を使えます。システムは先にユーザーに確認します。',
    Options: 'オプション',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` に、システムが表示する理由を `{ location: 'To show where you are' }` のように指定すると有効になります。",
    Platforms: 'プラットフォーム',
    'macOS alone.': 'macOS のみ。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `page-location` の役割を担います。`replaces: 'page-location'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['page-location']` で除外できます。`app({ permissions: { location } })` を設定したまま除外すると、ビルドは停止します。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) にあります。',
};
