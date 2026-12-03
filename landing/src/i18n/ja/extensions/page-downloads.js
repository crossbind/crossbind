// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Japanese, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'ページのダウンロードの保存先（macOS、iOS、Android では尋ね、Linux ではダウンロードフォルダーに保存）。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    'What it does': '動作',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        '`download` 属性を持つリンクなど、ページが始めたダウンロードでは、保存先を尋ねます。macOS では保存パネル、iOS ではシステムの書き出しシート、Android では保存ピッカーを使います。Linux では、ユーザーのダウンロードフォルダーに保存されます。',
    Platforms: 'プラットフォーム',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS、iOS、Android、Linux。Windows では、WebView2 が独自のダウンロード表示を使います。',
    'Replace or leave out': '置き換えと除外',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `page-downloads` の役割を担います。`replaces: 'page-downloads'` を持つ拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['page-downloads'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '置き換える拡張機能が応えるべきフックは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) にあります。',
};
