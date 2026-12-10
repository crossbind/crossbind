// The page-drops extension's page, its README (extensions/page-drops/README.md), in Japanese, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'デスクトップのページにドロップされたファイルのパス（Web ページでは決して得られないもの）。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'ユーザーがデスクトップのページにファイルをドロップすると、ページは `drop` イベント `{ paths, x, y }` を受け取ります。Web ページでは決して得られない絶対パスと、ドロップされた位置です。ページ自身の `drop` イベントも、その `File` とともに発生します。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows.': 'macOS、Linux、Windows。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "この拡張機能は `page-drops` の役割を担います。`replaces: 'page-drops'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `without: ['page-drops']` で除外できます。方法は[ガイド](/guide/using-extensions/#replace)に、置き換える拡張機能が応えるべきことは[リファレンス](/reference/extension-api/host/#the-host-s-own-extensions)にあります。",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは[リファレンス](/reference/extension-api/page/#the-page-s-requests)にあります。',
};
