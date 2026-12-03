// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Japanese, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.": 'ページの alert、confirm、prompt を、システムのダイアログとして表示します。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'ページの `alert()`、`confirm()`、`prompt()` は、システム自身のダイアログとして、アプリの名前で表示されます。拡張機能が提供するオリジンのページでは、そのオリジンのラベルで表示されます。ブラウザーと同じく、ページは応答を待ちます。',
    Platforms: 'プラットフォーム',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows、Android。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `page-dialogs` の役割を担います。`replaces: 'page-dialogs'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['page-dialogs'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) にあります。',
};
